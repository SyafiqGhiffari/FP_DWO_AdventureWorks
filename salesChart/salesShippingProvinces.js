// salesChart/salesShippingProvinces.js - Doughnut Chart with Drill-down & Enhanced Legend

let shippingProvincesChart = null;
let shippingChartData = null;

function initShippingProvincesChart() {
    const ctx = document.getElementById('shippingProvincesChart');

    if (!ctx) {
        console.error('Canvas element not found!');
        return;
    }

    // Destroy existing chart
    if (shippingProvincesChart) {
        shippingProvincesChart.destroy();
    }

    // Check drill state
    const isDrillDown = window.drillState.shippingProvince.currentMode === 'city';

    // Show loading state
    showShippingLoadingState(isDrillDown);

    if (isDrillDown) {
        // Load city data via AJAX
        getShippingCitiesByProvinceData(
            window.drillState.shippingProvince.selectedProvinceId,
            window.drillState.shippingProvince.selectedProvinceName,
            function (response) {
                if (response.success && response.data) {
                    createShippingChart(ctx, {
                        type: 'city',
                        data: response.data,
                        provinceName: window.drillState.shippingProvince.selectedProvinceName
                    });
                } else {
                    console.error('Failed to load city data:', response.message);
                    createShippingChart(ctx, {
                        type: 'province',
                        data: window.shippingProvincesData.province
                    });
                }
            }
        );
    } else {
        // Show province data
        createShippingChart(ctx, {
            type: 'province',
            data: window.shippingProvincesData.province
        });
    }
}

function createShippingChart(ctx, config) {
    const isCityView = config.type === 'city';
    const data = config.data;

    // Hide loading
    hideShippingLoadingState();

    if (!data || !data.labels || data.labels.length === 0) {
        ctx.parentElement.innerHTML = createNoDataMessage(isCityView, config.provinceName);
        updateShippingLegend(null, isCityView, config.provinceName);
        return;
    }

    // Update chart instructions
    updateShippingChartInstructions(isCityView, config.provinceName);

    // Generate colors with improved gradient
    const backgroundColors = generateShippingColors(data.labels.length, isCityView);
    const hoverColors = generateShippingHoverColors(backgroundColors);

    // Prepare dataset
    const dataset = {
        label: isCityView ? `Pesanan ke Kota (${config.provinceName})` : 'Jumlah Pesanan per Provinsi',
        data: data.data,
        backgroundColor: backgroundColors,
        borderColor: '#ffffff',
        borderWidth: 3,
        hoverBorderColor: '#ffffff',
        hoverBorderWidth: 4,
        hoverBackgroundColor: hoverColors,
        hoverOffset: 15 // Custom property for hover effect
    };

    // Calculate total for percentage
    const totalOrders = data.data.reduce((a, b) => a + b, 0);

    // Create chart
    shippingProvincesChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: data.labels,
            datasets: [dataset]
        },
        options: getShippingChartOptions(isCityView, data, config.provinceName, totalOrders)
    });

    // Store data for click events
    shippingChartData = {
        labels: data.labels,
        data: data.data,
        revenues: data.revenues || [],
        percentages: data.percentages || [],
        customers: data.customers || [],
        details: data.cityDetails || data.provinceDetails || [],
        isCityView: isCityView,
        provinceName: config.provinceName,
        totalOrders: totalOrders
    };

    // Add click event for drill-down (only for province view)
    if (!isCityView && window.shippingProvincesData.province.provinceDetails) {
        ctx.onclick = handleShippingChartClick;
    } else {
        ctx.onclick = null;
    }

    // Update legend and statistics with animation
    updateShippingLegend(shippingChartData, isCityView, config.provinceName);

    // Add hover animation
    addChartHoverEffects(ctx, shippingProvincesChart);
}

function handleShippingChartClick(evt) {
    const points = shippingProvincesChart.getElementsAtEvent(evt);
    if (points.length > 0) {
        const index = points[0]._index;
        const province = window.shippingProvincesData.province.provinceDetails[index];

        if (province && province.id) {
            // Add click animation
            animateChartClick(evt);

            // Drill down to city view
            setTimeout(() => {
                drillToShippingProvince(province.id, province.name);
            }, 300);
        }
    }
}

