// salesChart/salesRevenueProvince.js - Revenue by Province/City with Drill-down (No Loading Animation)

document.addEventListener('DOMContentLoaded', function() {
    console.log('Revenue by Province Chart with Drill-down loaded');
    
    // Check if data exists
    if (!window.revenueProvinceData) {
        console.error('Revenue province data is not available');
        return;
    }
    
    console.log('Revenue Province Data:', window.revenueProvinceData);
    
    // Initialize chart
    initRevenueProvinceChart();
});

let revenueProvinceChartInstance = null;

function initRevenueProvinceChart() {
    const ctx = document.getElementById('revenueCityChart');
    
    if (!ctx) {
        console.error('Canvas element not found!');
        return;
    }
    
    // Destroy existing chart if exists
    if (revenueProvinceChartInstance) {
        revenueProvinceChartInstance.destroy();
        revenueProvinceChartInstance = null;
    }
    
    const isDrillDown = window.drillState.revenueProvince.currentMode === 'city';
    
    if (isDrillDown) {
        // Load city data via AJAX
        getCitiesByProvinceData(
            window.drillState.revenueProvince.selectedProvinceId,
            window.drillState.revenueProvince.selectedProvinceName,
            function(cityData) {
                if (cityData.success) {
                    createRevenueChart(ctx, {
                        type: 'city',
                        data: cityData.data,
                        provinceName: window.drillState.revenueProvince.selectedProvinceName
                    });
                } else {
                    console.error('Failed to load city data:', cityData.error);
                    createRevenueChart(ctx, {
                        type: 'province',
                        data: window.revenueProvinceData.province
                    });
                }
            }
        );
    } else {
        // Show province data
        createRevenueChart(ctx, {
            type: 'province',
            data: window.revenueProvinceData.province
        });
    }
}

function createRevenueChart(ctx, config) {
    const isCityView = config.type === 'city';
    const data = config.data;
    
    const ctx2d = ctx.getContext('2d');
    
    // Get data based on view type
    const labels = data.labels || [];
    const totals = data.totals || [];
    const percentages = data.percentages || [];
    const orders = data.data || [];
    
    console.log('Creating chart with data:', { 
        type: config.type, 
        labels: labels.length,
        totals: totals.length
    });
    
    // Create gradient for bars based on view type
    let gradient;
    if (ctx2d.createLinearGradient) {
        gradient = ctx2d.createLinearGradient(0, 0, 0, 400);
        if (isCityView) {
            gradient.addColorStop(0, 'rgba(255, 159, 67, 0.9)');  // Orange
            gradient.addColorStop(0.5, 'rgba(255, 193, 7, 0.7)'); // Yellow
            gradient.addColorStop(1, 'rgba(255, 159, 67, 0.3)');   // Orange muda
        } else {
            gradient.addColorStop(0, 'rgba(86, 207, 225, 0.9)');  // Cyan
            gradient.addColorStop(0.5, 'rgba(104, 97, 207, 0.7)'); // Ungu
            gradient.addColorStop(1, 'rgba(86, 207, 225, 0.3)');   // Cyan muda
        }
    } else {
        gradient = isCityView ? 'rgba(255, 159, 67, 0.8)' : 'rgba(86, 207, 225, 0.8)';
    }
    
    revenueProvinceChartInstance = new Chart(ctx2d, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: isCityView ? 'Pendapatan per Kota ($)' : 'Total Pendapatan per Provinsi ($)',
                data: totals,
                backgroundColor: gradient,
                borderColor: isCityView ? '#FF9F43' : '#56CFE1',
                borderWidth: 2,
                borderRadius: 10,
                borderSkipped: false,
                hoverBackgroundColor: isCityView ? 'rgba(255, 193, 7, 0.9)' : 'rgba(104, 97, 207, 0.9)',
                hoverBorderColor: '#ffffff',
                hoverBorderWidth: 3
            }]
        },
        options: getRevenueChartOptions(isCityView, config.provinceName)
    });
    
    // Add click event for drill-down (only for province view)
    if (!isCityView && window.revenueProvinceData.province.provinceDetails) {
        ctx.onclick = function(evt) {
            const points = revenueProvinceChartInstance.getElementsAtEvent(evt);
            if (points.length > 0) {
                const index = points[0]._index;
                const province = window.revenueProvinceData.province.provinceDetails[index];
                drillToProvince(province.id, province.name);
            }
        };
        
        // Add cursor pointer style
        ctx.style.cursor = 'pointer';
    } else {
        // Remove click event for city view
        ctx.onclick = null;
        ctx.style.cursor = 'default';
    }
    
    // Tambahkan informasi statistik dan legend
    addRevenueChartStats(isCityView, data);
}

