// shipmentMethod.js - Shipment Method Chart with Drill-down, Legend, Statistics, and Unique Colors per Year

document.addEventListener('DOMContentLoaded', function() {
    // Reset state global variables
    window.currentDrillState = 'yearly';
    window.selectedYear = null;
    
    // Initialize chart
    initShipmentMethodChart();
    addShipmentChartStyles(); // Renamed to avoid conflicts
});

// Deklarasi variabel global
let shipmentMethodChart = null;

// Color palettes for different years
const yearColorPalettes = {
    2005: ['#FF6B6B', '#4ECDC4', '#FFD166', '#06D6A0', '#118AB2'],
    2006: ['#EF476F', '#FFD166', '#06D6A0', '#118AB2', '#073B4C'],
    2007: ['#7209B7', '#F72585', '#4361EE', '#4CC9F0', '#4895EF'],
    2008: ['#560BAD', '#480CA8', '#3A0CA3', '#3F37C9', '#4361EE'],
    2009: ['#FF006E', '#8338EC', '#3A86FF', '#FB5607', '#FFBE0B'],
    2010: ['#FF595E', '#FFCA3A', '#8AC926', '#1982C4', '#6A4C93'],
    2011: ['#6A0572', '#AB83A1', '#3C91E6', '#342E37', '#A2D729'],
    2012: ['#264653', '#2A9D8F', '#E9C46A', '#F4A261', '#E76F51'],
    2013: ['#2A9D8F', '#E9C46A', '#F4A261', '#E76F51', '#264653'],
    2014: ['#E63946', '#F1FAEE', '#A8DADC', '#457B9D', '#1D3557']
};

// Fallback color palette for years not in list
const defaultColorPalette = ['#6861CF', '#4A6BE3', '#FF9F43', '#FF6B8B', '#2ECC71', '#3498DB', '#9B59B6', '#E74C3C'];

function initShipmentMethodChart() {
    const ctx = document.getElementById('shipmentMethodChart');
    if (!ctx) {
        console.error('Shipment Method Chart element not found!');
        return;
    }
    
    // Clear canvas
    ctx.width = ctx.width;
    
    // Destroy existing chart
    if (shipmentMethodChart) {
        shipmentMethodChart.destroy();
        shipmentMethodChart = null;
    }
    
    // Check drill state - gunakan window scope untuk consistency
    const isMonthly = window.currentDrillState === 'monthly' && window.selectedYear;
    
    if (isMonthly) {
        loadMonthlyData(window.selectedYear);
    } else {
        // Reset ke state yearly
        window.currentDrillState = 'yearly';
        window.selectedYear = null;
        createYearlyChart();
    }
}

function createYearlyChart() {
    const ctx = document.getElementById('shipmentMethodChart');
    if (!ctx) return;
    
    // Get data from PHP
    const data = window.shipmentMethodData?.yearly || {
        years: [],
        methods: [],
        datasets: []
    };
    
    // Generate chart data
    const chartData = {
        labels: data.years,
        datasets: generateYearlyDatasets(data)
    };
    
    // Create chart
    shipmentMethodChart = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: getYearlyChartOptions()
    });
    
    // Add click event for drill-down
    ctx.onclick = function(evt) {
        const points = shipmentMethodChart.getElementsAtEvent(evt);
        if (points.length > 0) {
            const index = points[0]._index;
            const year = data.years[index];
            
            // Show loading
            showLoading(true);
            
            // Set state ke monthly
            window.currentDrillState = 'monthly';
            window.selectedYear = year;
            
            // Update UI
            document.getElementById('shipmentMethodTitle').textContent = `Shipment Berdasarkan Metode Pengiriman - Tahun ${year}`;
            document.getElementById('shipmentMethodSubtitle').textContent = `Detail shipment per bulan untuk tahun ${year}.`;
            document.getElementById('shipmentMethodBackBtn').style.display = 'block';
            
            // Load monthly data
            setTimeout(() => {
                loadMonthlyData(year);
            }, 500);
        }
    };
    
    // Update legend and statistics
    updateYearlyLegendStats(data);
}