function generateShippingColors(count, isCityView) {
    const colors = [];

    // Enhanced color palettes with gradients
    const colorPalettes = {
        province: [
            'rgba(104, 97, 207, 0.9)',   // Ungu utama
            'rgba(86, 207, 225, 0.9)',   // Cyan
            'rgba(86, 207, 150, 0.9)',   // Hijau muda
            'rgba(255, 152, 0, 0.9)',    // Oranye
            'rgba(207, 86, 150, 0.9)',   // Merah muda
            'rgba(150, 86, 207, 0.9)',   // Ungu muda
            'rgba(86, 207, 207, 0.9)',   // Cyan tua
            'rgba(244, 67, 54, 0.9)',    // Merah
            'rgba(76, 175, 80, 0.9)',    // Hijau
            'rgba(33, 150, 243, 0.9)'    // Biru
        ],
        city: [
            'rgba(104, 97, 207, 0.9)',
            'rgba(86, 207, 225, 0.9)',
            'rgba(86, 207, 150, 0.9)',
            'rgba(255, 152, 0, 0.9)',
            'rgba(207, 86, 150, 0.9)',
            'rgba(150, 86, 207, 0.9)',
            'rgba(86, 207, 207, 0.9)',
            'rgba(244, 67, 54, 0.9)',
            'rgba(76, 175, 80, 0.9)',
            'rgba(33, 150, 243, 0.9)',
            'rgba(156, 39, 176, 0.9)',   // Ungu gelap
            'rgba(255, 193, 7, 0.9)',    // Kuning
            'rgba(0, 150, 136, 0.9)',    // Teal
            'rgba(121, 85, 72, 0.9)',    // Coklat
            'rgba(96, 125, 139, 0.9)'    // Biru abu
        ]
    };

    const palette = isCityView ? colorPalettes.city : colorPalettes.province;

    for (let i = 0; i < count; i++) {
        const colorIndex = i % palette.length;
        colors.push(palette[colorIndex]);
    }

    return colors;
}

function generateShippingHoverColors(baseColors) {
    return baseColors.map(color => {
        // Make gradient brighter on hover
        return color.replace('100%)', '120%)');
    });
}

function getShippingChartOptions(isCityView, data, provinceName, totalOrders) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        onClick: isCityView ? null : undefined,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                enabled: true,
                backgroundColor: 'rgba(26, 32, 54, 0.95)',
                titleFont: {
                    size: 13,
                    family: "'Public Sans', sans-serif",
                    weight: '600'
                },
                bodyFont: {
                    size: 12,
                    family: "'Public Sans', sans-serif"
                },
                padding: 15,
                cornerRadius: 10,
                borderColor: 'rgba(104, 97, 207, 0.5)',
                borderWidth: 2,
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
                displayColors: true,
                usePointStyle: true,
                callbacks: {
                    label: function (context) {
                        const label = context.label || '';
                        const value = context.raw || 0;
                        const percentage = totalOrders > 0 ? ((value / totalOrders) * 100).toFixed(1) : 0;

                        return [
                            `🏙️ ${label}`,
                            `📦 ${value.toLocaleString('id-ID')} pesanan`,
                            `📊 ${percentage}% dari total`,
                            `👥 ${data.customers?.[context.dataIndex] || 'N/A'} pelanggan`
                        ];
                    },
                    footer: function (tooltipItems) {
                        if (!isCityView && data.revenues && data.revenues[tooltipItems[0].dataIndex]) {
                            const revenue = data.revenues[tooltipItems[0].dataIndex];
                            return `💰 Revenue: $${revenue.toLocaleString('id-ID')}`;
                        }
                        return '';
                    }
                }
            }
        },
        animation: {
            animateRotate: true,
            animateScale: true,
            duration: 1200,
            easing: 'easeOutQuart'
        },
        cutout: isCityView ? '55%' : '60%',
        rotation: -0.5 * Math.PI,
        circumference: 2 * Math.PI,
        elements: {
            arc: {
                borderWidth: 3,
                hoverBorderWidth: 4,
                hoverOffset: 15
            }
        },
        onHover: function (event, chartElement) {
            if (chartElement[0]) {
                event.native.target.style.cursor = chartElement[0] ? 'pointer' : 'default';
            }
        }
    };
}

