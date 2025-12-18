// customerChart/totalTransactionCus.js - Versi diperbarui dengan legend buka-tutup

document.addEventListener('DOMContentLoaded', function () {
    initTransactionCustomerChart();
});

function initTransactionCustomerChart() {
    var transactionCustomerChart = document.getElementById("transactionCustomerChart");

    if (!transactionCustomerChart) {
        console.error("Transaction Customer Chart element not found!");
        return;
    }

    // Data untuk chart
    var transactionCustomerChartData = {
        labels: window.transactionCustomerLabels || [],
        datasets: [{
            label: "Nilai Total Transaksi",
            data: window.transactionCustomerData || [],
            backgroundColor: generateGradientColors(window.transactionCustomerData),
            borderColor: generateBorderColors(window.transactionCustomerData),
            borderWidth: 1,
            borderRadius: 8,
            borderSkipped: false,
            hoverBackgroundColor: generateHoverColors(window.transactionCustomerData),
            hoverBorderColor: 'rgba(255, 255, 255, 0.9)',
            hoverBorderWidth: 2,
            barPercentage: 0.7,
            categoryPercentage: 0.8
        }]
    };

    // Buat chart
    var myTransactionCustomerChart = new Chart(transactionCustomerChart, {
        type: "bar",
        data: transactionCustomerChartData,
        options: getTransactionChartOptions()
    });

    // Setup legend
    setupTransactionChartLegend(myTransactionCustomerChart);
    
    // Add CSS styles
    addTransactionChartStyles();
}

// Fungsi untuk menghasilkan warna gradien yang menarik
function generateGradientColors(data) {
    if (!data || data.length === 0) return [];
    
    const colors = [
        'rgba(74, 107, 227, 0.6)',
        'rgba(104, 97, 207, 0.6)',
        'rgba(135, 94, 191, 0.6)',
        'rgba(168, 97, 199, 0.6)',
        'rgba(199, 101, 207, 0.6)',
        'rgba(230, 107, 193, 0.6)',
        'rgba(255, 119, 168, 0.6)',
        'rgba(255, 143, 139, 0.6)',
        'rgba(255, 170, 112, 0.6)',
        'rgba(255, 199, 95, 0.6)'
    ];
    
    // Jika data lebih dari 10, ulangi warna
    return data.map((value, index) => colors[index % colors.length]);
}

// Fungsi untuk warna border
function generateBorderColors(data) {
    if (!data || data.length === 0) return [];
    
    const colors = [
        'rgb(74, 107, 227)',
        'rgb(104, 97, 207)',
        'rgb(135, 94, 191)',
        'rgb(168, 97, 199)',
        'rgb(199, 101, 207)',
        'rgb(230, 107, 193)',
        'rgb(255, 119, 168)',
        'rgb(255, 143, 139)',
        'rgb(255, 170, 112)',
        'rgb(255, 199, 95)'
    ];
    
    return data.map((value, index) => colors[index % colors.length]);
}

// Fungsi untuk warna hover
function generateHoverColors(data) {
    return generateGradientColors(data).map(color => 
        color.replace('0.8', '0.95')
    );
}

