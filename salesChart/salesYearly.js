// salesYearly.js - Yearly Sales Chart with Drill-down

document.addEventListener('DOMContentLoaded', function() {
    initYearlySalesChart();
});

// Variabel global untuk menyimpan instance chart
let yearlySalesChart = null;

// Fungsi untuk menginisialisasi chart
function initYearlySalesChart() {
    const ctx = document.getElementById('yearlySalesChart');
    if (!ctx) return;

    // Destroy existing chart
    if (yearlySalesChart) {
        yearlySalesChart.destroy();
    }

    const isDrillDown = window.drillState.yearlySales.currentMode === 'monthly';
    
    if (isDrillDown) {
        // Load monthly data via AJAX
        getMonthlySalesData(window.drillState.yearlySales.selectedYear, function(monthlyData) {
            createYearlySalesChart(ctx, {
                type: 'monthly',
                data: monthlyData,
                year: window.drillState.yearlySales.selectedYear
            });
        });
    } else {
        // Show yearly data
        createYearlySalesChart(ctx, {
            type: 'yearly',
            data: window.yearlySalesData.yearly
        });
    }
}

// Fungsi untuk membuat chart
function createYearlySalesChart(ctx, config) {
    const isMonthly = config.type === 'monthly';
    const data = config.data;
    const ctx2d = ctx.getContext('2d');
    
    // Warna gradient untuk bar chart
    const gradient = ctx2d.createLinearGradient(0, 0, 0, 400);
    if (isMonthly) {
        gradient.addColorStop(0, 'rgba(255, 107, 53, 0.8)');
        gradient.addColorStop(1, 'rgba(255, 107, 53, 0.1)');
    } else {
        gradient.addColorStop(0, 'rgba(54, 162, 235, 0.8)');
        gradient.addColorStop(1, 'rgba(54, 162, 235, 0.1)');
    }
    
    const chartData = {
        labels: data.labels,
        datasets: [{
            label: isMonthly ? `Penjualan Bulanan (${config.year})` : 'Total Pesanan per Tahun',
            data: data.data,
            backgroundColor: gradient,
            borderColor: isMonthly ? '#FF6B35' : '#36A2EB',
            borderWidth: 2,
            borderRadius: 8,
            hoverBackgroundColor: isMonthly ? '#FF5722' : '#1E88E5',
            barPercentage: 0.7,
            categoryPercentage: 0.8
        }]
    };
    
    // Buat chart
    yearlySalesChart = new Chart(ctx2d, {
        type: 'bar',
        data: chartData,
        options: getYearlySalesChartOptions(isMonthly, config.year)
    });

    // Add click event for drill-down (only for yearly view)
    if (!isMonthly && data.yearDetails) {
        ctx.onclick = function(evt) {
            const points = yearlySalesChart.getElementsAtEvent(evt);
            if (points.length > 0) {
                const index = points[0]._index;
                const year = data.labels[index];
                const yearDetail = data.yearDetails[index];
                
                // Update drill state
                window.drillState.yearlySales.currentMode = 'monthly';
                window.drillState.yearlySales.selectedYear = year;
                
                // Update UI
                document.getElementById('yearlySalesChartTitle').textContent = `Tren Penjualan Bulanan (Tahun ${year})`;
                document.getElementById('yearlySalesChartSubtitle').textContent = `Analisis penjualan per bulan pada tahun ${year}`;
                document.getElementById('yearlySalesAlertText').textContent = `Visualisasi ini menunjukkan detail penjualan per bulan pada tahun ${year}. Analisis pola musiman dan performa bulanan.`;
                document.getElementById('yearlySalesChartBackBtn').style.display = 'block';
                
                // Update legend
                updateYearlySalesLegend('monthly', { year: year, data: null });
                
                // Reload chart with monthly data
                initYearlySalesChart();
            }
        };
    } else if (isMonthly) {
        // Update legend for monthly view
        updateYearlySalesLegend('monthly', { year: config.year, data: data });
    } else {
        // Update legend for yearly view
        updateYearlySalesLegend('yearly', { data: data });
    }
}