function generateYearlyDatasets(data) {
    const datasets = [];
    const years = data.years || [];
    
    if (data.datasets && data.datasets.length > 0) {
        data.datasets.forEach((dataset, methodIndex) => {
            const colorIndex = methodIndex % defaultColorPalette.length;
            const baseColor = defaultColorPalette[colorIndex];
            
            datasets.push({
                label: dataset.method,
                data: dataset.data,
                backgroundColor: years.map((year, yearIndex) => {
                    // Assign different color for each year
                    const palette = yearColorPalettes[year] || defaultColorPalette;
                    const yearColorIndex = yearIndex % palette.length;
                    return hexToRgba(palette[yearColorIndex], 0.8);
                }),
                borderColor: years.map((year, yearIndex) => {
                    const palette = yearColorPalettes[year] || defaultColorPalette;
                    const yearColorIndex = yearIndex % palette.length;
                    return palette[yearColorIndex];
                }),
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
                hoverBackgroundColor: years.map((year, yearIndex) => {
                    const palette = yearColorPalettes[year] || defaultColorPalette;
                    const yearColorIndex = yearIndex % palette.length;
                    return hexToRgba(palette[yearColorIndex], 0.95);
                }),
                hoverBorderColor: 'rgba(255, 255, 255, 0.9)',
                hoverBorderWidth: 3,
                barPercentage: 0.8,
                categoryPercentage: 0.9
            });
        });
    }
    
    return datasets;
}

function getYearlyChartOptions() {
    return {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 1000,
            easing: 'easeOutQuart'
        },
        hover: {
            mode: 'index',
            intersect: false,
            onHover: function(evt, elements) {
                evt.target.style.cursor = elements.length > 0 ? 'pointer' : 'default';
            }
        },
        scales: {
            xAxes: [{
                gridLines: {
                    display: true,
                    drawBorder: true,
                    borderDash: [2, 2],
                    color: 'rgba(0, 0, 0, 0.05)',
                    zeroLineColor: 'rgba(104, 97, 207, 0.1)',
                    drawTicks: true,
                    tickMarkLength: 8
                },
                ticks: {
                    fontColor: "#666",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 11,
                    padding: 10,
                    callback: function(value) {
                        return value;
                    }
                },
                scaleLabel: {
                    display: true,
                    labelString: 'Tahun (Klik untuk detail bulanan)',
                    fontColor: '#333',
                    fontSize: 13,
                    fontStyle: 'bold',
                    padding: { top: 10, bottom: 5 }
                }
            }],
            yAxes: [{
                ticks: {
                    beginAtZero: true,
                    fontColor: "#666",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 11,
                    padding: 10,
                    callback: function(value) {
                        return value.toLocaleString();
                    },
                    maxTicksLimit: 8
                },
                gridLines: {
                    drawBorder: true,
                    borderDash: [2, 2],
                    color: 'rgba(104, 97, 207, 0.05)',
                    zeroLineColor: 'rgba(104, 97, 207, 0.3)',
                    zeroLineWidth: 2,
                    drawTicks: true,
                    tickMarkLength: 5
                },
                scaleLabel: {
                    display: true,
                    labelString: 'Jumlah Shipment',
                    fontColor: '#333',
                    fontSize: 12,
                    fontStyle: 'bold',
                    padding: { top: 5, bottom: 10 }
                }
            }]
        },
        legend: {
            display: false
        },
        onClick: function(evt, elements) {
            if (elements && elements.length > 0) {
                const year = this.data.labels[elements[0]._index];
                showLoading(true);
                
                // Set state
                window.currentDrillState = 'monthly';
                window.selectedYear = year;
                
                // Update UI
                document.getElementById('shipmentMethodTitle').textContent = `Shipment Berdasarkan Metode Pengiriman - Tahun ${year}`;
                document.getElementById('shipmentMethodSubtitle').textContent = `Detail shipment per bulan untuk tahun ${year}.`;
                document.getElementById('shipmentMethodBackBtn').style.display = 'block';
                
                // Load data
                setTimeout(() => {
                    loadMonthlyData(year);
                }, 500);
            }
        }
    };
}

