// shipmentChart/shipmentCost.js - Shipment Cost Chart with Drill-down
document.addEventListener('DOMContentLoaded', function() {
    initShipmentCostChart();
});

let shipmentCostChart = null;

function initShipmentCostChart() {
    const ctx = document.getElementById('shipmentCostChart');
    if (!ctx) {
        console.error('Shipment Cost Chart element not found!');
        return;
    }
    
    // Destroy existing chart if exists
    if (shipmentCostChart) {
        shipmentCostChart.destroy();
    }
    
    const isDrillDown = window.shipmentDrillState?.shipmentCost?.currentMode === 'monthly';
    
    if (isDrillDown) {
        // Load monthly data via AJAX
        const selectedYear = window.shipmentDrillState.shipmentCost.selectedYear;
        getMonthlyCostData(selectedYear, function(monthlyData) {
            createMonthlyCostChart(monthlyData, selectedYear);
        });
    } else {
        // Show yearly data
        createYearlyCostChart();
    }
}

function createYearlyCostChart() {
    const ctx = document.getElementById('shipmentCostChart');
    if (!ctx) return;
    
    // Get data from window object
    const data = window.shipmentCostData?.yearly || {
        years: [],
        data: [],
        shipmentCounts: [],
        avgCosts: [],
        minCosts: [],
        maxCosts: []
    };
    
    console.log('Creating Yearly Cost Chart with data:', data);
    
    // Create chart data - LINE CHART
    const chartData = {
        labels: data.years,
        datasets: [{
            label: 'Total Biaya Pengiriman',
            data: data.data,
            borderColor: '#36a2eb',
            backgroundColor: 'rgba(54, 162, 235, 0.1)',
            pointBackgroundColor: '#36a2eb',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 3,
            pointRadius: 8,
            pointHoverRadius: 12,
            fill: true,
            borderWidth: 4,
            tension: 0.4,
            pointStyle: 'circle',
            pointHoverBorderWidth: 2,
            pointHoverBackgroundColor: '#ff6384',
            cubicInterpolationMode: 'monotone'
        }]
    };
    
    // Create chart - LINE CHART
    shipmentCostChart = new Chart(ctx, {
        type: 'line',
        data: chartData,
        options: getYearlyChartOptions()
    });
    
    // Add click event for drill-down
    ctx.onclick = function(evt) {
        const points = shipmentCostChart.getElementsAtEvent(evt);
        if (points.length > 0) {
            const index = points[0].index;
            const year = data.years[index];
            
            // Call function to show monthly data
            if (typeof showMonthlyCostData === 'function') {
                showMonthlyCostData(year);
            }
        }
    };
    
    // Add custom styling
    addChartStyles();
}

function createMonthlyCostChart(monthlyData, year) {
    const ctx = document.getElementById('shipmentCostChart');
    if (!ctx) return;
    
    // Destroy existing chart if exists
    if (shipmentCostChart) {
        shipmentCostChart.destroy();
    }
    
    console.log('Creating Monthly Cost Chart for year:', year, 'Data:', monthlyData);
    
    const stats = monthlyData.statistics || {};
    
    // Create chart data - BAR CHART untuk bulanan
    const chartData = {
        labels: monthlyData.labels,
        datasets: [{
            label: `Biaya Pengiriman - ${year}`,
            data: monthlyData.data,
            backgroundColor: generateMonthlyColors(monthlyData.data),
            borderColor: generateMonthlyBorderColors(monthlyData.data),
            borderWidth: 2,
            borderRadius: 6,
            borderSkipped: false,
            hoverBackgroundColor: generateMonthlyHoverColors(monthlyData.data),
            hoverBorderColor: 'rgba(255, 255, 255, 0.9)',
            hoverBorderWidth: 3,
            barPercentage: 0.8,
            categoryPercentage: 0.9
        }]
    };
    
    // Create chart - BAR CHART
    shipmentCostChart = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: getMonthlyChartOptions(year, stats)
    });
    
    // Update statistics display
    updateMonthlyStatsDisplay(stats, year);
    
    // Add custom styling
    addMonthlyChartStyles();
}

// Helper functions untuk warna
function generateMonthlyColors(data) {
    return data.map((value, index) => {
        const colors = [
            'rgba(54, 162, 235, 0.8)',  // Blue
            'rgba(75, 192, 192, 0.8)',  // Teal
            'rgba(255, 159, 64, 0.8)',  // Orange
            'rgba(153, 102, 255, 0.8)', // Purple
            'rgba(255, 99, 132, 0.8)',  // Pink
            'rgba(255, 205, 86, 0.8)',  // Yellow
            'rgba(201, 203, 207, 0.8)', // Grey
            'rgba(54, 162, 235, 0.6)',  // Light Blue
            'rgba(75, 192, 192, 0.6)',  // Light Teal
            'rgba(255, 159, 64, 0.6)',  // Light Orange
            'rgba(153, 102, 255, 0.6)', // Light Purple
            'rgba(255, 99, 132, 0.6)'   // Light Pink
        ];
        return colors[index % colors.length];
    });
}

