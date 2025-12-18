// totalAndGrowthCus.js - Customer Growth Chart with Drill-down and Cross-filtering

document.addEventListener('DOMContentLoaded', function () {
    initCustomerGrowthChart();
});

// Variabel global untuk menyimpan instance chart
let customerGrowthChart = null;

function initCustomerGrowthChart() {
    const ctx = document.getElementById("customerChart");
    if (!ctx) return;

    // Destroy existing chart
    if (customerGrowthChart) {
        customerGrowthChart.destroy();
    }

    const isDrillDown = window.drillState.customerChart.currentMode === 'monthly';
    const isFiltered = window.crossFilterState.activeFilter === 'year';
    
    if (isDrillDown) {
        // Load monthly data via AJAX
        getMonthlyCustomerData(window.drillState.customerChart.selectedYear, function(monthlyData) {
            createCustomerChart(ctx, {
                type: 'monthly',
                data: monthlyData,
                year: window.drillState.customerChart.selectedYear,
                isFiltered: isFiltered
            });
        });
    } else {
        // Show yearly data
        createCustomerChart(ctx, {
            type: 'yearly',
            data: window.customerChartData.yearly,
            isFiltered: isFiltered
        });
    }
}

function createCustomerChart(ctx, config) {
    const isMonthly = config.type === 'monthly';
    const data = config.data;
    const isFiltered = config.isFiltered;
    const year = config.year;
    
    // Tentukan warna berdasarkan apakah chart difilter
    const lineColor = isFiltered ? '#FF6B8B' : '#4a6be3';
    const backgroundColor = isFiltered ? 
        (isMonthly ? 'rgba(255, 107, 139, 0.2)' : 'rgba(255, 107, 139, 0.15)') :
        (isMonthly ? 'rgba(74, 107, 227, 0.2)' : 'rgba(74, 107, 227, 0.15)');
    
    const chartData = {
        labels: data.labels,
        datasets: [{
            label: isMonthly ? 
                `Customers per Month ${year ? `(${year})` : ''}${isFiltered ? ' (Filtered)' : ''}` : 
                `Total Customers per Year${isFiltered ? ' (Filtered)' : ''}`,
            type: "line",
            borderColor: lineColor,
            backgroundColor: backgroundColor,
            pointBackgroundColor: lineColor,
            pointBorderColor: "#ffffff",
            pointBorderWidth: 3,
            pointRadius: 8,
            pointHoverRadius: 12,
            fill: true,
            borderWidth: isFiltered ? 5 : 4,
            borderDash: isFiltered ? [5, 5] : [],
            tension: 0.3,
            data: data.data,
            pointStyle: isFiltered ? 'rectRot' : 'circle',
            pointHoverBorderWidth: 3
        }]
    };

    customerGrowthChart = new Chart(ctx, {
        type: "line",
        data: chartData,
        options: getCustomerChartOptions(isMonthly, config.year, isFiltered)
    });

    // Add click event untuk cross-filtering (Ctrl+Klik) dan drill-down
    ctx.onclick = function(evt) {
        const points = customerGrowthChart.getElementsAtEvent(evt);
        if (points.length > 0) {
            const index = points[0]._index;
            const yearValue = data.labels[index];
            
            if (window.ctrlPressed) {
                // Ctrl+Klik untuk cross-filtering berdasarkan tahun
                applyYearFilter(yearValue);
            } else if (!isMonthly) {
                // Klik normal untuk drill-down (hanya di view tahunan)
                window.drillState.customerChart.currentMode = 'monthly';
                window.drillState.customerChart.selectedYear = yearValue;
                
                // Update UI
                document.getElementById('customerChartTitle').textContent = `Pertumbuhan Customers Bulanan (Tahun ${yearValue})`;
                document.getElementById('customerChartSubtitle').textContent = `Visualisasi yang menunjukkan pertumbuhan jumlah customers per bulan pada tahun ${yearValue}.`;
                document.getElementById('customerChartBackBtn').style.display = 'block';
                
                // Reload chart dengan monthly data
                initCustomerGrowthChart();
            }
        }
    };
}