function drillDownToMonthly(year) {
    currentDrillState = 'monthly';
    selectedYear = year;
    
    // Update UI
    document.getElementById('shipmentMethodTitle').textContent = `Shipment Berdasarkan Metode Pengiriman - Tahun ${year}`;
    document.getElementById('shipmentMethodSubtitle').textContent = `Detail shipment per bulan untuk tahun ${year}.`;
    document.getElementById('shipmentMethodBackBtn').style.display = 'block';
    
    // Load monthly data
    loadMonthlyData(year);
}

function loadMonthlyData(year) {
    showLoading(true);
    
    // Make AJAX request
    $.ajax({
        url: 'get_monthly_shipment.php',
        type: 'GET',
        data: { year: year },
        dataType: 'json',
        success: function(response) {
            createMonthlyChart(response, year);
            showLoading(false);
        },
        error: function(xhr, status, error) {
            console.error('Error loading monthly data:', error);
            // Fallback data
            const fallbackData = generateFallbackMonthlyData(year);
            createMonthlyChart(fallbackData, year);
            showLoading(false);
        }
    });
}

function createMonthlyChart(monthlyData, year) {
    const ctx = document.getElementById('shipmentMethodChart');
    if (!ctx) return;
    
    // Destroy existing chart
    if (shipmentMethodChart) {
        shipmentMethodChart.destroy();
        shipmentMethodChart = null;
    }
    
    // Get color palette
    const palette = yearColorPalettes[year] || defaultColorPalette;
    
    // Prepare datasets
    const datasets = monthlyData.datasets.map((dataset, index) => {
        const colorIndex = index % palette.length;
        const color = palette[colorIndex];
        
        return {
            label: dataset.label || dataset.method || `Method ${index + 1}`,
            data: dataset.data,
            backgroundColor: hexToRgba(color, 0.8),
            borderColor: color,
            borderWidth: 2,
            borderRadius: 6,
            borderSkipped: false,
            hoverBackgroundColor: hexToRgba(color, 0.95),
            hoverBorderColor: 'rgba(255, 255, 255, 0.9)',
            hoverBorderWidth: 3,
            barPercentage: 0.9,
            categoryPercentage: 0.95
        };
    });
    
    // Create chart
    shipmentMethodChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: monthlyData.labels || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: datasets
        },
        options: getMonthlyChartOptions(year)
    });
    
    // Update monthly legend and statistics
    updateMonthlyLegendStats(monthlyData, year, palette);
}