function generateMonthlyBorderColors(data) {
    return generateMonthlyColors(data).map(color => 
        color.replace('0.8', '1').replace('0.6', '1')
    );
}

function generateMonthlyHoverColors(data) {
    return generateMonthlyColors(data).map(color => 
        color.replace('0.8', '0.95').replace('0.6', '0.95')
    );
}

// Options untuk chart tahunan
function getYearlyChartOptions() {
    return {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 1500,
            easing: 'easeOutQuart'
        },
        hover: {
            mode: 'index',
            intersect: false,
            animationDuration: 200
        },
        plugins: {
            legend: {
                display: true,
                position: 'top',
                labels: {
                    boxWidth: 12,
                    padding: 15,
                    fontColor: '#495057',
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 12,
                    fontStyle: '600',
                    usePointStyle: true
                }
            },
            tooltip: {
                enabled: true,
                mode: 'index',
                intersect: false,
                backgroundColor: 'rgba(0, 0, 0, 0.85)',
                titleFontColor: '#fff',
                titleFontSize: 14,
                titleFontStyle: 'bold',
                bodyFontColor: '#fff',
                bodyFontSize: 13,
                borderColor: '#36a2eb',
                borderWidth: 1,
                cornerRadius: 8,
                padding: 14,
                displayColors: false,
                xPadding: 14,
                yPadding: 12,
                caretSize: 8,
                callbacks: {
                    label: function(context) {
                        const value = context.parsed.y;
                        const index = context.dataIndex;
                        const detail = window.shipmentCostData?.yearly?.yearDetails?.[index];
                        
                        if (detail) {
                            return [
                                `Total: $${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                                `Jumlah Shipment: ${detail.total_shipments.toLocaleString()}`,
                                `Rata-rata per Order: $${detail.avg_freight.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                                `Range: $${detail.min_freight.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} - $${detail.max_freight.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                            ];
                        }
                        
                        return `Total: $${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
                    },
                    title: function(tooltipItems) {
                        const year = tooltipItems[0].label;
                        return `📅 Tahun: ${year}`;
                    },
                    footer: function(tooltipItems) {
                        const year = tooltipItems[0].label;
                        return `ℹ️ Klik untuk melihat detail bulanan`;
                    }
                }
            }
        },
        scales: {
            x: {
                grid: {
                    display: true,
                    drawBorder: true,
                    borderDash: [3, 3],
                    color: 'rgba(0, 0, 0, 0.05)',
                    drawTicks: true
                },
                ticks: {
                    color: "#495057",
                    font: {
                        family: "'Public Sans', sans-serif",
                        size: 12,
                        weight: '500'
                    },
                    padding: 10
                },
                title: {
                    display: true,
                    text: 'Tahun',
                    color: '#333',
                    font: {
                        size: 14,
                        weight: 'bold'
                    },
                    padding: { top: 15, bottom: 8 }
                }
            },
            y: {
                beginAtZero: true,
                grid: {
                    drawBorder: true,
                    borderDash: [3, 3],
                    color: 'rgba(54, 162, 235, 0.05)',
                    drawTicks: true
                },
                ticks: {
                    color: "#495057",
                    font: {
                        family: "'Public Sans', sans-serif",
                        size: 12,
                        weight: '500'
                    },
                    padding: 10,
                    callback: function(value) {
                        return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
                    }
                },
                title: {
                    display: true,
                    text: 'Total Biaya ($)',
                    color: '#333',
                    font: {
                        size: 14,
                        weight: 'bold'
                    },
                    padding: { top: 8, bottom: 15 }
                }
            }
        }
    };
}

// Options untuk chart bulanan
function getMonthlyChartOptions(year, stats) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 1500,
            easing: 'easeOutBack'
        },
        hover: {
            mode: 'index',
            intersect: false,
            animationDuration: 200
        },
        plugins: {
            legend: {
                display: true,
                position: 'top',
                labels: {
                    boxWidth: 12,
                    padding: 15,
                    fontColor: '#495057',
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 12,
                    fontStyle: '600',
                    usePointStyle: true
                }
            },
            tooltip: {
                enabled: true,
                mode: 'index',
                intersect: false,
                backgroundColor: 'rgba(0, 0, 0, 0.85)',
                titleFontColor: '#fff',
                titleFontSize: 14,
                titleFontStyle: 'bold',
                bodyFontColor: '#fff',
                bodyFontSize: 13,
                borderColor: '#36a2eb',
                borderWidth: 1,
                cornerRadius: 8,
                padding: 14,
                displayColors: true,
                xPadding: 14,
                yPadding: 12,
                caretSize: 8,
                callbacks: {
                    label: function(context) {
                        const value = context.parsed.y;
                        const index = context.dataIndex;
                        const shipmentCount = stats.shipmentCounts?.[index] || 0;
                        const avgCost = stats.avgCosts?.[index] || 0;
                        const minCost = stats.minCosts?.[index] || 0;
                        const maxCost = stats.maxCosts?.[index] || 0;
                        
                        return [
                            `Total: $${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                            `Jumlah Shipment: ${shipmentCount.toLocaleString()}`,
                            `Rata-rata: $${avgCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                            `Range: $${minCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} - $${maxCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        ];
                    },
                    title: function(tooltipItems) {
                        return `📅 Bulan: ${tooltipItems[0].label}`;
                    }
                }
            }
        },
        scales: {
            x: {
                grid: {
                    display: true,
                    drawBorder: true,
                    borderDash: [2, 2],
                    color: 'rgba(0, 0, 0, 0.05)',
                    drawTicks: true
                },
                ticks: {
                    color: "#495057",
                    font: {
                        family: "'Public Sans', sans-serif",
                        size: 11,
                        weight: '500'
                    },
                    padding: 8
                },
                title: {
                    display: true,
                    text: 'Bulan',
                    color: '#333',
                    font: {
                        size: 14,
                        weight: 'bold'
                    },
                    padding: { top: 10, bottom: 5 }
                }
            },
            y: {
                beginAtZero: true,
                grid: {
                    drawBorder: true,
                    borderDash: [2, 2],
                    color: 'rgba(54, 162, 235, 0.05)',
                    drawTicks: true
                },
                ticks: {
                    color: "#495057",
                    font: {
                        family: "'Public Sans', sans-serif",
                        size: 11,
                        weight: '500'
                    },
                    padding: 8,
                    callback: function(value) {
                        return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
                    }
                },
                title: {
                    display: true,
                    text: 'Total Biaya ($)',
                    color: '#333',
                    font: {
                        size: 14,
                        weight: 'bold'
                    },
                    padding: { top: 5, bottom: 10 }
                }
            }
        }
    };
}

// Fungsi untuk menampilkan statistik bulanan
function updateMonthlyStatsDisplay(stats, year) {
    const statsContainer = document.getElementById('costChartStats');
    if (!statsContainer) return;
    
    const totalCost = stats.totalCost || 0;
    const avgCost = stats.avgCost || 0;
    const maxCost = stats.maxCost || 0;
    const minCost = stats.minCost || 0;
    const totalShipments = stats.totalShipments || 0;
    
    statsContainer.innerHTML = `
        <div class="col-md-12">
            <div class="card">
                <div class="card-header">
                    <h5 class="card-title mb-0">
                        <i class="fas fa-chart-bar me-2"></i>
                        Statistik Biaya Pengiriman Tahun ${year}
                    </h5>
                </div>
                <div class="card-body">
                    <div class="row">
                        <div class="col-md-3">
                            <div class="stat-card bg-primary bg-opacity-10 p-3 rounded">
                                <div class="stat-icon text-primary mb-2">
                                    <i class="fas fa-money-bill-wave fa-2x"></i>
                                </div>
                                <h4 class="stat-value">$${totalCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h4>
                                <p class="stat-label text-muted mb-0">Total Biaya</p>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="stat-card bg-success bg-opacity-10 p-3 rounded">
                                <div class="stat-icon text-success mb-2">
                                    <i class="fas fa-shipping-fast fa-2x"></i>
                                </div>
                                <h4 class="stat-value">${totalShipments.toLocaleString()}</h4>
                                <p class="stat-label text-muted mb-0">Total Shipment</p>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="stat-card bg-info bg-opacity-10 p-3 rounded">
                                <div class="stat-icon text-info mb-2">
                                    <i class="fas fa-calculator fa-2x"></i>
                                </div>
                                <h4 class="stat-value">$${avgCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h4>
                                <p class="stat-label text-muted mb-0">Rata-rata per Bulan</p>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="stat-card bg-warning bg-opacity-10 p-3 rounded">
                                <div class="stat-icon text-warning mb-2">
                                    <i class="fas fa-chart-line fa-2x"></i>
                                </div>
                                <h4 class="stat-value">$${maxCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h4>
                                <p class="stat-label text-muted mb-0">Biaya Tertinggi</p>
                            </div>
                        </div>
                    </div>
                    <div class="row mt-3">
                        <div class="col-md-12">
                            <div class="alert alert-light">
                                <div class="d-flex align-items-center">
                                    <i class="fas fa-info-circle me-2"></i>
                                    <div>
                                        <strong>Analisis Tren Bulanan:</strong>
                                        <p class="mb-0 small">
                                            Tahun ${year} memiliki total ${totalShipments.toLocaleString()} shipment dengan total biaya sebesar $${totalCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}. 
                                            Biaya rata-rata per shipment adalah $${(totalCost / totalShipments).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    statsContainer.style.display = 'block';
}

// Add CSS styles for shipment cost chart
function addChartStyles() {
    const shipmentCostStyles = `
        /* Custom styling for line chart */
        #shipmentCostChart {
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(248, 249, 255, 0.95));
            border-radius: 12px;
            padding: 15px;
            cursor: pointer;
        }
        
        /* Point hover effect */
        #shipmentCostChart:hover {
            box-shadow: 0 5px 20px rgba(54, 162, 235, 0.1);
        }
        
        .chartjs-render-monitor .chartjs-point {
            transition: all 0.3s ease;
            filter: drop-shadow(0 2px 4px rgba(54, 162, 235, 0.3));
        }
        
        .chartjs-render-monitor .chartjs-point:hover {
            transform: scale(1.3);
            filter: drop-shadow(0 4px 8px rgba(54, 162, 235, 0.5));
        }
        
        .chartjs-render-monitor .chartjs-line {
            transition: all 0.3s ease;
        }
        
        /* Loading animation */
        .chart-loading-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 100;
            border-radius: 12px;
        }
        
        /* Chart instructions */
        .chart-instructions {
            background: linear-gradient(135deg, #36a2eb, #4bc0c0);
            color: white;
            padding: 10px 15px;
            border-radius: 8px;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(54, 162, 235, 0.3);
        }
        
        /* Stat cards styling */
        .stat-card {
            transition: all 0.3s ease;
            border: 1px solid rgba(0, 0, 0, 0.05);
        }
        
        .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        }
        
        .stat-icon {
            text-align: center;
        }
        
        .stat-value {
            font-weight: 800;
            margin: 10px 0;
            font-size: 1.5rem;
        }
        
        .stat-label {
            font-size: 0.9rem;
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
            #shipmentCostChart {
                padding: 10px;
            }
            
            .stat-value {
                font-size: 1.2rem;
            }
        }
    `;
    
    // Add styles to document if not already added
    if (!document.querySelector('#shipment-cost-chart-styles')) {
        const styleEl = document.createElement('style');
        styleEl.id = 'shipment-cost-chart-styles';
        styleEl.textContent = shipmentCostStyles;
        document.head.appendChild(styleEl);
    }
}

// Add additional styles for monthly view
function addMonthlyChartStyles() {
    const monthlyStyles = `
        /* Monthly chart specific styles */
        .monthly-bar-chart .chart-bar {
            transition: all 0.3s ease;
        }
        
        .monthly-bar-chart .chart-bar:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(54, 162, 235, 0.3);
        }
        
        /* Gradient bars effect */
        .monthly-bar-chart .chartjs-render-monitor .chart-bar {
            background: linear-gradient(0deg, 
                rgba(54, 162, 235, 0.1) 0%, 
                rgba(54, 162, 235, 0.3) 30%, 
                rgba(54, 162, 235, 0.6) 70%, 
                rgba(54, 162, 235, 0.8) 100%) !important;
        }
        
        /* Month labels styling */
        .monthly-bar-chart .chartjs-render-monitor text {
            font-weight: 500 !important;
        }
        
        /* Grid lines styling */
        .monthly-bar-chart .chartjs-grid-line {
            stroke-dasharray: 2, 2;
            stroke: rgba(54, 162, 235, 0.1);
        }
        
        /* Animation for bars */
        @keyframes barGrow {
            from {
                transform: scaleY(0);
                transform-origin: bottom;
            }
            to {
                transform: scaleY(1);
                transform-origin: bottom;
            }
        }
        
        .monthly-bar-chart .chartjs-render-monitor .chart-bar {
            animation: barGrow 0.8s ease-out forwards;
        }
    `;
    
    // Add monthly styles
    if (!document.querySelector('#monthly-chart-styles')) {
        const styleEl = document.createElement('style');
        styleEl.id = 'monthly-chart-styles';
        styleEl.textContent = monthlyStyles;
        document.head.appendChild(styleEl);
    }
}

// Export functions if needed
window.initShipmentCostChart = initShipmentCostChart;
window.createMonthlyCostChart = createMonthlyCostChart;