function getYearlySalesChartOptions(isMonthly, year) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        onClick: isMonthly ? null : undefined,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                mode: 'index',
                intersect: false,
                backgroundColor: 'rgba(0, 0, 0, 0.85)',
                titleFont: {
                    size: 13,
                    family: "'Public Sans', sans-serif",
                    weight: '600'
                },
                bodyFont: {
                    size: 13,
                    family: "'Public Sans', sans-serif"
                },
                padding: 12,
                cornerRadius: 8,
                boxPadding: 6,
                displayColors: true,
                callbacks: {
                    label: function(context) {
                        const value = context.parsed.y;
                        const label = context.dataset.label.split(' ')[0];
                        return `${label}: ${value.toLocaleString('id-ID')} pesanan`;
                    },
                    title: function(tooltipItems) {
                        const index = tooltipItems[0].dataIndex;
                        if (isMonthly) {
                            return `Bulan ${tooltipItems[0].label} ${year}`;
                        } else {
                            return `Tahun ${tooltipItems[0].label}`;
                        }
                    },
                    afterLabel: function(context) {
                        if (!isMonthly && window.yearlySalesData.yearly.revenues) {
                            const index = context.dataIndex;
                            const revenue = window.yearlySalesData.yearly.revenues[index];
                            return `Pendapatan: $${revenue.toLocaleString('id-ID')}`;
                        }
                        return '';
                    }
                }
            }
        },
        scales: {
            x: {
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                    drawBorder: false
                },
                ticks: {
                    font: {
                        size: 12,
                        family: "'Public Sans', sans-serif",
                        weight: '500'
                    },
                    color: '#6c757d',
                    maxRotation: isMonthly ? 45 : 0
                },
                title: {
                    display: true,
                    text: isMonthly ? 'Bulan' : 'Tahun',
                    font: {
                        size: 14,
                        family: "'Public Sans', sans-serif",
                        weight: '600'
                    },
                    color: '#495057',
                    padding: { top: 10, bottom: 5 }
                }
            },
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                    drawBorder: false
                },
                ticks: {
                    font: {
                        size: 12,
                        family: "'Public Sans', sans-serif",
                        weight: '500'
                    },
                    color: '#6c757d',
                    callback: function(value) {
                        return value.toLocaleString('id-ID');
                    },
                    padding: 10
                },
                title: {
                    display: true,
                    text: 'Jumlah Penjualan (Pesanan)',
                    font: {
                        size: 14,
                        family: "'Public Sans', sans-serif",
                        weight: '600'
                    },
                    color: '#495057',
                    padding: { top: 10, bottom: 20 }
                }
            }
        },
        interaction: {
            intersect: false,
            mode: 'nearest'
        },
        animation: {
            duration: 1000,
            easing: 'easeOutQuart'
        }
    };
}