function getMonthlyChartOptions(year) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 800,
            easing: 'easeOutQuart'
        },
        hover: {
            mode: 'index',
            intersect: false
        },
        tooltips: {
            mode: 'index',
            intersect: false,
            backgroundColor: '#1a2036',
            titleFontColor: '#fff',
            titleFontSize: 13,
            titleFontStyle: 'bold',
            bodyFontColor: '#fff',
            bodyFontSize: 12,
            borderColor: '#6861cf',
            borderWidth: 1,
            cornerRadius: 6,
            padding: 12,
            displayColors: true,
            xPadding: 12,
            yPadding: 10,
            caretSize: 6,
            callbacks: {
                label: function(tooltipItem, data) {
                    const datasetLabel = data.datasets[tooltipItem.datasetIndex].label;
                    const value = tooltipItem.yLabel;
                    return `${datasetLabel}: ${value.toLocaleString()} shipments`;
                },
                title: function(tooltipItems, data) {
                    const month = data.labels[tooltipItems[0].index];
                    return `📅 ${month} ${year}`;
                }
            }
        },
        scales: {
            xAxes: [{
                gridLines: {
                    display: true,
                    drawBorder: true,
                    borderDash: [2, 2],
                    color: 'rgba(0, 0, 0, 0.05)',
                    zeroLineColor: 'rgba(104, 97, 207, 0.1)',
                    drawTicks: true,
                    tickMarkLength: 8
                },
                ticks: {
                    fontColor: "#666",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 11,
                    padding: 10
                },
                scaleLabel: {
                    display: true,
                    labelString: `Bulan - Tahun ${year}`,
                    fontColor: '#333',
                    fontSize: 13,
                    fontStyle: 'bold',
                    padding: { top: 10, bottom: 5 }
                }
            }],
            yAxes: [{
                ticks: {
                    beginAtZero: true,
                    fontColor: "#666",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 11,
                    padding: 10,
                    callback: function(value) {
                        return value.toLocaleString();
                    },
                    maxTicksLimit: 8
                },
                gridLines: {
                    drawBorder: true,
                    borderDash: [2, 2],
                    color: 'rgba(104, 97, 207, 0.05)',
                    zeroLineColor: 'rgba(104, 97, 207, 0.3)',
                    zeroLineWidth: 2,
                    drawTicks: true,
                    tickMarkLength: 5
                },
                scaleLabel: {
                    display: true,
                    labelString: 'Jumlah Shipment',
                    fontColor: '#333',
                    fontSize: 12,
                    fontStyle: 'bold',
                    padding: { top: 5, bottom: 10 }
                }
            }]
        },
        legend: {
            display: false
        }
    };
}

function resetShipmentMethodChart() {
    // Reset state global
    window.currentDrillState = 'yearly';
    window.selectedYear = null;
    
    // Update UI
    document.getElementById('shipmentMethodTitle').textContent = 'Shipment Berdasarkan Metode Pengiriman per Tahun';
    document.getElementById('shipmentMethodSubtitle').textContent = 'Visualisasi yang menunjukkan distribusi shipment berdasarkan metode pengiriman dari tahun ke tahun. Klik pada tahun untuk melihat detail bulanan.';
    document.getElementById('shipmentMethodBackBtn').style.display = 'none';
    
    // Clear legend stats
    const legendStats = document.getElementById('shipmentLegendStats');
    if (legendStats) {
        legendStats.innerHTML = '';
    }
    
    // Re-initialize chart
    setTimeout(() => {
        initShipmentMethodChart();
    }, 100);
}