function getTransactionChartOptions() {
    return {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 1000,
            easing: 'easeOutQuart'
        },
        hover: {
            mode: 'index',
            intersect: false
        },
        tooltips: {
            mode: "index",
            intersect: false,
            backgroundColor: '#1a2036',
            titleFontColor: '#fff',
            titleFontSize: 13,
            titleFontStyle: 'bold',
            bodyFontColor: '#fff',
            bodyFontSize: 12,
            borderColor: '#4a6be3',
            borderWidth: 1,
            cornerRadius: 6,
            padding: 12,
            displayColors: false,
            xPadding: 12,
            yPadding: 10,
            caretSize: 6,
            callbacks: {
                label: function (tooltipItem, data) {
                    var label = data.datasets[tooltipItem.datasetIndex].label || '';
                    var value = tooltipItem.yLabel;
                    return '💰' + label + ': $' + value.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    });
                },
                title: function(tooltipItems, data) {
                    return '🙍‍♂️ ' + data.labels[tooltipItems[0].index];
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
                    zeroLineColor: 'rgba(74, 107, 227, 0.1)',
                    drawTicks: true,
                    tickMarkLength: 8
                },
                ticks: {
                    fontColor: "#666",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 11,
                    padding: 10,
                    maxRotation: 45,
                    minRotation: 45,
                    callback: function(value) {
                        // Singkatkan label jika terlalu panjang
                        if (value.length > 15) {
                            return value.substring(0, 12) + '...';
                        }
                        return value;
                    }
                },
                scaleLabel: {
                    display: true,
                    labelString: '10 Customers Teratas Berdasarkan Nilai Transaksi',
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
                    callback: function (value) {
                        if (value >= 1000000) {
                            return '$' + (value / 1000000).toFixed(1) + 'M';
                        } else if (value >= 1000) {
                            return '$' + (value / 1000).toFixed(0) + 'K';
                        }
                        return '$' + value;
                    },
                    maxTicksLimit: 8
                },
                gridLines: {
                    drawBorder: true,
                    borderDash: [2, 2],
                    color: 'rgba(74, 107, 227, 0.05)',
                    zeroLineColor: 'rgba(74, 107, 227, 0.3)',
                    zeroLineWidth: 2,
                    drawTicks: true,
                    tickMarkLength: 5
                },
                scaleLabel: {
                    display: true,
                    labelString: 'Nilai Transaksi ($)',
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
        legendCallback: function (chart) {
            return generateTransactionLegendHTML(chart);
        },
        elements: {
            rectangle: {
                borderSkipped: false
            }
        },
        layout: {
            padding: {
                left: 10,
                right: 10,
                top: 25,
                bottom: 15
            }
        }
    };
}