function getRevenueChartOptions(isCityView, provinceName) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        onClick: isCityView ? null : undefined,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.85)',
                titleColor: '#ffffff',
                bodyColor: '#ffffff',
                titleFont: {
                    size: 14,
                    family: "'Public Sans', sans-serif",
                    weight: '600'
                },
                bodyFont: {
                    size: 13,
                    family: "'Public Sans', sans-serif"
                },
                padding: 15,
                cornerRadius: 10,
                displayColors: false,
                callbacks: {
                    title: function(tooltipItems) {
                        return tooltipItems[0].label;
                    },
                    label: function(context) {
                        const value = context.raw;
                        const index = context.dataIndex;
                        const data = context.chart.data;
                        
                        const formattedValue = new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: 'USD',
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0
                        }).format(value);
                        
                        const locationName = data.labels[index];
                        const orderCount = data.datasets[0].data ? data.datasets[0].data[index] : 0;
                        
                        return [
                            `${isCityView ? 'Kota' : 'Provinsi'}: ${locationName}`,
                            `Pendapatan: ${formattedValue}`,
                            `Jumlah Pesanan: ${orderCount ? orderCount.toLocaleString('id-ID') : 0}`
                        ];
                    }
                }
            }
        },
        scales: {
            x: {
                ticks: {
                    color: '#555',
                    font: {
                        size: isCityView ? 10 : 11,
                        family: "'Public Sans', sans-serif",
                        weight: '500'
                    },
                    maxRotation: 45,
                    minRotation: 45,
                    padding: 10,
                    callback: function(value) {
                        // Shorten long labels
                        const label = this.getLabelForValue(value);
                        if (label.length > 15) {
                            return label.substring(0, 12) + '...';
                        }
                        return label;
                    }
                },
                grid: {
                    display: false,
                    drawBorder: false
                }
            },
            y: {
                beginAtZero: true,
                ticks: {
                    color: '#555',
                    font: {
                        size: 11,
                        family: "'Public Sans', sans-serif"
                    },
                    callback: function(value) {
                        if (value >= 1000000) {
                            return '$' + (value / 1000000).toFixed(1) + 'M';
                        } else if (value >= 1000) {
                            return '$' + (value / 1000).toFixed(1) + 'K';
                        }
                        return '$' + value;
                    },
                    padding: 10
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                    drawBorder: false
                },
                title: {
                    display: true,
                    text: 'Total Pendapatan (USD)',
                    font: {
                        size: 13,
                        weight: '600'
                    },
                    color: '#495057',
                    padding: {
                        top: 0,
                        bottom: 15
                    }
                }
            }
        },
        interaction: {
            intersect: false,
            mode: 'index'
        },
        animation: {
            duration: 1000,
            easing: 'easeOutQuart'
        },
        elements: {
            bar: {
                borderWidth: 0
            }
        }
    };
}