function updateYearlyLegendStats(data) {
    const container = document.getElementById('shipmentLegendStats');
    if (!container) return;
    
    // Calculate statistics
    const years = data.years || [];
    const datasets = data.datasets || [];
    
    let totalShipments = 0;
    let peakYear = '';
    let peakCount = 0;
    const methodStats = {};
    
    // Calculate totals and find peak year
    datasets.forEach(dataset => {
        dataset.data.forEach((count, yearIndex) => {
            totalShipments += count;
            
            if (count > peakCount && yearIndex < years.length) {
                peakCount = count;
                peakYear = years[yearIndex];
            }
            
            // Aggregate method stats
            if (!methodStats[dataset.method]) {
                methodStats[dataset.method] = 0;
            }
            methodStats[dataset.method] += count;
        });
    });
    
    // Find most used method
    let mostUsedMethod = '';
    let mostUsedCount = 0;
    Object.entries(methodStats).forEach(([method, count]) => {
        if (count > mostUsedCount) {
            mostUsedCount = count;
            mostUsedMethod = method;
        }
    });
    
    // Create legend and statistics HTML with scoped classes
    container.innerHTML = `
        <div class="shipment-method-legend-stats">
            <div class="shipment-legend-header">
                <i class="fas fa-chart-bar"></i>
                <h4>Statistik & Legenda Tahunan</h4>
            </div>
            
            <div class="shipment-stats-grid">
                <div class="shipment-stat-card">
                    <div class="shipment-stat-icon">
                        <i class="fas fa-box-open"></i>
                    </div>
                    <div class="shipment-stat-content">
                        <div class="shipment-stat-value">${totalShipments.toLocaleString()}</div>
                        <div class="shipment-stat-label">Total Shipments</div>
                    </div>
                </div>
                
                <div class="shipment-stat-card">
                    <div class="shipment-stat-icon">
                        <i class="fa-regular fa-calendar"></i>
                    </div>
                    <div class="shipment-stat-content">
                        <div class="shipment-stat-value">${peakYear || 'N/A'}</div>
                        <div class="shipment-stat-label">Tahun Puncak (${peakCount.toLocaleString()})</div>
                    </div>
                </div>
                
                <div class="shipment-stat-card">
                    <div class="shipment-stat-icon">
                        <i class="fas fa-shipping-fast"></i>
                    </div>
                    <div class="shipment-stat-content">
                        <div class="shipment-stat-value">${mostUsedMethod || 'N/A'}</div>
                        <div class="shipment-stat-label">Metode Terpopuler</div>
                    </div>
                </div>
                
                <div class="shipment-stat-card">
                    <div class="shipment-stat-icon">
                        <i class="fas fa-layer-group"></i>
                    </div>
                    <div class="shipment-stat-content">
                        <div class="shipment-stat-value">${datasets.length}</div>
                        <div class="shipment-stat-label">Jumlah Metode</div>
                    </div>
                </div>
            </div>
            
            <div class="shipment-legend-container">
                <h5>Legenda Metode Pengiriman:</h5>
                <div class="shipment-legend-items">
                    ${datasets.map((dataset, index) => {
                        const colorIndex = index % defaultColorPalette.length;
                        const color = defaultColorPalette[colorIndex];
                        return `
                            <div class="shipment-legend-item">
                                <span class="shipment-legend-color" style="background-color: ${color}"></span>
                                <span class="shipment-legend-label">${dataset.method}</span>
                                <span class="shipment-legend-value">${methodStats[dataset.method]?.toLocaleString() || '0'} shipments</span>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
            
            <div class="shipment-year-breakdown">
                <h5>Distribusi per Tahun:</h5>
                <div class="shipment-year-items">
                    ${years.map((year, index) => {
                        const yearTotal = datasets.reduce((sum, dataset) => sum + (dataset.data[index] || 0), 0);
                        const percentage = totalShipments > 0 ? (yearTotal / totalShipments * 100).toFixed(1) : 0;
                        return `
                            <div class="shipment-year-item">
                                <span class="shipment-year-label">${year}</span>
                                <span class="shipment-year-value">${yearTotal.toLocaleString()} (${percentage}%)</span>
                                <div class="shipment-year-bar" style="width: ${percentage}%"></div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        </div>
    `;
}

function updateMonthlyLegendStats(monthlyData, year, palette) {
    const container = document.getElementById('shipmentLegendStats');
    if (!container) return;
    
    // Calculate statistics
    let totalShipments = 0;
    let peakMonth = '';
    let peakCount = 0;
    const methodStats = {};
    const monthStats = Array(12).fill(0);
    
    if (monthlyData.datasets && monthlyData.datasets.length > 0) {
        // Calculate totals and find peak month
        monthlyData.datasets.forEach((dataset, methodIndex) => {
            const methodName = dataset.label || dataset.method || `Method ${methodIndex + 1}`;
            dataset.data.forEach((count, monthIndex) => {
                totalShipments += count;
                monthStats[monthIndex] += count;
                
                if (count > peakCount) {
                    peakCount = count;
                    peakMonth = monthlyData.labels[monthIndex];
                }
                
                // Aggregate method stats
                if (!methodStats[methodName]) {
                    methodStats[methodName] = {
                        total: 0,
                        color: palette[methodIndex % palette.length]
                    };
                }
                methodStats[methodName].total += count;
            });
        });
    }
    
    // Find most used method
    let mostUsedMethod = '';
    let mostUsedCount = 0;
    Object.entries(methodStats).forEach(([method, data]) => {
        if (data.total > mostUsedCount) {
            mostUsedCount = data.total;
            mostUsedMethod = method;
        }
    });
    
    // Find peak month (alternative calculation)
    const maxMonthIndex = monthStats.indexOf(Math.max(...monthStats));
    const peakMonthName = monthlyData.labels[maxMonthIndex] || 'N/A';
    
    // Create legend and statistics HTML with scoped classes
    container.innerHTML = `
        <div class="shipment-method-legend-stats shipment-monthly">
            <div class="shipment-legend-header">
                <i class="fas fa-calendar-alt"></i>
                <h4>Statistik & Legenda Bulanan - Tahun ${year}</h4>
            </div>
            
            <div class="shipment-stats-grid">
                <div class="shipment-stat-card">
                    <div class="shipment-stat-icon">
                        <i class="fas fa-boxes"></i>
                    </div>
                    <div class="shipment-stat-content">
                        <div class="shipment-stat-value">${totalShipments.toLocaleString()}</div>
                        <div class="shipment-stat-label">Total Shipments</div>
                    </div>
                </div>
                
                <div class="shipment-stat-card">
                    <div class="shipment-stat-icon">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <div class="shipment-stat-content">
                        <div class="shipment-stat-value">${peakMonthName}</div>
                        <div class="shipment-stat-label">Bulan Puncak (${peakCount.toLocaleString()})</div>
                    </div>
                </div>
                
                <div class="shipment-stat-card">
                    <div class="shipment-stat-icon">
                        <i class="fas fa-trophy"></i>
                    </div>
                    <div class="shipment-stat-content">
                        <div class="shipment-stat-value">${mostUsedMethod || 'N/A'}</div>
                        <div class="stat-label">Metode Terpopuler</div>
                    </div>
                </div>
                
                <div class="shipment-stat-card">
                    <div class="shipment-stat-icon">
                        <i class="fas fa-list-ol"></i>
                    </div>
                    <div class="shipment-stat-content">
                        <div class="shipment-stat-value">${Object.keys(methodStats).length}</div>
                        <div class="shipment-stat-label">Jumlah Metode</div>
                    </div>
                </div>
            </div>
            
            <div class="shipment-legend-container">
                <h5>Legenda Metode Pengiriman:</h5>
                <div class="shipment-legend-items">
                    ${Object.entries(methodStats).map(([method, data], index) => {
                        const color = data.color || palette[index % palette.length];
                        const percentage = totalShipments > 0 ? (data.total / totalShipments * 100).toFixed(1) : 0;
                        return `
                            <div class="shipment-legend-item">
                                <span class="shipment-legend-color" style="background-color: ${color}"></span>
                                <span class="shipment-legend-label">${method}</span>
                                <span class="shipment-legend-value">${data.total.toLocaleString()} (${percentage}%)</span>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
            
            <div class="shipment-month-breakdown">
                <h5>Distribusi per Bulan:</h5>
                <div class="shipment-month-items">
                    ${monthStats.map((count, index) => {
                        const monthName = monthlyData.labels[index] || `Bulan ${index + 1}`;
                        const percentage = totalShipments > 0 ? (count / totalShipments * 100).toFixed(1) : 0;
                        return `
                            <div class="shipment-month-item">
                                <span class="shipment-month-label">${monthName}</span>
                                <span class="shipment-month-value">${count.toLocaleString()} (${percentage}%)</span>
                                <div class="shipment-month-bar" style="width: ${percentage}%"></div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        </div>
    `;
}

function showLoading(show) {
    const loadingEl = document.getElementById('shipmentLoading');
    const chartContainer = document.querySelector('.shipment-chart-container');
    
    if (loadingEl && chartContainer) {
        if (show) {
            loadingEl.style.display = 'block';
            chartContainer.style.opacity = '0.5';
        } else {
            loadingEl.style.display = 'none';
            chartContainer.style.opacity = '1';
        }
    }
}

function generateFallbackMonthlyData(year) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const methods = ['CARGO_TRANSPORT', 'EXPRESS', 'REGULAR', 'INTERNATIONAL'];
    
    return {
        year: year,
        labels: months,
        datasets: methods.map((method, index) => ({
            label: method,
            data: months.map(() => Math.floor(Math.random() * 50) + 10),
            method: method
        })),
        summary: {
            total_shipments: 1500,
            total_freight: 45000,
            avg_freight: 30,
            methods: methods.reduce((acc, method) => {
                acc[method] = { total_shipments: 375, total_freight: 11250 };
                return acc;
            }, {})
        }
    };
}

function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// CSS Styles dengan class yang lebih spesifik
function addShipmentChartStyles() {
    // Check if styles already added
    if (document.getElementById('shipment-method-styles')) {
        return;
    }
    
    const styles = `
        /* Shipment Method Chart - Scoped Styles */
        .shipment-chart-container {
            position: relative;
            background: white;
            border-radius: 10px;
            padding: 15px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            transition: opacity 0.3s ease;
        }
        
        /* Shipment Legend & Stats Container - Scoped */
        .shipment-method-legend-stats {
            background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);
            border-radius: 12px;
            padding: 20px;
            margin-top: 20px;
            border: 1px solid #e3e6f0;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
            animation: shipment-slideInUp 0.5s ease-out;
        }
        
        .shipment-method-legend-stats.shipment-monthly {
            background: linear-gradient(135deg, #fff8f8 0%, #ffffff 100%);
            border-color: #ffe6e6;
        }
        
        @keyframes shipment-slideInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        /* Legend Header - Scoped */
        .shipment-legend-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 2px solid rgba(104, 97, 207, 0.2);
        }
        
        .shipment-method-legend-stats.shipment-monthly .shipment-legend-header {
            border-bottom-color: rgba(255, 107, 139, 0.2);
        }
        
        .shipment-legend-header i {
            color: #6861cf;
            font-size: 1.5rem;
        }
        
        .shipment-method-legend-stats.shipment-monthly .shipment-legend-header i {
            color: #FF6B8B;
        }
        
        .shipment-legend-header h4 {
            color: #2c3e50;
            font-size: 1.2rem;
            margin: 0;
            font-weight: 700;
        }
        
        /* Stats Grid - Scoped */
        .shipment-stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            margin-bottom: 25px;
        }
        
        .shipment-stat-card {
            background: white;
            border-radius: 10px;
            padding: 20px;
            display: flex;
            align-items: center;
            gap: 15px;
            border: 1px solid #e9ecef;
            transition: all 0.3s ease;
        }
        
        .shipment-stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
            border-color: #6861cf;
        }
        
        .shipment-method-legend-stats.shipment-monthly .shipment-stat-card:hover {
            border-color: #FF6B8B;
        }
        
        .shipment-stat-icon {
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #6861cf, #8a84e3);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 1.2rem;
        }
        
        .shipment-method-legend-stats.shipment-monthly .shipment-stat-icon {
            background: linear-gradient(135deg, #FF6B8B, #FF9F43);
        }
        
        .shipment-stat-content {
            flex: 1;
        }
        
        .shipment-stat-value {
            font-size: 1.8rem;
            font-weight: 800;
            color: #2c3e50;
            line-height: 1.2;
            margin-bottom: 5px;
        }
        
        .shipment-stat-label {
            font-size: 0.9rem;
            color: #6c757d;
            font-weight: 500;
        }
        
        /* Legend Container - Scoped */
        .shipment-legend-container {
            background: white;
            border-radius: 10px;
            padding: 20px;
            margin-bottom: 20px;
            border: 1px solid #e9ecef;
        }
        
        .shipment-legend-container h5 {
            color: #495057;
            font-size: 1rem;
            font-weight: 600;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 1px solid #e9ecef;
        }
        
        .shipment-legend-items {
            max-height: 200px;
            overflow-y: auto;
            padding-right: 10px;
        }
        
        .shipment-legend-items::-webkit-scrollbar {
            width: 6px;
        }
        
        .shipment-legend-items::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 10px;
        }
        
        .shipment-legend-items::-webkit-scrollbar-thumb {
            background: #6861cf;
            border-radius: 10px;
        }
        
        .shipment-legend-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            margin-bottom: 10px;
            border-radius: 8px;
            background: #f8f9ff;
            transition: all 0.3s ease;
        }
        
        .shipment-legend-item:hover {
            background: rgba(104, 97, 207, 0.1);
            transform: translateX(5px);
        }
        
        .shipment-legend-color {
            width: 20px;
            height: 20px;
            border-radius: 4px;
            flex-shrink: 0;
        }
        
        .shipment-legend-label {
            flex: 1;
            font-weight: 600;
            color: #2c3e50;
            font-size: 0.9rem;
        }
        
        .shipment-legend-value {
            font-weight: 700;
            color: #6861cf;
            font-size: 0.9rem;
            background: rgba(104, 97, 207, 0.1);
            padding: 4px 10px;
            border-radius: 20px;
        }
        
        /* Year/Month Breakdown - Scoped */
        .shipment-year-breakdown, .shipment-month-breakdown {
            background: white;
            border-radius: 10px;
            padding: 20px;
            border: 1px solid #e9ecef;
        }
        
        .shipment-year-breakdown h5, .shipment-month-breakdown h5 {
            color: #495057;
            font-size: 1rem;
            font-weight: 600;
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 1px solid #e9ecef;
        }
        
        .shipment-year-items, .shipment-month-items {
            max-height: 200px;
            overflow-y: auto;
            padding-right: 10px;
        }
        
        .shipment-year-item, .shipment-month-item {
            position: relative;
            padding: 12px;
            margin-bottom: 10px;
            border-radius: 8px;
            background: #f8f9ff;
            transition: all 0.3s ease;
        }
        
        .shipment-month-item {
            background: #fff8f8;
        }
        
        .shipment-year-item:hover, .shipment-month-item:hover {
            background: rgba(104, 97, 207, 0.1);
            transform: translateX(5px);
        }
        
        .shipment-month-item:hover {
            background: rgba(255, 107, 139, 0.1);
        }
        
        .shipment-year-label, .shipment-month-label {
            display: block;
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 5px;
            font-size: 0.9rem;
        }
        
        .shipment-year-value, .shipment-month-value {
            font-weight: 700;
            color: #6861cf;
            font-size: 0.9rem;
        }
        
        .shipment-month-value {
            color: #FF6B8B;
        }
        
        .shipment-year-bar, .shipment-month-bar {
            position: absolute;
            bottom: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, #6861cf, #8a84e3);
            border-radius: 0 0 8px 8px;
            transition: width 0.5s ease;
        }
        
        .shipment-month-bar {
            background: linear-gradient(90deg, #FF6B8B, #FF9F43);
        }
        
        /* Loading Spinner - Scoped */
        #shipmentLoading {
            text-align: center;
            padding: 40px;
        }
        
        #shipmentLoading .spinner-border {
            width: 3rem;
            height: 3rem;
            border-width: 0.25em;
        }
        
        #shipmentLoading p {
            margin-top: 15px;
            color: #6c757d;
            font-size: 0.9rem;
        }
        
        /* Responsive Design - Scoped */
        @media (max-width: 768px) {
            .shipment-stats-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .shipment-stat-card {
                padding: 15px;
            }
            
            .shipment-stat-value {
                font-size: 1.4rem;
            }
        }
        
        @media (max-width: 576px) {
            .shipment-stats-grid {
                grid-template-columns: 1fr;
            }
            
            .shipment-legend-item, .shipment-year-item, .shipment-month-item {
                padding: 10px;
            }
        }
    `;
    
    // Create style element and add to head
    const styleEl = document.createElement('style');
    styleEl.id = 'shipment-method-styles';
    styleEl.textContent = styles;
    document.head.appendChild(styleEl);
}

// Initialize the chart
setTimeout(() => {
    initShipmentMethodChart();
}, 100);