function generateTransactionLegendHTML(chart) {
    var text = [];
    var labels = chart.data.labels;
    var data = chart.data.datasets[0].data;
    
    // Hitung statistik
    var totalValue = data.reduce((a, b) => a + b, 0);
    var avgValue = data.length > 0 ? totalValue / data.length : 0;
    var maxValue = data.length > 0 ? Math.max(...data) : 0;
    var maxCustomerIndex = data.indexOf(maxValue);
    var maxCustomer = labels[maxCustomerIndex] || '';
    
    text.push('<div class="transaction-chart-legend-container">');
    
    // Header dengan toggle button
    text.push('<div class="legend-header">');
    text.push('<div class="header-title">');
    text.push('<h5 class="legend-title"><i class="fas fa-chart-bar me-2"></i>Transaction Analytics</h5>');
    text.push('<div class="header-subtitle">10 Customers Teratas Berdasarkan Nilai Transaksi</div>');
    text.push('</div>');
    text.push('<div class="legend-toggle">');
    text.push('<button class="toggle-btn active" data-target="summary-panel">');
    text.push('<i class="fas fa-chart-pie"></i> Summary');
    text.push('</button>');
    text.push('<button class="toggle-btn" data-target="details-panel">');
    text.push('<i class="fas fa-list-ol"></i> Details');
    text.push('</button>');
    text.push('<button class="toggle-btn" data-target="performance-panel">');
    text.push('<i class="fas fa-tachometer-alt"></i> Analysis');
    text.push('</button>');
    text.push('</div>');
    text.push('</div>');
    
    // Summary Panel (Default aktif)
    text.push('<div id="summary-panel" class="legend-panel active">');
    
    // Statistics Summary Cards
    text.push('<div class="legend-summary">');
    text.push('<div class="legend-stats">');
    
    // Total Value Card
    text.push('<div class="stat-card stat-card-total">');
    text.push('<div class="stat-icon"><i class="fas fa-money-bill-wave"></i></div>');
    text.push('<div class="stat-content">');
    text.push('<div class="stat-value">' + formatCurrency(totalValue) + '</div>');
    text.push('<div class="stat-label">Total Transaction Value</div>');
    text.push('</div>');
    text.push('</div>');
    
    // Average Value Card
    text.push('<div class="stat-card stat-card-avg">');
    text.push('<div class="stat-icon"><i class="fas fa-chart-line"></i></div>');
    text.push('<div class="stat-content">');
    text.push('<div class="stat-value">' + formatCurrency(avgValue) + '</div>');
    text.push('<div class="stat-label">Average per Customer</div>');
    text.push('</div>');
    text.push('</div>');
    
    // Max Value Card
    text.push('<div class="stat-card stat-card-max">');
    text.push('<div class="stat-icon"><i class="fas fa-crown"></i></div>');
    text.push('<div class="stat-content">');
    text.push('<div class="stat-value">' + formatCurrency(maxValue) + '</div>');
    text.push('<div class="stat-label">Highest Transaction</div>');
    if (maxCustomer) {
        text.push('<div class="stat-subtext">' + maxCustomer + '</div>');
    }
    text.push('</div>');
    text.push('</div>');
    
    text.push('</div>'); // Close legend-stats
    
    // Quick Stats Row
    text.push('<div class="quick-stats">');
    text.push('<div class="quick-stat">');
    text.push('<span class="quick-stat-value">' + labels.length + '</span>');
    text.push('<span class="quick-stat-label">Customers</span>');
    text.push('</div>');
    text.push('<div class="quick-stat">');
    text.push('<span class="quick-stat-value">' + formatCurrency(Math.min(...data)) + '</span>');
    text.push('<span class="quick-stat-label">Lowest Value</span>');
    text.push('</div>');
    text.push('<div class="quick-stat">');
    text.push('<span class="quick-stat-value">' + formatCurrency(Math.max(...data) - Math.min(...data)) + '</span>');
    text.push('<span class="quick-stat-label">Value Range</span>');
    text.push('</div>');
    text.push('</div>');
    
    text.push('</div>'); // Close legend-summary
    text.push('</div>'); // Close summary-panel
    
    // Details Panel
    text.push('<div id="details-panel" class="legend-panel">');
    text.push('<div class="customer-transaction-list">');
    text.push('<h6 class="legend-subtitle"><i class="fas fa-list-ol me-1"></i> Customer Ranking Details</h6>');
    text.push('<div class="panel-description">Detailed breakdown of each customer\'s transaction value</div>');
    text.push('<ul class="transaction-legend">');

    for (var i = 0; i < labels.length && i < 10; i++) {
        var percentage = totalValue > 0 ? (data[i] / totalValue * 100).toFixed(1) : 0;
        
        text.push(
            '<li>' +
            '<div class="customer-rank">' +
            '<span class="rank-badge">' + (i + 1) + '</span>' +
            '<span class="customer-name">' + labels[i] + '</span>' +
            '</div>' +
            '<div class="customer-data">' +
            '<div class="progress-section">' +
            '<div class="progress-info">' +
            '<span class="percentage">' + percentage + '%</span>' +
            '<span class="value-label">of total</span>' +
            '</div>' +
            '<div class="legend-progress-container">' +
            '<div class="legend-progress-bar" style="width: ' + percentage + '%; background-color:' + chart.data.datasets[0].backgroundColor[i] + '"></div>' +
            '</div>' +
            '</div>' +
            '<div class="amount-section">' +
            '<span class="legend-amount">' + formatCurrency(data[i]) + '</span>' +
            '</div>' +
            '</div>' +
            '</li>'
        );
    }
    text.push('</ul>');
    text.push('</div>');
    text.push('</div>'); // Close details-panel
    
    // Performance Panel
    text.push('<div id="performance-panel" class="legend-panel">');
    text.push('<div class="performance-indicator">');
    text.push('<h6 class="legend-subtitle"><i class="fas fa-chart-line me-1"></i> Performance Analysis</h6>');
    text.push('<div class="panel-description">Transaction value distribution analysis</div>');
    
    // Performance Metrics
    text.push('<div class="performance-metrics">');
    text.push('<div class="metric-card">');
    text.push('<div class="metric-icon" style="background: rgba(74, 107, 227, 0.1); color: #4a6be3;">');
    text.push('<i class="fas fa-balance-scale"></i>');
    text.push('</div>');
    text.push('<div class="metric-content">');
    text.push('<div class="metric-value">' + (avgValue > 0 ? ((maxValue / avgValue).toFixed(1)) : '0') + 'x</div>');
    text.push('<div class="metric-label">Max/Avg Ratio</div>');
    text.push('</div>');
    text.push('</div>');
    
    text.push('<div class="metric-card">');
    text.push('<div class="metric-icon" style="background: rgba(40, 167, 69, 0.1); color: #28a745;">');
    text.push('<i class="fas fa-arrow-up"></i>');
    text.push('</div>');
    text.push('<div class="metric-content">');
    text.push('<div class="metric-value">' + getPerformanceLevel(data, avgValue) + '</div>');
    text.push('<div class="metric-label">Performance Level</div>');
    text.push('</div>');
    text.push('</div>');
    
    text.push('<div class="metric-card">');
    text.push('<div class="metric-icon" style="background: rgba(255, 193, 7, 0.1); color: #ffc107;">');
    text.push('<i class="fas fa-chart-bar"></i>');
    text.push('</div>');
    text.push('<div class="metric-content">');
    text.push('<div class="metric-value">' + calculateValueDistribution(data, avgValue).high + '%</div>');
    text.push('<div class="metric-label">High Performers</div>');
    text.push('</div>');
    text.push('</div>');
    text.push('</div>');
    
    // Performance Scale
    text.push('<div class="performance-scale">');
    text.push('<h6 class="scale-title"><i class="fas fa-layer-group me-1"></i> Value Categories</h6>');
    text.push('<div class="indicator-scale">');
    text.push('<div class="indicator-item indicator-low">');
    text.push('<span class="indicator-dot"></span>');
    text.push('<span class="indicator-text">Low: &lt; ' + formatCurrency(avgValue * 0.5) + '</span>');
    text.push('<span class="indicator-count">' + calculateValueDistribution(data, avgValue).low + ' customers</span>');
    text.push('</div>');
    text.push('<div class="indicator-item indicator-medium">');
    text.push('<span class="indicator-dot"></span>');
    text.push('<span class="indicator-text">Medium: ' + formatCurrency(avgValue * 0.5) + ' - ' + formatCurrency(avgValue * 1.5) + '</span>');
    text.push('<span class="indicator-count">' + calculateValueDistribution(data, avgValue).medium + ' customers</span>');
    text.push('</div>');
    text.push('<div class="indicator-item indicator-high">');
    text.push('<span class="indicator-dot"></span>');
    text.push('<span class="indicator-text">High: &gt; ' + formatCurrency(avgValue * 1.5) + '</span>');
    text.push('<span class="indicator-count">' + calculateValueDistribution(data, avgValue).high + ' customers</span>');
    text.push('</div>');
    text.push('</div>');
    text.push('</div>');
    text.push('</div>');
    text.push('</div>'); // Close performance-panel
    
    // Toggle Indicator
    text.push('<div class="panel-indicator">');
    text.push('<span class="indicator-text"><i class="fas fa-info-circle me-1"></i>Click buttons above to switch panels</span>');
    text.push('<div class="panel-controls">');
    text.push('<button class="collapse-all"><i class="fas fa-compress"></i> Collapse All</button>');
    text.push('<button class="expand-all"><i class="fas fa-expand"></i> Expand All</button>');
    text.push('</div>');
    text.push('</div>');
    
    text.push('</div>'); // Close container
    return text.join("");
}