function addRevenueChartStats(isCityView, data) {
    const legendContainer = document.getElementById('revenueChartLegend');
    if (!legendContainer) return;
    
    const stats = data.stats || {};
    const details = data[isCityView ? 'cityDetails' : 'provinceDetails'] || [];
    
    let html = '';
    
    if (isCityView) {
        // Stats untuk view kota
        html = `
            <div class="col-md-12">
                <div class="card border-0 shadow-sm">
                    <div class="card-body p-4">
                        <div class="row">
                            <div class="col-md-6">
                                <h5 class="card-title mb-4">
                                    <i class="fas fa-chart-bar me-2 text-primary"></i>
                                    Statistik Pendapatan Kota di ${stats.provinceName || 'Provinsi'}
                                </h5>
                                <div class="row">
                                    <div class="col-6 mb-3">
                                        <div class="stat-card bg-light p-3 rounded">
                                            <div class="stat-value text-primary fw-bold fs-4">
                                                ${stats.totalCities ? stats.totalCities.toLocaleString('id-ID') : '0'}
                                            </div>
                                            <div class="stat-label text-muted small">Total Kota</div>
                                        </div>
                                    </div>
                                    <div class="col-6 mb-3">
                                        <div class="stat-card bg-light p-3 rounded">
                                            <div class="stat-value text-success fw-bold fs-4">
                                                $${stats.totalCityRevenue ? stats.totalCityRevenue.toLocaleString('id-ID', {minimumFractionDigits: 0}) : '0'}
                                            </div>
                                            <div class="stat-label text-muted small">Total Pendapatan</div>
                                        </div>
                                    </div>
                                    <div class="col-6 mb-3">
                                        <div class="stat-card bg-light p-3 rounded">
                                            <div class="stat-value text-info fw-bold fs-4">
                                                $${stats.avgCityRevenue ? stats.avgCityRevenue.toLocaleString('id-ID', {minimumFractionDigits: 0}) : '0'}
                                            </div>
                                            <div class="stat-label text-muted small">Rata-rata per Kota</div>
                                        </div>
                                    </div>
                                    <div class="col-6 mb-3">
                                        <div class="stat-card bg-light p-3 rounded">
                                            <div class="stat-value text-warning fw-bold fs-4">
                                                ${stats.topCityPercentage ? stats.topCityPercentage.toFixed(1) : '0'}%
                                            </div>
                                            <div class="stat-label text-muted small">Kontribusi Tertinggi</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <h5 class="card-title mb-4">
                                    <i class="fas fa-trophy me-2 text-warning"></i>
                                    Top 5 Kota
                                </h5>
                                <div class="top-list">
                                    ${details.slice(0, 5).map((city, index) => `
                                        <div class="top-item d-flex align-items-center mb-3 p-2 bg-light rounded">
                                            <div class="rank-badge bg-${getRankColor(index)} text-white rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 30px; height: 30px;">
                                                <span class="fw-bold">${index + 1}</span>
                                            </div>
                                            <div class="flex-grow-1">
                                                <div class="fw-bold">${city.name}</div>
                                                <div class="small text-muted">
                                                    $${city.revenue.toLocaleString('id-ID', {minimumFractionDigits: 0})} 
                                                    • ${city.orders.toLocaleString('id-ID')} pesanan
                                                </div>
                                            </div>
                                            <div class="text-end">
                                                <span class="badge bg-primary">${city.percentage.toFixed(1)}%</span>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else {
        // Stats untuk view provinsi
        html = `
            <div class="col-md-12">
                <div class="card border-0 shadow-sm">
                    <div class="card-body p-4">
                        <div class="row">
                            <div class="col-md-6">
                                <h5 class="card-title mb-4">
                                    <i class="fas fa-chart-bar me-2 text-primary"></i>
                                    Statistik Pendapatan Provinsi
                                </h5>
                                <div class="row">
                                    <div class="col-6 mb-3">
                                        <div class="stat-card bg-light p-3 rounded">
                                            <div class="stat-value text-primary fw-bold fs-4">
                                                ${stats.totalProvinces ? stats.totalProvinces.toLocaleString('id-ID') : '0'}
                                            </div>
                                            <div class="stat-label text-muted small">Total Provinsi</div>
                                        </div>
                                    </div>
                                    <div class="col-6 mb-3">
                                        <div class="stat-card bg-light p-3 rounded">
                                            <div class="stat-value text-success fw-bold fs-4">
                                                $${stats.totalRevenue ? stats.totalRevenue.toLocaleString('id-ID', {minimumFractionDigits: 0}) : '0'}
                                            </div>
                                            <div class="stat-label text-muted small">Total Pendapatan</div>
                                        </div>
                                    </div>
                                    <div class="col-6 mb-3">
                                        <div class="stat-card bg-light p-3 rounded">
                                            <div class="stat-value text-info fw-bold fs-4">
                                                $${stats.averageRevenue ? stats.averageRevenue.toLocaleString('id-ID', {minimumFractionDigits: 0}) : '0'}
                                            </div>
                                            <div class="stat-label text-muted small">Rata-rata per Provinsi</div>
                                        </div>
                                    </div>
                                    <div class="col-6 mb-3">
                                        <div class="stat-card bg-light p-3 rounded">
                                            <div class="stat-value text-warning fw-bold fs-4">
                                                ${stats.topProvincePercentage ? stats.topProvincePercentage.toFixed(1) : '0'}%
                                            </div>
                                            <div class="stat-label text-muted small">Kontribusi Tertinggi</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <h5 class="card-title mb-4">
                                    <i class="fas fa-trophy me-2 text-warning"></i>
                                    Top 5 Provinsi
                                </h5>
                                <div class="top-list">
                                    ${details.slice(0, 5).map((province, index) => `
                                        <div class="top-item d-flex align-items-center mb-3 p-2 bg-light rounded clickable-province" 
                                             data-province-id="${province.id}" 
                                             data-province-name="${province.name}"
                                             onclick="drillToProvince(${province.id}, '${province.name.replace(/'/g, "\\'")}')">
                                            <div class="rank-badge bg-${getRankColor(index)} text-black rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 34px; height: 39px;">
                                                <span class="fw-bold">${index + 1}</span>
                                            </div>
                                            <div class="flex-grow-1">
                                                <div class="fw-bold">${province.name}</div>
                                                <div class="small text-muted">
                                                    $${province.revenue.toLocaleString('id-ID', {minimumFractionDigits: 0})} 
                                                    • ${province.orders.toLocaleString('id-ID')} pesanan
                                                </div>
                                            </div>
                                            <div class="text-end">
                                                <span class="badge bg-primary me-2">${province.percentage.toFixed(1)}%</span>
                                                <i class="fas fa-chevron-right text-muted"></i>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    legendContainer.innerHTML = html;
}

function getRankColor(index) {
    const colors = [
        '#dc3545', // danger - merah
        '#ffc107', // warning - kuning
        '#0dcaf0', // info - biru muda
        '#198754', // success - hijau
        '#0d6efd'  // primary - biru
    ];
    return colors[index] || '#6c757d'; // secondary - abu-abu
}


// Fungsi untuk drill ke provinsi
function drillToProvince(provinceId, provinceName) {
    // Update drill state
    window.drillState.revenueProvince.currentMode = 'city';
    window.drillState.revenueProvince.selectedProvinceId = provinceId;
    window.drillState.revenueProvince.selectedProvinceName = provinceName;
    
    // Update UI
    document.getElementById('revenueChartTitle').innerHTML = 
        `<i class="fas fa-city me-2"></i>Total Pendapatan Penjualan Kota di ${provinceName}`;
    document.getElementById('revenueChartSubtitle').textContent = 
        `Analisis Distribusi Pendapatan Penjualan Berdasarkan Kota di Provinsi ${provinceName}`;
    document.getElementById('revenueAlertTitle').textContent = 
        `Analisis Pendapatan Kota di ${provinceName}`;
    document.getElementById('revenueAlertText').textContent = 
        `Visualisasi ini menunjukkan distribusi pendapatan berdasarkan kota di provinsi ${provinceName}. 
        Identifikasi kota dengan kontribusi tertinggi untuk strategi pemasaran yang lebih terfokus.`;
    document.getElementById('revenueChartBackBtn').style.display = 'block';
    
    // Tampilkan info drill di alert
    const drillInfoText = document.getElementById('drillInfoText');
    if (drillInfoText) {
        drillInfoText.style.display = 'inline';
        drillInfoText.innerHTML = ` <br><strong>Sedang melihat:</strong> Kota di ${provinceName}. Klik "Kembali ke Provinsi" untuk kembali.`;
    }
    
    // Reload chart with city data
    initRevenueProvinceChart();
}

// Fungsi untuk reset chart ke view provinsi
function resetRevenueChart() {
    window.drillState.revenueProvince.currentMode = 'province';
    window.drillState.revenueProvince.selectedProvinceId = null;
    window.drillState.revenueProvince.selectedProvinceName = null;
    
    // Update UI
    document.getElementById('revenueChartTitle').innerHTML = 
        `<i class="fas fa-city me-2"></i>Total Pendapatan Penjualan Tertinggi Dari Setiap Provinsi`;
    document.getElementById('revenueChartSubtitle').textContent = 
        'Analisis Distribusi Pendapatan Penjualan Berdasarkan Lokasi Provinsi';
    document.getElementById('revenueAlertTitle').textContent = 
        'Analisis Pendapatan Geografis';
    document.getElementById('revenueAlertText').textContent = 
        'Visualisasi Ini Menunjukkan Distribusi Pendapatan Berdasarkan Provinsi Tujuan Penjualan. Identifikasi Pasar Dengan Kontribusi Tertinggi Untuk Strategi Pemasaran Yang Lebih Efektif.';
    document.getElementById('revenueChartBackBtn').style.display = 'none';
    
    // Sembunyikan info drill
    const drillInfoText = document.getElementById('drillInfoText');
    if (drillInfoText) {
        drillInfoText.style.display = 'none';
    }
    
    // Reload chart
    initRevenueProvinceChart();
}

// Styling CSS untuk chart dengan drill-down (tanpa loading animation)
const revenueChartStyles = `
    /* Styling untuk chart container */
    .chart-container {
        position: relative;
        overflow: hidden;
        transition: all 0.3s ease;
        background: #ffffff;
        border-radius: 8px;
        padding: 15px;
        border: 1px solid #e9ecef;
    }
    
    .chart-container:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    }
    
    /* Styling untuk bars di chart */
    .drill-down-bar {
        cursor: pointer !important;
        transition: all 0.3s ease !important;
    }
    
    .drill-down-bar:hover {
        transform: translateY(-3px) !important;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15) !important;
        filter: brightness(1.05) !important;
    }
    
    /* Styling untuk provinsi yang bisa di-klik */
    .clickable-province {
        cursor: pointer;
        transition: all 0.3s ease;
        border: 1px solid transparent;
        position: relative;
        overflow: hidden;
    }
    
    .clickable-province:before {
        content: '';
        position: absolute;
        left: -100%;
        top: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(104, 97, 207, 0.1), transparent);
        transition: left 0.5s ease;
    }
    
    .clickable-province:hover:before {
        left: 100%;
    }
    
    .clickable-province:hover {
        transform: translateX(5px);
        background: linear-gradient(135deg, rgba(104, 97, 207, 0.08), rgba(86, 207, 225, 0.08)) !important;
        border-color: #6861cf;
        box-shadow: 0 4px 12px rgba(104, 97, 207, 0.1);
    }
    
    /* Styling untuk stat cards */
    .stat-card {
        transition: all 0.3s ease;
        border: 1px solid #e9ecef;
        background: #ffffff !important;
        position: relative;
        overflow: hidden;
    }
    
    .stat-card:before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 4px;
        height: 100%;
        background: linear-gradient(to bottom, #6861cf, #56CFE1);
    }
    
    .stat-card:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
        border-color: #dee2e6;
    }
    
    .stat-value {
        font-size: 1.75rem;
        line-height: 1.2;
        font-weight: 700;
        letter-spacing: -0.5px;
    }
    
    .stat-label {
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: #6c757d !important;
        font-weight: 600;
    }
    
    /* Styling untuk top list items */
    .top-item {
        transition: all 0.3s ease;
        border-left: 3px solid transparent;
        background: #ffffff !important;
        position: relative;
    }
    
    .top-item:not(.clickable-province):before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        width: 3px;
        height: 100%;
        background: linear-gradient(to bottom, #ff6b6b, #ffa726);
    }
    
    .top-item:hover {
        border-left-color: #6861cf;
        padding-left: 20px !important;
    }
    
    /* Rank badge colors */
    .rank-badge.bg-danger { 
        background: linear-gradient(135deg, #ff6b6b, #ff5252) !important; 
        box-shadow: 0 3px 8px rgba(255, 107, 107, 0.3);
    }
    .rank-badge.bg-warning { 
        background: linear-gradient(135deg, #ffc107, #ffb300) !important; 
        box-shadow: 0 3px 8px rgba(255, 193, 7, 0.3);
    }
    .rank-badge.bg-info { 
        background: linear-gradient(135deg, #17a2b8, #138496) !important; 
        box-shadow: 0 3px 8px rgba(23, 162, 184, 0.3);
    }
    .rank-badge.bg-success { 
        background: linear-gradient(135deg, #28a745, #218838) !important; 
        box-shadow: 0 3px 8px rgba(40, 167, 69, 0.3);
    }
    .rank-badge.bg-primary { 
        background: linear-gradient(135deg, #6861cf, #56CFE1) !important; 
        box-shadow: 0 3px 8px rgba(104, 97, 207, 0.3);
    }
    
    /* Styling untuk back button */
    #revenueChartBackBtn .btn {
        background: linear-gradient(135deg, #6c757d, #495057);
        border: none;
        padding: 8px 16px;
        font-weight: 600;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
    }
    
    #revenueChartBackBtn .btn:before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        transition: left 0.5s ease;
    }
    
    #revenueChartBackBtn .btn:hover:before {
        left: 100%;
    }
    
    #revenueChartBackBtn .btn:hover {
        background: linear-gradient(135deg, #5a6268, #343a40);
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
    }
    
    /* Styling untuk badges dalam top list */
    .top-item .badge {
        font-size: 0.75rem;
        padding: 4px 8px;
        font-weight: 600;
        min-width: 50px;
        text-align: center;
    }
    
    /* Animation for chart bars (tetap ada tapi tanpa loading) */
    @keyframes barGrow {
        from { transform: scaleY(0); }
        to { transform: scaleY(1); }
    }
    
    .chartjs-render-monitor .chart-bar {
        animation: barGrow 0.6s ease-out forwards;
        transform-origin: bottom;
    }
    
    /* Tooltip styling */
    .chartjs-tooltip {
        background: linear-gradient(135deg, #1a2036, #2d3748) !important;
        border: 2px solid #6861cf !important;
        border-radius: 12px !important;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3) !important;
        padding: 15px !important;
        opacity: 0.95 !important;
        backdrop-filter: blur(5px);
    }
    
    .chartjs-tooltip-key {
        display: inline-block;
        width: 12px;
        height: 12px;
        background: #6861cf;
        border-radius: 3px;
        margin-right: 8px;
    }
    
    /* Legend container styling */
    #revenueChartLegend .card {
        border: 1px solid #e9ecef;
        border-radius: 12px;
        overflow: hidden;
        background: linear-gradient(135deg, #ffffff, #f8f9fa);
    }
    
    #revenueChartLegend .card-title {
        color: #343a40;
        font-weight: 700;
        display: flex;
        align-items: center;
    }
    
    #revenueChartLegend .card-title i {
        font-size: 1.2rem;
        margin-right: 10px;
    }
    
    /* Responsive design */
    @media (max-width: 768px) {
        .stat-value {
            font-size: 1.5rem;
        }
        
        .top-item {
            flex-wrap: wrap;
            padding: 15px !important;
        }
        
        .top-item .rank-badge {
            margin-bottom: 10px;
            width: 35px !important;
            height: 35px !important;
        }
        
        #revenueChartTitle {
            font-size: 1.25rem;
        }
        
        .chart-container {
            height: 350px !important;
            padding: 10px;
        }
        
        .stat-card {
            padding: 20px 15px !important;
            margin-bottom: 15px;
        }
    }
    
    @media (max-width: 576px) {
        .stat-card {
            margin-bottom: 10px;
            padding: 15px !important;
        }
        
        .stat-value {
            font-size: 1.25rem;
        }
        
        #revenueChartBackBtn .btn {
            padding: 6px 12px;
            font-size: 0.875rem;
            width: 100%;
            margin-top: 10px;
        }
        
        .chart-container {
            height: 300px !important;
        }
        
        #revenueChartLegend .row > div {
            margin-bottom: 20px;
        }
    }
    
    /* Smooth transition untuk chart update */
    .chart-update-transition {
        transition: opacity 0.3s ease;
    }
    
    .chart-update-transition.fade-out {
        opacity: 0;
    }
    
    .chart-update-transition.fade-in {
        opacity: 1;
    }
`;

// Tambahkan styles ke document
if (!document.querySelector('#revenue-chart-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'revenue-chart-styles';
    styleEl.textContent = revenueChartStyles;
    document.head.appendChild(styleEl);
}

// Export fungsi
window.initRevenueProvinceChart = initRevenueProvinceChart;
window.resetRevenueChart = resetRevenueChart;
window.drillToProvince = drillToProvince;