function updateShippingLegend(chartData, isCityView, provinceName) {
    const legendContainer = document.getElementById('shippingChartLegend');
    if (!legendContainer) return;

    if (!chartData) {
        // No data state
        legendContainer.innerHTML = createNoDataLegend(isCityView, provinceName);
        return;
    }

    const stats = chartData.details?.stats || window.shippingProvincesData?.province?.stats || {};

    if (isCityView) {
        // City View Legend - Enhanced
        const topCity = chartData.details && chartData.details.length > 0 ? chartData.details[0] : null;

        legendContainer.innerHTML = `
            <div class="row g-3">
                <!-- Main Statistics Card -->
                <div class="col-md-12 mb-3">
                    <div class="card border-0 shadow-sm" style="background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);">
                        <div class="card-body p-4">
                            <div class="row align-items-center">
                                <div class="col-md-4 text-center">
                                    <div class="position-relative mb-3">
                                        <div class="stat-icon-large" style="background: ${chartData.labels.length > 0 ? generateShippingColors(1, true)[0] : 'linear-gradient(135deg, #6861CF 0%, #8A84E3 100%)'};">
                                            <i class="fas fa-city fa-2x text-white"></i>
                                        </div>
                                        <div class="stat-badge">${chartData.labels.length}</div>
                                    </div>
                                    <h6 class="mb-0">Total Kota</h6>
                                </div>
                                <div class="col-md-8">
                                    <div class="row">
                                        <div class="col-6 mb-3">
                                            <div class="stat-card-small">
                                                <div class="stat-icon-sm bg-primary">
                                                    <i class="fas fa-shipping-fast"></i>
                                                </div>
                                                <div>
                                                    <div class="stat-value">${chartData.totalOrders?.toLocaleString('id-ID') || '0'}</div>
                                                    <div class="stat-label">Total Pesanan</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-6 mb-3">
                                            <div class="stat-card-small">
                                                <div class="stat-icon-sm bg-success">
                                                    <i class="fas fa-users"></i>
                                                </div>
                                                <div>
                                                    <div class="stat-value">${stats.totalCustomers?.toLocaleString('id-ID') || 'N/A'}</div>
                                                    <div class="stat-label">Total Pelanggan</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-6">
                                            <div class="stat-card-small">
                                                <div class="stat-icon-sm bg-info">
                                                    <i class="fas fa-trophy"></i>
                                                </div>
                                                <div>
                                                    <div class="stat-value">${topCity?.name || 'N/A'}</div>
                                                    <div class="stat-label">Kota Teratas</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-6">
                                            <div class="stat-card-small">
                                                <div class="stat-icon-sm bg-warning">
                                                    <i class="fas fa-percentage"></i>
                                                </div>
                                                <div>
                                                    <div class="stat-value">${topCity?.percentage ? topCity.percentage.toFixed(1) + '%' : 'N/A'}</div>
                                                    <div class="stat-label">Kontribusi</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Top 3 Cities -->
                <div class="col-md-12">
                    <div class="card border-0 shadow-sm">
                        <div class="card-header bg-transparent border-0 pb-2">
                            <h6 class="mb-0">
                                <i class="fas fa-medal me-2 text-warning"></i>
                                Top 3 Kota di ${provinceName}
                            </h6>
                        </div>
                        <div class="card-body p-3">
                            <div class="row g-3">
                                ${chartData.details?.slice(0, 3).map((city, index) => `
                                    <div class="col-md-4">
                                        <div class="city-rank-card rank-${index + 1}">
                                            <div class="rank-badge">
                                                <span>#${index + 1}</span>
                                            </div>
                                            <div class="city-info">
                                                <h6 class="city-name">${city.name || 'N/A'}</h6>
                                                <div class="city-stats">
                                                    <div class="stat-item">
                                                        <i class="fas fa-box"></i>
                                                        <span>${city.orders?.toLocaleString('id-ID') || '0'} pesanan</span>
                                                    </div>
                                                    <div class="stat-item">
                                                        <i class="fas fa-dollar-sign"></i>
                                                        <span>$${city.revenue?.toLocaleString('id-ID') || '0'}</span>
                                                    </div>
                                                    <div class="stat-item">
                                                        <i class="fas fa-chart-pie"></i>
                                                        <span>${city.percentage ? city.percentage.toFixed(1) + '%' : '0%'}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="progress mt-2">
                                                <div class="progress-bar" role="progressbar" 
                                                     style="width: ${(city.orders / chartData.totalOrders * 100).toFixed(1)}%; background: ${generateShippingColors(1, true)[0]};"></div>
                                            </div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
                
                
            </div>
        `;
    } else {
        // Province View Legend - Enhanced
        const topProvinces = stats.topProvinces || chartData.details?.slice(0, 5) || [];

        legendContainer.innerHTML = `
            <div class="row g-3">
                <!-- Main Statistics -->
                <div class="col-md-4">
                    <div class="card border-0 shadow-sm h-100" style="background: linear-gradient(135deg, #6861CF 0%, #8A84E3 100%); color: white;">
                        <div class="card-body p-4">
                            <div class="text-center mb-4">
                                <div class="stat-icon-large-white mb-3">
                                    <i class="fas fa-globe-americas fa-2x"></i>
                                </div>
                                <h4 class="mb-2">Ringkasan</h4>
                                <p class="mb-0 opacity-75">Statistik Pengiriman Provi</p>
                            </div>
                            <div class="row">
                                <div class="col-6 mb-3">
                                    <div class="text-center">
                                        <div class="stat-value-white">${stats.totalProvinces || chartData.labels?.length || '0'}</div>
                                        <div class="stat-label-white">Provinsi</div>
                                    </div>
                                </div>
                                <div class="col-6 mb-3">
                                    <div class="text-center">
                                        <div class="stat-value-white">${stats.totalOrders?.toLocaleString('id-ID') || '0'}</div>
                                        <div class="stat-label-white">Pesanan</div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="text-center">
                                        <div class="stat-value-white" style="font-size: 17px;">$${stats.totalRevenue?.toLocaleString('id-ID') || '0'}</div>
                                        <div class="stat-label-white">Revenue</div>
                                    </div>
                                </div>
                                <div class="col-6">
                                    <div class="text-center">
                                        <div class="stat-value-white">${stats.totalCustomers?.toLocaleString('id-ID') || '0'}</div>
                                        <div class="stat-label-white">Pelanggan</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Top Provinces List -->
                <div class="col-md-8">
                    <div class="card border-0 shadow-sm h-100">
                        <div class="card-header bg-transparent border-0 pb-2">
                            <h6 class="mb-0">
                                <i class="fas fa-list-ol me-2 text-primary"></i>
                                Top 3 Provinsi Tujuan Pengiriman
                            </h6>
                        </div>
                        <div class="card-body p-3">
                            <div class="province-ranking-list">
                                ${topProvinces.map((province, index) => `
                                    <div class="province-rank-item rank-${index + 1}" 
                                        onclick="drillToShippingProvince(${province.id}, '${province.name}')">
                                        <div class="rank-position">
                                            <span class="rank-number">#${index + 1}</span>
                                            <div class="rank-indicator" style="background: ${generateShippingColors(1, false)[0]}"></div>
                                        </div>
                                        <div class="province-info">
                                            <div class="province-name">${province.name}</div>
                                            <div class="province-details">
                                                <span class="badge bg-primary bg-opacity-10 text-primary">
                                                    <i class="fas fa-box me-1"></i>${province.orders?.toLocaleString('id-ID') || '0'} pesanan
                                                </span>
                                                <span class="badge bg-success bg-opacity-10 text-success">
                                                    <i class="fas fa-dollar-sign me-1"></i>$${province.revenue?.toLocaleString('id-ID') || '0'}
                                                </span>
                                                <span class="badge bg-info bg-opacity-10 text-info">
                                                    <i class="fas fa-users me-1"></i>${province.customers?.toLocaleString('id-ID') || '0'} pelanggan
                                                </span>
                                            </div>
                                        </div>
                                        <div class="province-percentage">
                                            <div class="percentage-value">${province.percentage ? province.percentage.toFixed(1) + '%' : '0%'}</div>
                                            <div class="percentage-bar">
                                                <div class="percentage-fill" style="width: ${province.percentage || 0}%; background: ${generateShippingColors(1, false)[0]}"></div>
                                            </div>
                                        </div>
                                        <div class="province-action">
                                            <i class="fas fa-chevron-right text-muted"></i>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <div class="card-footer bg-transparent border-0 pt-0">
                            <div class="d-flex justify-content-between align-items-center">
                                <small class="text-muted">
                                    <i class="fas fa-info-circle me-1"></i>
                                    Klik provinsi untuk melihat detail kota
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Distribution Summary -->
                <div class="col-md-12 mt-3">
                    <div class="card border-0 shadow-sm">
                        <div class="card-body p-3">
                            <div class="row g-3">
                                <div class="col-md-3">
                                    <div class="distribution-summary">
                                        <div class="summary-icon bg-primary">
                                            <i class="fas fa-crown"></i>
                                        </div>
                                        <div class="summary-content">
                                            <div class="summary-value">${topProvinces[0]?.name || 'N/A'}</div>
                                            <div class="summary-label">Provinsi Teratas</div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="distribution-summary">
                                        <div class="summary-icon bg-success">
                                            <i class="fas fa-chart-bar"></i>
                                        </div>
                                        <div class="summary-content">
                                            <div class="summary-value">${stats.averageOrders?.toLocaleString('id-ID') || '0'}</div>
                                            <div class="summary-label">Rata-rata Pesanan</div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="distribution-summary">
                                        <div class="summary-icon bg-info">
                                            <i class="fas fa-percentage"></i>
                                        </div>
                                        <div class="summary-content">
                                            <div class="summary-value">${topProvinces[0]?.percentage ? topProvinces[0].percentage.toFixed(1) + '%' : '0%'}</div>
                                            <div class="summary-label">Kontribusi Teratas</div>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="distribution-summary">
                                        <div class="summary-icon bg-warning">
                                            <i class="fas fa-map-marked-alt"></i>
                                        </div>
                                        <div class="summary-content">
                                            <div class="summary-value">${chartData.labels?.length || '0'}</div>
                                            <div class="summary-label">Total Provinsi</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Add event listeners after DOM is updated
    setTimeout(() => {
        addLegendEventListeners();
    }, 100);
}

function showShippingLoadingState(isCityView) {
    const legendContainer = document.getElementById('shippingChartLegend');
    const canvasContainer = document.getElementById('shippingProvincesChart')?.parentElement;

    if (legendContainer) {
        legendContainer.innerHTML = `
            <div class="loading-legend">
                <div class="text-center py-5">
                    <div class="spinner-border text-primary mb-3" role="status" style="width: 3rem; height: 3rem;">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <h5 class="text-primary mb-2">Memuat Data ${isCityView ? 'Kota' : 'Provinsi'}...</h5>
                    <p class="text-muted">Silakan tunggu sebentar</p>
                </div>
            </div>
        `;
    }

    if (canvasContainer) {
        const canvas = canvasContainer.querySelector('canvas');
        if (canvas) {
            canvas.style.opacity = '0.3';
            canvasContainer.insertAdjacentHTML('beforeend', `
                <div class="chart-loading-overlay">
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                </div>
            `);
        }
    }
}

function hideShippingLoadingState() {
    const canvasContainer = document.getElementById('shippingProvincesChart')?.parentElement;
    if (canvasContainer) {
        const canvas = canvasContainer.querySelector('canvas');
        const overlay = canvasContainer.querySelector('.chart-loading-overlay');

        if (canvas) canvas.style.opacity = '1';
        if (overlay) overlay.remove();
    }
}

function updateShippingChartInstructions(isCityView, provinceName) {
    const instructionsEl = document.getElementById('shippingChartInstructions');
    if (instructionsEl) {
        if (isCityView) {
            
        } else {
        }
    }
}

function createNoDataMessage(isCityView, provinceName) {
    return `
        <div class="no-data-container">
            <div class="no-data-icon">
                <i class="fas fa-chart-pie fa-4x"></i>
            </div>
            <div class="no-data-content">
                <h4>Data Tidak Tersedia</h4>
                <p class="mb-3">${isCityView ? `Tidak ada data kota untuk provinsi ${provinceName}` : 'Tidak ada data provinsi yang tersedia'}</p>
                ${!isCityView ? `
                    <button class="btn btn-outline-primary" onclick="refreshShippingData()">
                        <i class="fas fa-sync-alt me-1"></i> Refresh Data
                    </button>
                ` : ''}
            </div>
        </div>
    `;
}

function createNoDataLegend(isCityView, provinceName) {
    return `
        <div class="row">
            <div class="col-12">
                <div class="card border-0 shadow-sm">
                    <div class="card-body text-center p-5">
                        <div class="mb-4">
                            <i class="fas fa-database fa-3x text-muted"></i>
                        </div>
                        <h5 class="text-muted mb-3">Data Tidak Tersedia</h5>
                        <p class="text-muted mb-4">
                            ${isCityView ?
            `Tidak ada data kota yang tersedia untuk provinsi ${provinceName}.` :
            'Tidak ada data provinsi yang tersedia untuk ditampilkan.'
        }
                        </p>
                        ${!isCityView ? `
                            <button class="btn btn-primary" onclick="refreshShippingData()">
                                <i class="fas fa-redo me-1"></i> Muat Ulang Data
                            </button>
                        ` : `
                            <button class="btn btn-outline-primary" onclick="resetShippingChart()">
                                <i class="fas fa-arrow-left me-1"></i> Kembali ke Provinsi
                            </button>
                        `}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function addChartHoverEffects(ctx, chart) {
    ctx.addEventListener('mousemove', function (event) {
        const points = chart.getElementsAtEvent(event);
        if (points.length > 0) {
            ctx.style.cursor = 'pointer';
        } else {
            ctx.style.cursor = 'default';
        }
    });
}

function animateChartClick(event) {
    const canvas = event.target;
    canvas.style.transition = 'transform 0.3s ease';
    canvas.style.transform = 'scale(0.95)';

    setTimeout(() => {
        canvas.style.transform = 'scale(1)';
    }, 300);
}

function showAllProvinces() {
    // Show modal or redirect to detailed view
    alert('Fitur "Lihat Semua Provinsi" akan ditampilkan di sini. Implementasi dapat berupa modal atau halaman terpisah.');
}

function refreshShippingData() {
    // Reload the chart data
    initShippingProvincesChart();
}

function addLegendEventListeners() {
    // Add hover effects to clickable items
    const clickableItems = document.querySelectorAll('[onclick*="drillToShippingProvince"]');
    clickableItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });

        item.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
}

// Enhanced CSS Styling
const shippingChartStyles = `
    /* Enhanced Shipping Chart Styles */
    .loading-legend {
        min-height: 300px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f8f9ff;
        border-radius: 12px;
    }
    
    .chart-loading-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.9);
        border-radius: 12px;
        z-index: 100;
    }
    
    .no-data-container {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        height: 100%;
        padding: 40px;
        text-align: center;
        color: #6c757d;
    }
    
    .no-data-icon {
        margin-bottom: 20px;
        color: #dee2e6;
    }
    
    .no-data-content h4 {
        margin-bottom: 10px;
        color: #495057;
    }
    
    /* Stat Cards */
    .stat-icon-large {
        width: 80px;
        height: 80px;
        border-radius: 20px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 15px;
        background: linear-gradient(135deg, #6861CF 0%, #8A84E3 100%);
        color: white;
        font-size: 32px;
    }
    
    .stat-icon-large-white {
        width: 80px;
        height: 80px;
        border-radius: 20px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 15px;
        background: rgba(255, 255, 255, 0.2);
        color: white;
        font-size: 32px;
        backdrop-filter: blur(10px);
    }
    
    .stat-badge {
        position: absolute;
        top: -10px;
        right: -10px;
        background: #ff6b6b;
        color: white;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: 14px;
        border: 3px solid white;
    }
    
    .stat-card-small {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        background: #f8f9ff;
        border-radius: 10px;
        transition: all 0.3s ease;
    }
    
    .stat-card-small:hover {
        transform: translateY(-3px);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        background: white;
    }
    
    .stat-icon-sm {
        width: 40px;
        height: 40px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 18px;
    }
    
    .stat-value {
        font-size: 18px;
        font-weight: 700;
        color: #333;
        line-height: 1;
    }
    
    .stat-label {
        font-size: 12px;
        color: #6c757d;
        margin-top: 2px;
    }
    
    .stat-value-white {
        font-size: 24px;
        font-weight: 700;
        color: white;
        line-height: 1;
    }
    
    .stat-label-white {
        font-size: 12px;
        color: rgba(255, 255, 255, 0.8);
        margin-top: 2px;
    }
    
    /* City Rank Cards */
    .city-rank-card {
        background: white;
        border-radius: 12px;
        padding: 20px;
        position: relative;
        border: 1px solid #e9ecef;
        transition: all 0.3s ease;
        height: 100%;
    }
    
    .city-rank-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        border-color: #6861cf;
    }
    
    .city-rank-card.rank-1 {
        border-top: 4px solid #FFD700;
    }
    
    .city-rank-card.rank-2 {
        border-top: 4px solid #C0C0C0;
    }
    
    .city-rank-card.rank-3 {
        border-top: 4px solid #CD7F32;
    }
    
    .rank-badge {
        position: absolute;
        top: -12px;
        left: -12px;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 16px;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
    }
    
    .rank-1 .rank-badge { background: linear-gradient(135deg, #FFD700 0%, #FFED4E 100%); }
    .rank-2 .rank-badge { background: linear-gradient(135deg, #C0C0C0 0%, #E0E0E0 100%); }
    .rank-3 .rank-badge { background: linear-gradient(135deg, #CD7F32 0%, #E39B5F 100%); }
    
    .city-info {
        margin-top: 10px;
    }
    
    .city-name {
        font-size: 16px;
        font-weight: 600;
        color: #333;
        margin-bottom: 10px;
    }
    
    .city-stats {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }
    
    .stat-item {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        color: #6c757d;
    }
    
    .stat-item i {
        width: 16px;
        text-align: center;
    }
    
    /* Progress Bar */
    .progress {
        height: 6px;
        border-radius: 3px;
        background: #e9ecef;
        overflow: hidden;
    }
    
    .progress-bar {
        border-radius: 3px;
        transition: width 1s ease;
    }
    
    /* Quick Stats */
    .quick-stat {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        background: #f8f9ff;
        border-radius: 10px;
        transition: all 0.3s ease;
    }
    
    .quick-stat:hover {
        background: white;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        transform: translateY(-2px);
    }
    
    .quick-stat-icon {
        width: 40px;
        height: 40px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 18px;
    }
    
    .quick-stat-content {
        flex: 1;
    }
    
    .quick-stat-value {
        font-size: 16px;
        font-weight: 700;
        color: #333;
        line-height: 1;
    }
    
    .quick-stat-label {
        font-size: 11px;
        color: #6c757d;
        margin-top: 2px;
    }
    
    /* Province Ranking List */
    .province-ranking-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    
    .province-rank-item {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 15px;
        background: white;
        border-radius: 10px;
        border: 1px solid #e9ecef;
        transition: all 0.3s ease;
        cursor: pointer;
        position: relative;
        overflow: hidden;
    }
    
    .province-rank-item:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
        border-color: #6861cf;
    }
    
    .province-rank-item::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 4px;
        background: transparent;
        transition: background 0.3s ease;
    }
    
    .province-rank-item:hover::before {
        background: linear-gradient(to bottom, #6861CF, #8A84E3);
    }
    
    .rank-position {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
    }
    
    .rank-number {
        font-size: 18px;
        font-weight: 700;
        color: #333;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f8f9ff;
        border-radius: 8px;
    }
    
    .rank-indicator {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        border: 2px solid white;
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    }
    
    .province-info {
        flex: 1;
    }
    
    .province-name {
        font-size: 15px;
        font-weight: 600;
        color: #333;
        margin-bottom: 5px;
    }
    
    .province-details {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
    }
    
    .province-percentage {
        min-width: 100px;
    }
    
    .percentage-value {
        font-size: 14px;
        font-weight: 600;
        color: #333;
        text-align: right;
        margin-bottom: 5px;
    }
    
    .percentage-bar {
        height: 6px;
        background: #e9ecef;
        border-radius: 3px;
        overflow: hidden;
    }
    
    .percentage-fill {
        height: 100%;
        border-radius: 3px;
        transition: width 1s ease;
    }
    
    .province-action {
        color: #6c757d;
        transition: transform 0.3s ease;
    }
    
    .province-rank-item:hover .province-action {
        transform: translateX(5px);
        color: #6861cf;
    }
    
    /* Distribution Summary */
    .distribution-summary {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 15px;
        background: white;
        border-radius: 12px;
        border: 1px solid #e9ecef;
        transition: all 0.3s ease;
    }
    
    .distribution-summary:hover {
        transform: translateY(-3px);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        border-color: #6861cf;
    }
    
    .summary-icon {
        width: 50px;
        height: 50px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 20px;
    }
    
    .summary-content {
        flex: 1;
    }
    
    .summary-value {
        font-size: 16px;
        font-weight: 700;
        color: #333;
        line-height: 1;
    }
    
    .summary-label {
        font-size: 12px;
        color: #6c757d;
        margin-top: 2px;
    }
    
    /* Chart Instruction Badge */
    .chart-instruction-badge {
        background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
        color: white;
        padding: 10px 20px;
        border-radius: 25px;
        font-size: 14px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
        animation: float 3s infinite ease-in-out;
    }
    
    @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
    }
    
    /* Responsive Design */
    @media (max-width: 768px) {
        .stat-card-small {
            flex-direction: column;
            text-align: center;
        }
        
        .province-rank-item {
            flex-direction: column;
            text-align: center;
            gap: 10px;
        }
        
        .province-percentage {
            width: 100%;
        }
        
        .province-action {
            display: none;
        }
        
        .distribution-summary {
            flex-direction: column;
            text-align: center;
        }
        
        .chart-instruction-badge {
            font-size: 12px;
            padding: 8px 16px;
        }
    }
`;

// Add styles to document
if (!document.querySelector('#shipping-chart-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'shipping-chart-styles';
    styleEl.textContent = shippingChartStyles;
    document.head.appendChild(styleEl);
}

// Initialize chart when document is ready
document.addEventListener('DOMContentLoaded', function () {
    console.log('Enhanced Shipping Provinces Chart with Drill-down JS loaded');

    // Wait for data to be available
    const checkDataInterval = setInterval(() => {
        if (window.shippingProvincesData && window.shippingProvincesData.province) {
            clearInterval(checkDataInterval);

            // Initialize chart
            setTimeout(() => {
                if (document.getElementById('shippingProvincesChart')) {
                    initShippingProvincesChart();
                }
            }, 100);
        }
    }, 100);
});

// Export main functions
window.initShippingProvincesChart = initShippingProvincesChart;