// Fungsi helper untuk performance analysis
function getPerformanceLevel(data, avgValue) {
    if (data.length === 0) return 'N/A';
    
    var highCount = data.filter(value => value > avgValue * 1.5).length;
    var total = data.length;
    var highPercentage = (highCount / total) * 100;
    
    if (highPercentage >= 40) return 'Excellent';
    if (highPercentage >= 20) return 'Good';
    if (highPercentage >= 10) return 'Average';
    return 'Below Average';
}

function calculateValueDistribution(data, avgValue) {
    var low = 0, medium = 0, high = 0;
    
    data.forEach(value => {
        if (value < avgValue * 0.5) low++;
        else if (value <= avgValue * 1.5) medium++;
        else high++;
    });
    
    var total = data.length;
    return {
        low: Math.round((low / total) * 100),
        medium: Math.round((medium / total) * 100),
        high: Math.round((high / total) * 100)
    };
}

function formatCurrency(value) {
    if (value >= 1000000) {
        return '$' + (value / 1000000).toFixed(2) + 'M';
    } else if (value >= 1000) {
        return '$' + (value / 1000).toFixed(1) + 'K';
    }
    return '$' + value.toLocaleString(undefined, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
}

function setupTransactionChartLegend(chart) {
    var legendContainer = document.getElementById("transactionCustomerChartLegend");
    if (legendContainer) {
        legendContainer.innerHTML = chart.generateLegend();
        
        // Add event listeners for toggle buttons
        setupLegendToggleButtons();
    }
}

function setupLegendToggleButtons() {
    // Toggle between panels
    var toggleButtons = document.querySelectorAll('.toggle-btn');
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            var targetPanel = this.getAttribute('data-target');
            
            // Remove active class from all buttons and panels
            toggleButtons.forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.legend-panel').forEach(panel => {
                panel.classList.remove('active');
                panel.style.display = 'none';
            });
            
            // Add active class to clicked button and show target panel
            this.classList.add('active');
            var targetElement = document.getElementById(targetPanel);
            if (targetElement) {
                targetElement.classList.add('active');
                targetElement.style.display = 'block';
            }
        });
    });
    
    // Collapse/Expand All buttons
    var collapseAllBtn = document.querySelector('.collapse-all');
    var expandAllBtn = document.querySelector('.expand-all');
    
    if (collapseAllBtn) {
        collapseAllBtn.addEventListener('click', function() {
            document.querySelectorAll('.legend-panel').forEach(panel => {
                panel.style.display = 'none';
                panel.classList.remove('active');
            });
            
            // Show only summary panel
            document.getElementById('summary-panel').style.display = 'block';
            document.getElementById('summary-panel').classList.add('active');
            
            // Update buttons
            toggleButtons.forEach(btn => btn.classList.remove('active'));
            document.querySelector('.toggle-btn[data-target="summary-panel"]').classList.add('active');
        });
    }
    
    if (expandAllBtn) {
        expandAllBtn.addEventListener('click', function() {
            document.querySelectorAll('.legend-panel').forEach(panel => {
                panel.style.display = 'block';
                panel.classList.add('active');
            });
            
            // Make all buttons active
            toggleButtons.forEach(btn => btn.classList.add('active'));
        });
    }
}