// Fungsi untuk update legend/statistik
function updateYearlySalesLegend(mode, data) {
    const legendContainer = document.getElementById('yearlySalesLegend');
    
    if (mode === 'yearly') {
        const stats = data.data.stats;
        legendContainer.innerHTML = `
            <div class="row">
                <div class="col-md-3">
                    <div class="card card-stats card-round">
                        <div class="card-body">
                            <div class="row align-items-center">
                                <div class="col-icon">
                                    <div class="icon-big text-center icon-info bubble-shadow-small">
                                        <i class="fas fa-calendar-alt"></i>
                                    </div>
                                </div>
                                <div class="col col-stats ms-2 ms-sm-0">
                                    <div class="numbers">
                                        <p class="card-category">Rentang Tahun</p>
                                        <h4 class="card-title">${stats.startYear} - ${stats.endYear}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card card-stats card-round">
                        <div class="card-body">
                            <div class="row align-items-center">
                                <div class="col-icon">
                                    <div class="icon-big text-center icon-success bubble-shadow-small">
                                        <i class="fas fa-chart-line"></i>
                                    </div>
                                </div>
                                <div class="col col-stats ms-2 ms-sm-0">
                                    <div class="numbers">
                                        <p class="card-category">Pertumbuhan</p>
                                        <h4 class="card-title">${stats.growthRate}%</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card card-stats card-round">
                        <div class="card-body">
                            <div class="row align-items-center">
                                <div class="col-icon">
                                    <div class="icon-big text-center icon-warning bubble-shadow-small">
                                        <i class="fas fa-trophy"></i>
                                    </div>
                                </div>
                                <div class="col col-stats ms-2 ms-sm-0">
                                    <div class="numbers">
                                        <p class="card-category">Tahun Terbaik</p>
                                        <h4 class="card-title">${stats.peakYear}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card card-stats card-round">
                        <div class="card-body">
                            <div class="row align-items-center">
                                <div class="col-icon">
                                    <div class="icon-big text-center icon-primary bubble-shadow-small">
                                        <i class="fas fa-shopping-cart"></i>
                                    </div>
                                </div>
                                <div class="col col-stats ms-2 ms-sm-0">
                                    <div class="numbers">
                                        <p class="card-category">Rata-rata/Tahun</p>
                                        <h4 class="card-title">${stats.avgOrdersPerYear.toLocaleString('id-ID')}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else {
        // Monthly legend
        if (data.data && data.data.stats) {
            const stats = data.data.stats;
            legendContainer.innerHTML = `
                <div class="row">
                    <div class="col-md-4">
                        <div class="card card-stats card-round">
                            <div class="card-body">
                                <div class="row align-items-center">
                                    <div class="col-icon">
                                        <div class="icon-big text-center icon-info bubble-shadow-small">
                                            <i class="fas fa-calendar"></i>
                                        </div>
                                    </div>
                                    <div class="col col-stats ms-2 ms-sm-0">
                                        <div class="numbers">
                                            <p class="card-category">Tahun</p>
                                            <h4 class="card-title">${data.year}</h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card card-stats card-round">
                            <div class="card-body">
                                <div class="row align-items-center">
                                    <div class="col-icon">
                                        <div class="icon-big text-center icon-success bubble-shadow-small">
                                            <i class="fas fa-chart-pie"></i>
                                        </div>
                                    </div>
                                    <div class="col col-stats ms-2 ms-sm-0">
                                        <div class="numbers">
                                            <p class="card-category">Total Pesanan</p>
                                            <h4 class="card-title">${stats.totalMonthlyOrders.toLocaleString('id-ID')}</h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card card-stats card-round">
                            <div class="card-body">
                                <div class="row align-items-center">
                                    <div class="col-icon">
                                        <div class="icon-big text-center icon-warning bubble-shadow-small">
                                            <i class="fas fa-star"></i>
                                        </div>
                                    </div>
                                    <div class="col col-stats ms-2 ms-sm-0">
                                        <div class="numbers">
                                            <p class="card-category">Bulan Terbaik</p>
                                            <h4 class="card-title">${stats.peakMonth}</h4>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="row mt-3">
                    <div class="col-12">
                        <div class="alert alert-light">
                            <div class="d-flex align-items-center">
                                <i class="fas fa-info-circle me-2 text-primary"></i>
                                <small>
                                    Bulan <strong>${stats.peakMonth}</strong> memiliki penjualan tertinggi dengan 
                                    <strong>${stats.peakMonthOrders.toLocaleString('id-ID')}</strong> pesanan 
                                    (rata-rata ${stats.avgMonthlyOrders.toLocaleString('id-ID')} pesanan/bulan)
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            // Loading state
            legendContainer.innerHTML = `
                <div class="text-center py-4">
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <p class="mt-2 text-muted">Memuat data bulanan...</p>
                </div>
            `;
        }
    }
}