function getCustomerChartOptions(isMonthly, year, isFiltered) {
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
        tooltips: {
            enabled: true,
            mode: "index",
            intersect: false,
            backgroundColor: isFiltered ? 'rgba(255, 107, 139, 0.9)' : '#1a2036',
            titleFontColor: '#fff',
            titleFontSize: 14,
            titleFontStyle: 'bold',
            bodyFontColor: '#fff',
            bodyFontSize: 13,
            borderColor: isFiltered ? '#ff8ba3' : '#4a6be3',
            borderWidth: 2,
            cornerRadius: 8,
            padding: 15,
            displayColors: false,
            xPadding: 15,
            yPadding: 12,
            caretSize: 8,
            callbacks: {
                label: function (tooltipItem, data) {
                    var value = tooltipItem.yLabel;
                    var prefix = isFiltered ? '📌 ' : '';
                    return prefix + value.toLocaleString() + ' customers';
                },
                title: function(tooltipItems, data) {
                    var index = tooltipItems[0].index;
                    var label = data.labels[index];
                    var prefix = isFiltered ? '🎯 ' : '';
                    return isMonthly ? prefix + `Bulan: ${label}` : prefix + `Tahun: ${label}`;
                },
                footer: function(tooltipItems, data) {
                    if (isFiltered) {
                        return ['🔍 Cross-filtering aktif'];
                    }
                    return [];
                }
            }
        },
        scales: {
            xAxes: [{
                gridLines: {
                    display: true,
                    drawBorder: true,
                    borderDash: [3, 3],
                    color: 'rgba(0, 0, 0, 0.07)',
                    zeroLineColor: isFiltered ? 'rgba(255, 107, 139, 0.15)' : 'rgba(74, 107, 227, 0.15)',
                    drawTicks: true,
                    tickMarkLength: 10
                },
                ticks: {
                    fontColor: "#495057",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: isMonthly ? 11 : 12,
                    padding: 12,
                    fontStyle: '500',
                    maxRotation: isMonthly ? 45 : 0,
                    callback: function(value) {
                        if (isFiltered && value === window.crossFilterState.year) {
                            return `🎯 ${value}`;
                        }
                        return value;
                    }
                },
                scaleLabel: {
                    display: true,
                    labelString: isMonthly ? 'Bulan' : 'Tahun',
                    fontColor: '#333',
                    fontSize: 14,
                    fontStyle: 'bold',
                    padding: { top: 15, bottom: 8 }
                }
            }],
            yAxes: [{
                ticks: {
                    beginAtZero: true,
                    fontColor: "#495057",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 12,
                    padding: 12,
                    fontStyle: '500',
                    callback: function (value) {
                        return value.toLocaleString();
                    }
                },
                gridLines: {
                    drawBorder: true,
                    borderDash: [3, 3],
                    color: isFiltered ? 'rgba(255, 107, 139, 0.08)' : 'rgba(74, 107, 227, 0.08)',
                    zeroLineColor: isFiltered ? 'rgba(255, 107, 139, 0.3)' : 'rgba(74, 107, 227, 0.3)',
                    zeroLineWidth: 2,
                    drawTicks: true,
                    tickMarkLength: 8
                },
                scaleLabel: {
                    display: true,
                    labelString: 'Jumlah Customers',
                    fontColor: '#333',
                    fontSize: 14,
                    fontStyle: 'bold',
                    padding: { top: 8, bottom: 15 }
                }
            }]
        },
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
        plugins: {
            crossFilterIndicator: {
                enabled: isFiltered,
                filterType: 'year',
                filterValue: window.crossFilterState.year
            }
        }
    };
}

// Fungsi untuk reset chart ke view tahunan
function resetCustomerChart() {
    window.drillState.customerChart.currentMode = 'yearly';
    window.drillState.customerChart.selectedYear = null;
    
    // Update UI
    document.getElementById('customerChartTitle').textContent = 'Tren Pertumbuhan Customers Tahunan (Semua Tahun)';
    document.getElementById('customerChartSubtitle').textContent = 'Visualisasi yang menunjukkan tren pertumbuhan jumlah customers dari tahun ke tahun.';
    document.getElementById('customerChartBackBtn').style.display = 'none';
    
    // Reload chart
    initCustomerGrowthChart();
}

// Fungsi untuk update tombol clear filter
function updateClearFilterButton() {
    const clearBtn = document.getElementById('clearFilterBtn');
    if (clearBtn) {
        if (window.crossFilterState.activeFilter) {
            clearBtn.style.display = 'block';
        } else {
            clearBtn.style.display = 'none';
        }
    }
}

// Styling CSS untuk chart
const customerChartStyles = `
    .customer-growth-chart {
        cursor: pointer;
        position: relative;
    }
    
    .customer-growth-chart.filtered {
        border: 2px solid #FF6B8B;
        border-radius: 10px;
        padding: 15px;
        background: linear-gradient(135deg, rgba(255, 107, 139, 0.05), rgba(255, 107, 139, 0.1));
        box-shadow: 0 5px 20px rgba(255, 107, 139, 0.1);
    }
    
    .customer-growth-chart .chart-point:hover {
        transform: scale(1.2);
        transition: transform 0.2s;
    }
    
    .chart-filter-indicator {
        position: absolute;
        top: 10px;
        right: 10px;
        background: linear-gradient(135deg, #FF6B8B, #FF8BA3);
        color: white;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 0.7rem;
        font-weight: bold;
        z-index: 10;
        display: flex;
        align-items: center;
        gap: 4px;
    }
    
    .chart-back-btn {
        background: linear-gradient(135deg, #6c757d, #495057);
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 6px;
        font-weight: 600;
        transition: all 0.3s ease;
    }
    
    .chart-back-btn:hover {
        background: linear-gradient(135deg, #5a6268, #343a40);
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    
    .cross-filter-hint {
        position: absolute;
        bottom: 10px;
        left: 10px;
        background: rgba(0, 0, 0, 0.7);
        color: white;
        padding: 5px 10px;
        border-radius: 4px;
        font-size: 0.8rem;
        z-index: 10;
        display: none;
    }
    
    .customer-growth-chart:hover .cross-filter-hint {
        display: block;
    }
`;

// Tambahkan styles ke document
if (!document.querySelector('#customer-growth-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'customer-growth-styles';
    styleEl.textContent = customerChartStyles;
    document.head.appendChild(styleEl);
}

// Tambahkan indicator filter jika ada
document.addEventListener('DOMContentLoaded', function() {
    const chartContainer = document.querySelector('#customerChart').closest('.chart-container');
    if (chartContainer && window.crossFilterState.activeFilter === 'year') {
        const indicator = document.createElement('div');
        indicator.className = 'chart-filter-indicator';
        indicator.innerHTML = '<i class="fas fa-filter"></i> Filter: Tahun';
        chartContainer.style.position = 'relative';
        chartContainer.appendChild(indicator);
    }
});