function addTransactionChartStyles() {
    if (!document.querySelector('#transactionChartStyles')) {
        var style = document.createElement('style');
        style.id = 'transactionChartStyles';
        style.innerHTML = `
            .transaction-chart-legend-container {
                background: #f8f9fa;
                border-radius: 12px;
                padding: 0;
                margin-top: 20px;
                border: 1px solid #e3e6f0;
                box-shadow: 0 2px 15px rgba(0,0,0,0.05);
                overflow: hidden;
            }
            
            /* Legend Header */
            .legend-header {
                background: linear-gradient(135deg, #4a6be3 0%, #6861cf 100%);
                padding: 20px 25px;
                color: white;
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 15px;
            }
            
            .header-title {
                flex: 1;
                min-width: 200px;
            }
            
            .legend-title {
                color: white;
                font-weight: 700;
                margin: 0 0 5px 0;
                font-size: 1.3rem;
                display: flex;
                align-items: center;
            }
            
            .header-subtitle {
                font-size: 0.9rem;
                opacity: 0.9;
                font-weight: 400;
            }
            
            .legend-toggle {
                display: flex;
                gap: 8px;
                background: rgba(255, 255, 255, 0.15);
                padding: 4px;
                border-radius: 8px;
                flex-wrap: wrap;
            }
            
            .toggle-btn {
                background: transparent;
                border: none;
                color: rgba(255, 255, 255, 0.8);
                padding: 10px 16px;
                border-radius: 6px;
                font-size: 0.85rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 6px;
            }
            
            .toggle-btn:hover {
                background: rgba(255, 255, 255, 0.1);
                color: white;
            }
            
            .toggle-btn.active {
                background: white;
                color: #4a6be3;
                box-shadow: 0 2px 8px rgba(0,0,0,0.15);
            }
            
            /* Legend Panels */
            .legend-panel {
                padding: 25px;
                display: none;
                animation: fadeIn 0.4s ease-out;
            }
            
            .legend-panel.active {
                display: block;
            }
            
            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .panel-description {
                color: #6c757d;
                font-size: 0.9rem;
                margin-bottom: 20px;
                font-style: italic;
            }
            
            /* Summary Panel */
            .legend-summary {
                background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
                border-radius: 10px;
                padding: 25px;
                box-shadow: 0 4px 12px rgba(74, 107, 227, 0.1);
                border: 1px solid rgba(74, 107, 227, 0.1);
            }
            
            .legend-stats {
                display: flex;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 20px;
                margin-bottom: 25px;
            }
            
            .stat-card {
                flex: 1;
                min-width: 200px;
                background: white;
                border-radius: 12px;
                padding: 25px;
                display: flex;
                align-items: center;
                transition: all 0.3s ease;
                border: 1px solid rgba(74, 107, 227, 0.1);
                box-shadow: 0 4px 6px rgba(0,0,0,0.05);
            }
            
            .stat-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 12px 20px rgba(0,0,0,0.1);
            }
            
            .stat-card-total {
                border-top: 4px solid #4a6be3;
            }
            
            .stat-card-avg {
                border-top: 4px solid #6861cf;
            }
            
            .stat-card-max {
                border-top: 4px solid #ff7749;
            }
            
            .stat-icon {
                width: 60px;
                height: 60px;
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-right: 20px;
                font-size: 1.8rem;
                flex-shrink: 0;
            }
            
            .stat-card-total .stat-icon {
                background: rgba(74, 107, 227, 0.1);
                color: #4a6be3;
            }
            
            .stat-card-avg .stat-icon {
                background: rgba(104, 97, 207, 0.1);
                color: #6861cf;
            }
            
            .stat-card-max .stat-icon {
                background: rgba(255, 119, 73, 0.1);
                color: #ff7749;
            }
            
            .stat-content {
                flex-grow: 1;
            }
            
            .stat-value {
                font-size: 1.8rem;
                font-weight: 800;
                color: #2c3e50;
                line-height: 1.2;
                margin-bottom: 8px;
            }
            
            .stat-label {
                font-size: 0.95rem;
                color: #6c757d;
                font-weight: 500;
            }
            
            .stat-subtext {
                font-size: 0.85rem;
                color: #adb5bd;
                margin-top: 6px;
                font-weight: 500;
            }
            
            /* Quick Stats */
            .quick-stats {
                display: flex;
                justify-content: space-around;
                background: white;
                padding: 20px;
                border-radius: 10px;
                border: 1px solid #e9ecef;
                gap: 15px;
                flex-wrap: wrap;
            }
            
            .quick-stat {
                text-align: center;
                flex: 1;
                min-width: 120px;
                padding: 15px;
                border-radius: 8px;
                background: #f8f9ff;
                transition: all 0.3s ease;
            }
            
            .quick-stat:hover {
                background: #eef1ff;
                transform: translateY(-3px);
            }
            
            .quick-stat-value {
                display: block;
                font-size: 1.5rem;
                font-weight: 700;
                color: #4a6be3;
                line-height: 1.2;
            }
            
            .quick-stat-label {
                display: block;
                font-size: 0.85rem;
                color: #6c757d;
                margin-top: 8px;
                font-weight: 500;
            }
            
            /* Details Panel */
            .customer-transaction-list {
                background: white;
                border-radius: 10px;
                padding: 25px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            }
            
            .legend-subtitle {
                color: #495057;
                font-weight: 700;
                margin-bottom: 10px;
                font-size: 1.1rem;
                display: flex;
                align-items: center;
            }
            
            .transaction-legend {
                list-style: none;
                padding: 0;
                margin: 0;
            }
            
            .transaction-legend li {
                display: flex;
                flex-direction: column;
                padding: 20px;
                border-bottom: 1px solid #f0f2f7;
                transition: all 0.3s ease;
                background: white;
                border-radius: 8px;
                margin-bottom: 10px;
            }
            
            .transaction-legend li:hover {
                background-color: #f8f9ff;
                transform: translateX(5px);
                box-shadow: 0 5px 15px rgba(74, 107, 227, 0.15);
            }
            
            .transaction-legend li:last-child {
                border-bottom: none;
                margin-bottom: 0;
            }
            
            .customer-rank {
                display: flex;
                align-items: center;
                margin-bottom: 15px;
            }
            
            .rank-badge {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 35px;
                height: 35px;
                border-radius: 10px;
                color: white;
                font-weight: bold;
                font-size: 1rem;
                margin-right: 15px;
                flex-shrink: 0;
                box-shadow: 0 3px 8px rgba(0,0,0,0.2);
                background: linear-gradient(135deg, #4a6be3 0%, #6861cf 100%);
            }
            
            .customer-name {
                font-size: 1.05rem;
                color: #2c3e50;
                font-weight: 600;
                flex-grow: 1;
            }
            
            .customer-data {
                display: flex;
                align-items: center;
                gap: 20px;
                flex-wrap: wrap;
            }
            
            .progress-section {
                flex: 1;
                min-width: 200px;
            }
            
            .progress-info {
                display: flex;
                justify-content: space-between;
                margin-bottom: 8px;
            }
            
            .percentage {
                font-weight: 700;
                color: #4a6be3;
                font-size: 1.1rem;
            }
            
            .value-label {
                font-size: 0.85rem;
                color: #6c757d;
            }
            
            .legend-progress-container {
                height: 12px;
                background: #e9ecef;
                border-radius: 6px;
                overflow: hidden;
            }
            
            .legend-progress-bar {
                height: 100%;
                border-radius: 6px;
                transition: width 0.5s ease;
            }
            
            .amount-section {
                min-width: 120px;
            }
            
            .legend-amount {
                font-weight: 800;
                color: #4a6be3;
                background: rgba(74, 107, 227, 0.1);
                padding: 10px 20px;
                border-radius: 25px;
                font-size: 1rem;
                text-align: center;
                display: inline-block;
                min-width: 120px;
            }
            
            /* Performance Panel */
            .performance-indicator {
                background: white;
                border-radius: 10px;
                padding: 25px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            }
            
            .performance-metrics {
                display: flex;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 20px;
                margin-bottom: 30px;
            }
            
            .metric-card {
                flex: 1;
                min-width: 150px;
                background: #f8f9ff;
                border-radius: 12px;
                padding: 25px;
                display: flex;
                align-items: center;
                transition: all 0.3s ease;
                border: 1px solid rgba(74, 107, 227, 0.1);
            }
            
            .metric-card:hover {
                transform: translateY(-3px);
                box-shadow: 0 8px 20px rgba(0,0,0,0.1);
            }
            
            .metric-icon {
                width: 50px;
                height: 50px;
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-right: 20px;
                font-size: 1.5rem;
                flex-shrink: 0;
            }
            
            .metric-content {
                flex-grow: 1;
            }
            
            .metric-value {
                font-size: 1.8rem;
                font-weight: 800;
                color: #2c3e50;
                line-height: 1.2;
                margin-bottom: 5px;
            }
            
            .metric-label {
                font-size: 0.9rem;
                color: #6c757d;
                font-weight: 500;
            }
            
            .performance-scale {
                background: #f8f9ff;
                border-radius: 10px;
                padding: 25px;
                border: 1px solid rgba(74, 107, 227, 0.1);
            }
            
            .scale-title {
                color: #495057;
                font-weight: 700;
                margin-bottom: 20px;
                font-size: 1.1rem;
                display: flex;
                align-items: center;
            }
            
            .indicator-scale {
                display: flex;
                flex-direction: column;
                gap: 15px;
            }
            
            .indicator-item {
                display: flex;
                align-items: center;
                background: white;
                padding: 20px;
                border-radius: 10px;
                border-left: 4px solid;
                box-shadow: 0 2px 8px rgba(0,0,0,0.05);
            }
            
            .indicator-low {
                border-left-color: #ff7749;
            }
            
            .indicator-medium {
                border-left-color: #4a6be3;
            }
            
            .indicator-high {
                border-left-color: #28a745;
            }
            
            .indicator-dot {
                width: 14px;
                height: 14px;
                border-radius: 50%;
                margin-right: 15px;
                flex-shrink: 0;
            }
            
            .indicator-low .indicator-dot {
                background: #ff7749;
            }
            
            .indicator-medium .indicator-dot {
                background: #4a6be3;
            }
            
            .indicator-high .indicator-dot {
                background: #28a745;
            }
            
            .indicator-text {
                font-size: 0.95rem;
                color: #2c3e50;
                font-weight: 600;
                flex-grow: 1;
            }
            
            .indicator-count {
                font-size: 0.85rem;
                color: #6c757d;
                background: #f8f9fa;
                padding: 4px 12px;
                border-radius: 15px;
                font-weight: 500;
            }
            
            /* Panel Indicator */
            .panel-indicator {
                background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);
                padding: 15px 25px;
                border-top: 1px solid #e3e6f0;
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 15px;
            }
            
            .indicator-text {
                font-size: 0.9rem;
                color: #6c757d;
                display: flex;
                align-items: center;
            }
            
            .panel-controls {
                display: flex;
                gap: 10px;
            }
            
            .panel-controls button {
                background: white;
                border: 1px solid #4a6be3;
                color: #4a6be3;
                padding: 8px 16px;
                border-radius: 6px;
                font-size: 0.85rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 6px;
            }
            
            .panel-controls button:hover {
                background: #4a6be3;
                color: white;
                transform: translateY(-2px);
                box-shadow: 0 4px 8px rgba(74, 107, 227, 0.3);
            }
            
            /* Responsive Design */
            @media (max-width: 1200px) {
                .legend-stats, .performance-metrics {
                    flex-direction: column;
                }
                
                .stat-card, .metric-card {
                    min-width: 100%;
                }
                
                .legend-header {
                    flex-direction: column;
                    align-items: stretch;
                }
                
                .legend-toggle {
                    justify-content: center;
                }
            }
            
            @media (max-width: 768px) {
                .legend-panel {
                    padding: 15px;
                }
                
                .legend-summary {
                    padding: 15px;
                }
                
                .stat-card {
                    padding: 20px;
                    flex-direction: column;
                    text-align: center;
                }
                
                .stat-icon {
                    margin-right: 0;
                    margin-bottom: 15px;
                }
                
                .customer-data {
                    flex-direction: column;
                    align-items: stretch;
                }
                
                .progress-section {
                    min-width: 100%;
                }
                
                .amount-section {
                    align-self: center;
                }
                
                .quick-stats {
                    flex-direction: column;
                    align-items: center;
                }
                
                .quick-stat {
                    min-width: 100%;
                }
                
                .panel-indicator {
                    flex-direction: column;
                    text-align: center;
                }
                
                .panel-controls {
                    width: 100%;
                    justify-content: center;
                }
                
                .toggle-btn {
                    padding: 8px 12px;
                    font-size: 0.8rem;
                }
            }
            
            /* Animations */
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateX(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            .transaction-chart-legend-container {
                animation: slideIn 0.5s ease-out;
            }
        `;
        document.head.appendChild(style);
    }
}