// Fungsi untuk reset chart ke view tahunan
function resetYearlySalesChart() {
    window.drillState.yearlySales.currentMode = 'yearly';
    window.drillState.yearlySales.selectedYear = null;
    
    // Update UI
    document.getElementById('yearlySalesChartTitle').textContent = 'Tren Penjualan Product Tahunan';
    document.getElementById('yearlySalesChartSubtitle').textContent = 'Analisis Perkembangan Penjualan dari Tahun ke Tahun';
    document.getElementById('yearlySalesAlertText').textContent = 'Visualisasi Ini Menunjukkan Tren Penjualan Total (Jumlah Pesanan) per Tahun. Analisis perkembangan penjualan dari tahun ke tahun untuk melihat pertumbuhan bisnis.';
    document.getElementById('yearlySalesChartBackBtn').style.display = 'none';
    
    // Reload chart
    initYearlySalesChart();
}

// Styling CSS untuk yearly sales chart
const yearlySalesChartStyles = `
    /* Styling untuk chart container */
    .yearly-sales-chart-container {
        position: relative;
        transition: all 0.3s ease;
    }
    
    /* Hover effect untuk bar chart */
    .yearly-sales-chart-container .chart-bar {
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .yearly-sales-chart-container .chart-bar:hover {
        opacity: 0.8;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    /* Styling untuk back button */
    #yearlySalesChartBackBtn .btn {
        background: linear-gradient(135deg, #6c757d 0%, #495057 100%);
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 8px;
        font-weight: 600;
        transition: all 0.3s ease;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    
    #yearlySalesChartBackBtn .btn:hover {
        background: linear-gradient(135deg, #5a6268 0%, #343a40 100%);
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    
    /* Legend card styling */
    .yearly-sales-legend .card {
        border: none;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
        transition: all 0.3s ease;
    }
    
    .yearly-sales-legend .card:hover {
        transform: translateY(-3px);
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.12);
    }
    
    .yearly-sales-legend .icon-big {
        width: 60px;
        height: 60px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .yearly-sales-legend .icon-big i {
        font-size: 1.5rem;
        color: white;
    }
    
    /* Animation untuk drill-down transition */
    .drill-down-transition {
        animation: drillDown 0.5s ease-out forwards;
    }
    
    @keyframes drillDown {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    /* Tooltip styling */
    .chartjs-tooltip {
        background: linear-gradient(135deg, #1a2036 0%, #2d3748 100%) !important;
        border: 2px solid #36A2EB !important;
        border-radius: 10px !important;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3) !important;
        padding: 15px !important;
        opacity: 0.95 !important;
    }
    
    /* Monthly chart specific styling */
    .monthly-view .chart-bar {
        background: linear-gradient(90deg, 
            rgba(255, 107, 53, 0.1) 0%, 
            rgba(255, 107, 53, 0.3) 30%, 
            rgba(255, 107, 53, 0.6) 70%, 
            rgba(255, 107, 53, 0.8) 100%) !important;
    }
    
    /* Responsive styles */
    @media (max-width: 768px) {
        .yearly-sales-legend .col-md-3,
        .yearly-sales-legend .col-md-4 {
            margin-bottom: 15px;
        }
        
        #yearlySalesChartBackBtn {
            margin-top: 10px;
        }
        
        #yearlySalesChartBackBtn .btn {
            width: 100%;
        }
    }
    
    /* Loading animation */
    .yearly-sales-loading {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10;
        border-radius: 10px;
    }
    
    .loading-spinner {
        width: 50px;
        height: 50px;
        border: 3px solid #f3f3f3;
        border-top: 3px solid #36A2EB;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;

// Tambahkan styles ke document
if (!document.querySelector('#yearly-sales-chart-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'yearly-sales-chart-styles';
    styleEl.textContent = yearlySalesChartStyles;
    document.head.appendChild(styleEl);
}

// Initialize legend on load
document.addEventListener('DOMContentLoaded', function() {
    // Initial legend update
    setTimeout(() => {
        updateYearlySalesLegend('yearly', { data: window.yearlySalesData.yearly });
    }, 500);
});