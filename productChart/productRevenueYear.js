// productRevenueYear.js - Drill-down untuk Pendapatan Produk Tahunan ke 10 Produk Tertinggi

document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initProductRevenueYearChart, 100);
});

// Variabel global untuk chart instance
let productRevenueYearChartInstance = null;

function initProductRevenueYearChart() {
    const ctx = document.getElementById("productRevenueYearChart");
    if (!ctx) return;

    // Hapus chart lama jika ada
    if (productRevenueYearChartInstance) {
        productRevenueYearChartInstance.destroy();
    }

    // Tentukan mode tampilan
    const isDrillDown = window.productDrillState.revenueYear.currentMode === 'products';
    const selectedYear = window.productDrillState.revenueYear.selectedYear;

    if (isDrillDown && selectedYear) {
        // Mode drill-down: Tampilkan 10 produk dengan pendapatan tertinggi
        getTopProductsByRevenueData(selectedYear, function(response) {
            if (response.success && response.data) {
                createProductRevenueYearChart(ctx, {
                    type: 'products',
                    data: response.data,
                    year: selectedYear
                });
            } else {
                console.error('Gagal memuat data produk dengan pendapatan tertinggi');
                resetProductRevenueYearChart();
            }
        });
    } else {
        // Mode normal: Tampilkan pendapatan tahunan
        createProductRevenueYearChart(ctx, {
            type: 'yearly',
            data: window.productRevenueYearData.yearly
        });
    }
}

function createProductRevenueYearChart(ctx, config) {
    const isProductsView = config.type === 'products';
    const data = config.data;

    // Siapkan data chart
    let chartData;
    
    if (isProductsView) {
        // Horizontal Bar Chart untuk produk
        chartData = {
            labels: data.labels,
            datasets: [{
                label: 'Pendapatan Produk ($)',
                data: data.data,
                backgroundColor: generateProductRevenueColors(data.data.length, isProductsView),
                borderColor: generateProductRevenueBorderColors(data.data.length, isProductsView),
                borderWidth: 2,
                borderRadius: 6,
                borderSkipped: false,
                hoverBackgroundColor: generateProductRevenueHoverColors(data.data.length, isProductsView),
                hoverBorderColor: '#ffffff',
                hoverBorderWidth: 2,
                barPercentage: 0.75,
                categoryPercentage: 0.85
            }]
        };
    } else {
        // Line Chart untuk tahunan
        chartData = {
            labels: data.labels,
            datasets: [{
                label: 'Pendapatan Tahunan ($)',
                data: data.data,
                borderColor: '#FF9F43',
                backgroundColor: 'rgba(255, 159, 67, 0.1)',
                pointBackgroundColor: '#FF9F43',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 3,
                pointRadius: 7,
                pointHoverRadius: 10,
                fill: true,
                borderWidth: 3,
                tension: 0.3,
                pointStyle: 'circle',
                pointHoverBorderWidth: 2
            }]
        };
    }

    // Buat chart
    productRevenueYearChartInstance = new Chart(ctx, {
        type: isProductsView ? 'horizontalBar' : 'line',
        data: chartData,
        options: getProductRevenueYearChartOptions(isProductsView, config.year)
    });

    // Tambahkan event click untuk drill-down (hanya di mode yearly)
    if (!isProductsView) {
        ctx.onclick = function(evt) {
            const points = productRevenueYearChartInstance.getElementsAtEvent(evt);
            if (points.length > 0) {
                const index = points[0]._index;
                const year = data.labels[index];
                drillToProductRevenueYear(year);
            }
        };
    }

    // Update legend
    updateProductRevenueYearLegend(data, isProductsView, config.year);
    
    // Tambahkan class untuk styling spesifik
    ctx.parentElement.classList.add(isProductsView ? 'pr-product-view' : 'pr-yearly-view');
}

function getProductRevenueYearChartOptions(isProductsView, year) {
    if (isProductsView) {
        return getProductRevenueProductsOptions(year);
    } else {
        return getProductRevenueYearlyOptions();
    }
}

function getProductRevenueYearlyOptions() {
    return {
        responsive: true,
        maintainAspectRatio: false,
        onClick: undefined, // Allow click for drill-down
        animation: {
            duration: 1200,
            easing: 'easeOutCubic'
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
            backgroundColor: '#2C3E50',
            titleFontColor: '#fff',
            titleFontSize: 13,
            titleFontStyle: '500',
            bodyFontColor: '#fff',
            bodyFontSize: 12,
            borderColor: '#FF9F43',
            borderWidth: 1,
            cornerRadius: 6,
            padding: 12,
            displayColors: false,
            xPadding: 12,
            yPadding: 10,
            caretSize: 6,
            callbacks: {
                label: function(tooltipItem, data) {
                    const value = tooltipItem.yLabel;
                    return `Pendapatan: ${formatProductCurrency(value)}`;
                },
                title: function(tooltipItems, data) {
                    const index = tooltipItems[0].index;
                    const label = data.labels[index];
                    return `Tahun: ${label}`;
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
                    zeroLineColor: 'rgba(255, 159, 67, 0.15)',
                    drawTicks: true,
                    tickMarkLength: 8
                },
                ticks: {
                    fontColor: "#495057",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 12,
                    padding: 10,
                    fontStyle: '500'
                },
                scaleLabel: {
                    display: true,
                    labelString: 'Tahun',
                    fontColor: '#2C3E50',
                    fontSize: 13,
                    fontStyle: '600',
                    padding: { top: 10, bottom: 5 }
                }
            }],
            yAxes: [{
                ticks: {
                    beginAtZero: true,
                    fontColor: "#495057",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 12,
                    padding: 10,
                    fontStyle: '500',
                    callback: function(value) {
                        return formatProductCurrencyCompact(value);
                    }
                },
                gridLines: {
                    drawBorder: true,
                    borderDash: [2, 2],
                    color: 'rgba(255, 159, 67, 0.08)',
                    zeroLineColor: 'rgba(255, 159, 67, 0.3)',
                    zeroLineWidth: 2,
                    drawTicks: true,
                    tickMarkLength: 6
                },
                scaleLabel: {
                    display: true,
                    labelString: 'Pendapatan ($)',
                    fontColor: '#2C3E50',
                    fontSize: 13,
                    fontStyle: '600',
                    padding: { top: 5, bottom: 10 }
                }
            }]
        },
        legend: {
            display: true,
            position: 'top',
            labels: {
                boxWidth: 12,
                padding: 12,
                fontColor: '#495057',
                fontFamily: "'Public Sans', sans-serif",
                fontSize: 12,
                fontStyle: '600',
                usePointStyle: true
            }
        },
        plugins: {
            datalabels: {
                display: false
            }
        }
    };
}

function getProductRevenueProductsOptions(year) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 1000,
            easing: 'easeOutQuad'
        },
        hover: {
            mode: 'dataset',
            intersect: true,
            animationDuration: 300
        },
        tooltips: {
            mode: "index",
            intersect: true,
            backgroundColor: '#2C3E50',
            titleFontColor: '#fff',
            titleFontSize: 13,
            titleFontStyle: '500',
            bodyFontColor: '#fff',
            bodyFontSize: 12,
            borderColor: '#FF9F43',
            borderWidth: 1,
            cornerRadius: 6,
            padding: 12,
            displayColors: true,
            xPadding: 12,
            yPadding: 10,
            caretSize: 6,
            callbacks: {
                label: function(tooltipItem, data) {
                    const value = tooltipItem.xLabel;
                    return `Pendapatan: ${formatProductCurrency(value)}`;
                },
                title: function(tooltipItems, data) {
                    const index = tooltipItems[0].index;
                    const fullProductName = data.labels[index];
                    return truncateText(fullProductName, 40);
                }
            }
        },
        scales: {
            xAxes: [{
                ticks: {
                    beginAtZero: true,
                    fontColor: "#495057",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 11,
                    padding: 8,
                    callback: function(value) {
                        return formatProductCurrencyCompact(value);
                    }
                },
                gridLines: {
                    display: true,
                    drawBorder: true,
                    borderDash: [2, 2],
                    color: 'rgba(255, 159, 67, 0.08)',
                    zeroLineColor: 'rgba(255, 159, 67, 0.3)',
                    zeroLineWidth: 2,
                    drawTicks: true,
                    tickMarkLength: 4
                },
                scaleLabel: {
                    display: true,
                    labelString: 'Pendapatan ($)',
                    fontColor: '#2C3E50',
                    fontSize: 13,
                    fontStyle: '600',
                    padding: { top: 5, bottom: 8 }
                }
            }],
            yAxes: [{
                ticks: {
                    fontColor: "#2C3E50",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 11,
                    padding: 8,
                    callback: function(value) {
                        return truncateText(value, 25);
                    }
                },
                gridLines: {
                    display: true,
                    drawBorder: false,
                    color: 'rgba(0, 0, 0, 0.03)',
                    drawTicks: true,
                    tickMarkLength: 6,
                    lineWidth: 1
                },
                scaleLabel: {
                    display: true,
                    labelString: 'Produk',
                    fontColor: '#2C3E50',
                    fontSize: 13,
                    fontStyle: '600',
                    padding: { top: 8, bottom: 5 }
                }
            }]
        },
        legend: {
            display: true,
            position: 'top',
            labels: {
                boxWidth: 12,
                padding: 12,
                fontColor: '#495057',
                fontFamily: "'Public Sans', sans-serif",
                fontSize: 12,
                fontStyle: '600',
                usePointStyle: true
            }
        }
    };
}

function generateProductRevenueColors(count, isProductsView) {
    if (isProductsView) {
        // Warna untuk produk (warna oranye yang lebih variatif)
        const colors = [
            '#FF9F43', // Orange utama
            '#FFB74D', // Orange lighten-1
            '#FFA726', // Amber darken-1
            '#FF9800', // Orange darken-2
            '#F57C00', // Orange darken-3
            '#FF8A65', // Deep orange lighten-2
            '#FF7043', // Deep orange
            '#FF5722', // Deep orange darken-1
            '#E64A19', // Deep orange darken-2
            '#D84315'  // Deep orange darken-3
        ];
        
        return colors.slice(0, count);
    } else {
        // Warna untuk line chart (single color)
        return ['#FF9F43'];
    }
}

function generateProductRevenueBorderColors(count, isProductsView) {
    return generateProductRevenueColors(count, isProductsView).map(color => 
        color.replace('#', 'rgba(')
            .concat(',0.8)')
            .replace('#FF', '255, 159, 67')
            .replace('#FFB74D', '255, 183, 77')
            .replace('#FFA726', '255, 167, 38')
            .replace('#FF9800', '255, 152, 0')
            .replace('#F57C00', '245, 124, 0')
            .replace('#FF8A65', '255, 138, 101')
            .replace('#FF7043', '255, 112, 67')
            .replace('#FF5722', '255, 87, 34')
            .replace('#E64A19', '230, 74, 25')
            .replace('#D84315', '216, 67, 21')
    );
}

function generateProductRevenueHoverColors(count, isProductsView) {
    
}

function updateProductRevenueYearLegend(data, isProductsView, year) {
    const legendContainer = document.getElementById('productRevenueYearChartLegend');
    if (!legendContainer) return;

    if (isProductsView) {
        // Tampilkan statistik produk
        const stats = data.stats || {};
        const productDetails = data.productDetails || [];
        
        legendContainer.innerHTML = `
            <div class="pr-legend-container pr-product-legend">
                <div class="pr-header">
                    <div class="pr-title-box">
                        <i class="pr-icon fas fa-calendar-alt"></i>
                        <div>
                            <h4 class="pr-title">Tahun ${year}</h4>
                            <p class="pr-subtitle">10 Produk dengan Pendapatan Tertinggi</p>
                        </div>
                    </div>
                    <div class="pr-badge">Drill-down Mode</div>
                </div>
                
                <div class="pr-stats-grid">
                    <div class="pr-stat-card">
                        <div class="pr-stat-icon" style="background: #FF9F43;">
                            <i class="fas fa-dollar-sign"></i>
                        </div>
                        <div class="pr-stat-content">
                            <div class="pr-stat-value">${formatProductCurrency(stats.totalRevenue || 0)}</div>
                            <div class="pr-stat-label">Total Pendapatan</div>
                        </div>
                    </div>
                    
                    <div class="pr-stat-card">
                        <div class="pr-stat-icon" style="background: #4CAF50;">
                            <i class="fas fa-trophy"></i>
                        </div>
                        <div class="pr-stat-content">
                            <div class="pr-stat-value pr-top-product">${stats.topProduct ? truncateText(stats.topProduct, 15) : 'N/A'}</div>
                            <div class="pr-stat-label">Produk Teratas</div>
                            <small class="pr-stat-detail">${formatProductCurrency(stats.topProductRevenue || 0)}</small>
                        </div>
                    </div>
                    
                    <div class="pr-stat-card">
                        <div class="pr-stat-icon" style="background: #2196F3;">
                            <i class="fas fa-chart-pie"></i>
                        </div>
                        <div class="pr-stat-content">
                            <div class="pr-stat-value">${stats.topProductPercentage ? stats.topProductPercentage.toFixed(1) + '%' : 'N/A'}</div>
                            <div class="pr-stat-label">Kontribusi</div>
                            <small class="pr-stat-detail">Dari total ${year}</small>
                        </div>
                    </div>
                    
                    <div class="pr-stat-card">
                        <div class="pr-stat-icon" style="background: #9C27B0;">
                            <i class="fas fa-calculator"></i>
                        </div>
                        <div class="pr-stat-content">
                            <div class="pr-stat-value">${formatProductCurrency(stats.averageRevenue || 0)}</div>
                            <div class="pr-stat-label">Rata-rata</div>
                            <small class="pr-stat-detail">Per Produk</small>
                        </div>
                    </div>
                </div>
                
                <div class="pr-products-table">
                    <div class="pr-table-header">
                        <h5><i class="fas fa-table me-2"></i>Detail 10 Produk Teratas</h5>
                        <span class="pr-badge-count">${productDetails.length} produk</span>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-hover pr-table">
                            <thead>
                                <tr>
                                    <th class="pr-rank-col">Rank</th>
                                    <th class="pr-product-col">Produk</th>
                                    <th class="pr-unit-col text-end">Harga Unit</th>
                                    <th class="pr-qty-col text-end">Unit Terjual</th>
                                    <th class="pr-revenue-col text-end">Pendapatan</th>
                                    <th class="pr-orders-col text-end">Pesanan</th>
                                    <th class="pr-contrib-col text-end">Kontribusi</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${productDetails.map((product, index) => {
                                    const rank = index + 1;
                                    const isTopProduct = rank === 1;
                                    const rowClass = isTopProduct ? 'pr-top-row' : '';
                                    
                                    return `
                                        <tr class="${rowClass}" data-rank="${rank}">
                                            <td>
                                                <div class="pr-rank ${isTopProduct ? 'pr-rank-1' : ''}">
                                                    ${rank}
                                                    ${isTopProduct ? '<i class="fas fa-crown ms-1"></i>' : ''}
                                                </div>
                                            </td>
                                            <td>
                                                <div class="pr-product-info">
                                                    <div class="pr-product-name">${truncateText(product.name, 30)}</div>
                                                    <small class="pr-product-details">
                                                        ${product.product_number || 'N/A'} 
                                                        ${product.color && product.color !== 'N/A' ? '· ' + product.color : ''}
                                                    </small>
                                                </div>
                                            </td>
                                            <td class="text-end">${formatProductCurrency(product.unit_price || 0)}</td>
                                            <td class="text-end pr-quantity-cell">${formatProductNumber(product.quantity)}</td>
                                            <td class="text-end">
                                                <span class="pr-revenue-value">${formatProductCurrency(product.revenue)}</span>
                                            </td>
                                            <td class="text-end pr-orders-cell">${formatProductNumber(product.orders)}</td>
                                            <td class="text-end">
                                                <span class="pr-percentage-badge ${product.percentage >= 10 ? 'pr-high-percent' : 'pr-medium-percent'}">
                                                    ${product.percentage.toFixed(1)}%
                                                </span>
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <div class="pr-insight-box">
                    <div class="pr-insight-header">
                        <i class="fas fa-lightbulb pr-insight-icon"></i>
                        <h6>Insight Analisis</h6>
                    </div>
                    <p class="pr-insight-text">
                        Produk <strong>${stats.topProduct ? truncateText(stats.topProduct, 20) : 'teratas'}</strong> 
                        memberikan kontribusi <strong>${stats.topProductPercentage ? stats.topProductPercentage.toFixed(1) : 0}%</strong> 
                        dari total pendapatan tahun ${year}. Fokus pada produk ini dapat meningkatkan pendapatan secara signifikan.
                    </p>
                </div>
            </div>
        `;
    } else {
        // Tampilkan statistik tahunan
        const stats = window.productRevenueYearData.yearly.stats;
        const peakYearIndex = stats.highestYearIndex;
        
        legendContainer.innerHTML = `
            <div class="pr-legend-container pr-yearly-legend">
                <div class="pr-header">
                    <div class="pr-title-box">
                        <i class="pr-icon fas fa-chart-line"></i>
                        <div>
                            <h4 class="pr-title">Analisis Pendapatan Tahunan</h4>
                            <p class="pr-subtitle">Klik pada chart untuk melihat detail produk per tahun</p>
                        </div>
                    </div>
                    <div class="pr-badge pr-interactive-badge">
                        <i class="fas fa-mouse-pointer me-1"></i> Klik untuk Drill-down
                    </div>
                </div>
                
                <div class="pr-stats-grid">
                    <div class="pr-stat-card pr-large-card">
                        <div class="pr-stat-icon" style="background: #FF9F43;">
                            <i class="fas fa-history"></i>
                        </div>
                        <div class="pr-stat-content">
                            <div class="pr-stat-value">${stats.startYear} - ${stats.endYear}</div>
                            <div class="pr-stat-label">Rentang Analisis</div>
                            <small class="pr-stat-detail">${stats.totalYears} tahun data</small>
                        </div>
                    </div>
                    
                    <div class="pr-stat-card">
                        <div class="pr-stat-icon" style="background: #4CAF50;">
                            <i class="fas fa-money-bill-wave"></i>
                        </div>
                        <div class="pr-stat-content">
                            <div class="pr-stat-value">${formatProductCurrency(stats.totalRevenue)}</div>
                            <div class="pr-stat-label">Total Pendapatan</div>
                        </div>
                    </div>
                    
                    <div class="pr-stat-card ${stats.growthRate >= 0 ? 'pr-positive' : 'pr-negative'}">
                        <div class="pr-stat-icon" style="background: ${stats.growthRate >= 0 ? '#4CAF50' : '#F44336'};">
                            <i class="fas ${stats.growthRate >= 0 ? 'fa-arrow-up' : 'fa-arrow-down'}"></i>
                        </div>
                        <div class="pr-stat-content">
                            <div class="pr-stat-value">${stats.growthRate >= 0 ? '+' : ''}${stats.growthRate}%</div>
                            <div class="pr-stat-label">Pertumbuhan</div>
                            <small class="pr-stat-detail">Trend pendapatan</small>
                        </div>
                    </div>
                    
                    <div class="pr-stat-card pr-highlight-card">
                        <div class="pr-stat-icon" style="background: #2196F3;">
                            <i class="fas fa-crown"></i>
                        </div>
                        <div class="pr-stat-content">
                            <div class="pr-stat-value">${stats.highestYear}</div>
                            <div class="pr-stat-label">Tahun Terbaik</div>
                            <small class="pr-stat-detail">${formatProductCurrency(stats.highestRevenue)}</small>
                        </div>
                    </div>
                </div>
                
                <div class="pr-yearly-table">
                    <div class="pr-table-header">
                        <h5><i class="fas fa-calendar me-2"></i>Detail Pendapatan per Tahun</h5>
                        <span class="pr-badge-count">${stats.totalYears} tahun</span>
                    </div>
                    <div class="table-responsive">
                        <table class="table table-hover pr-table">
                            <thead>
                                <tr>
                                    <th>Tahun</th>
                                    <th class="text-end">Pendapatan</th>
                                    <th class="text-end">Unit Terjual</th>
                                    <th class="text-end">Pesanan</th>
                                    <th class="text-end">Kontribusi</th>
                                    <th class="text-center">Status</th>
                                    <th class="text-center">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${window.productRevenueYearData.yearly.labels.map((year, index) => {
                                    const revenue = window.productRevenueYearData.yearly.data[index] || 0;
                                    const quantity = window.productRevenueYearData.yearly.quantities?.[index] || 0;
                                    const orders = window.productRevenueYearData.yearly.orders?.[index] || 0;
                                    const percentage = window.productRevenueYearData.yearly.percentages?.[index] || 0;
                                    const isPeakYear = index === peakYearIndex;
                                    const growth = index > 0 ? 
                                        ((revenue - window.productRevenueYearData.yearly.data[index-1]) / window.productRevenueYearData.yearly.data[index-1] * 100).toFixed(1) : 
                                        null;
                                    
                                    return `
                                        <tr class="pr-year-row ${isPeakYear ? 'pr-peak-year' : ''}" data-year="${year}" style="cursor: pointer;">
                                            <td>
                                                <div class="pr-year-cell">
                                                    ${year}
                                                    ${isPeakYear ? '<span class="pr-peak-badge"><i class="fas fa-crown"></i> Puncak</span>' : ''}
                                                </div>
                                            </td>
                                            <td class="text-end">
                                                <span class="pr-revenue-value">${formatProductCurrency(revenue)}</span>
                                                ${growth !== null ? `
                                                    <div class="pr-growth-indicator ${parseFloat(growth) >= 0 ? 'pr-growth-up' : 'pr-growth-down'}">
                                                        <i class="fas ${parseFloat(growth) >= 0 ? 'fa-arrow-up' : 'fa-arrow-down'}"></i>
                                                        ${Math.abs(parseFloat(growth))}%
                                                    </div>
                                                ` : ''}
                                            </td>
                                            <td class="text-end pr-quantity-cell">${formatProductNumber(quantity)}</td>
                                            <td class="text-end pr-orders-cell">${formatProductNumber(orders)}</td>
                                            <td class="text-end">
                                                <div class="pr-contrib-bar">
                                                    <div class="pr-contrib-fill" style="width: ${Math.min(percentage * 2, 100)}%"></div>
                                                    <span>${percentage.toFixed(1)}%</span>
                                                </div>
                                            </td>
                                            <td class="text-center">
                                                <span class="pr-year-status ${isPeakYear ? 'pr-status-peak' : parseFloat(growth) >= 0 ? 'pr-status-growth' : 'pr-status-decline'}">
                                                    ${isPeakYear ? 'Puncak' : parseFloat(growth) >= 0 ? 'Tumbuh' : 'Turun'}
                                                </span>
                                            </td>
                                            <td class="text-center">
                                                <button class="btn btn-sm pr-drill-btn" onclick="drillToProductRevenueYear(${year})">
                                                    <i class="fas fa-chart-bar me-1"></i> Lihat Produk
                                                </button>
                                            </td>
                                        </tr>
                                    `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <div class="pr-insight-box">
                    <div class="pr-insight-header">
                        <i class="fas fa-chart-area pr-insight-icon"></i>
                        <h6>Trend Pendapatan</h6>
                    </div>
                    <p class="pr-insight-text">
                        Pendapatan tertinggi terjadi pada tahun <strong>${stats.highestYear}</strong> 
                        dengan total <strong>${formatProductCurrency(stats.highestRevenue)}</strong>. 
                        Rata-rata pertumbuhan tahunan sebesar <strong>${stats.averageGrowth ? stats.averageGrowth.toFixed(1) : '0'}%</strong>.
                    </p>
                </div>
            </div>
        `;
        
        // Tambahkan event click untuk row tabel
        setTimeout(() => {
            document.querySelectorAll('.pr-year-row').forEach(row => {
                row.addEventListener('click', function() {
                    const year = this.getAttribute('data-year');
                    drillToProductRevenueYear(year);
                });
            });
        }, 100);
    }
}

// Fungsi utility untuk format
function formatProductNumber(num) {
    return num.toLocaleString('id-ID');
}

function formatProductCurrency(amount) {
    return '$' + amount.toLocaleString('id-ID', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
}

function formatProductCurrencyCompact(amount) {
    if (amount >= 1000000) {
        return '$' + (amount / 1000000).toFixed(1) + 'M';
    } else if (amount >= 1000) {
        return '$' + (amount / 1000).toFixed(1) + 'K';
    }
    return '$' + amount.toLocaleString('id-ID');
}

function truncateText(text, maxLength) {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength - 3) + '...';
}

// Tambahkan styles spesifik untuk product revenue chart
const productRevenueYearStyles = `
    /* Container Styles - Spesifik untuk Product Revenue */
    .pr-legend-container {
        background: #ffffff;
        border-radius: 12px;
        padding: 25px;
        margin-top: 20px;
        border: 1px solid #E9ECEF;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
    }
    
    .pr-product-legend {
        border-top: 4px solid #FF9F43;
    }
    
    .pr-yearly-legend {
        border-top: 4px solid #2196F3;
    }
    
    /* Header Styles */
    .pr-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 25px;
        padding-bottom: 20px;
        border-bottom: 2px solid #F5F5F5;
    }
    
    .pr-title-box {
        display: flex;
        align-items: center;
        gap: 15px;
    }
    
    .pr-icon {
        width: 50px;
        height: 50px;
        background: #FFF3E0;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        color: #FF9F43;
    }
    
    .pr-title {
        font-size: 1.4rem;
        font-weight: 700;
        color: #2C3E50;
        margin: 0;
    }
    
    .pr-subtitle {
        font-size: 0.9rem;
        color: #7F8C8D;
        margin: 5px 0 0 0;
    }
    
    .pr-badge {
        background: #FF9F43;
        color: white;
        padding: 6px 15px;
        border-radius: 20px;
        font-size: 0.85rem;
        font-weight: 600;
    }
    
    .pr-interactive-badge {
        background: #3498DB;
        animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    /* Stats Grid */
    .pr-stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        margin-bottom: 30px;
    }
    
    .pr-stat-card {
        background: #FAFAFA;
        border-radius: 10px;
        padding: 20px;
        display: flex;
        align-items: center;
        gap: 15px;
        border: 1px solid #EDEDED;
        transition: all 0.3s ease;
    }
    
    .pr-stat-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
        border-color: #FF9F43;
    }
    
    .pr-large-card {
        grid-column: span 1;
    }
    
    .pr-highlight-card {
        background: #F0F8FF;
        border-color: #2196F3;
    }
    
    .pr-positive {
        background: #F1F8E9;
        border-color: #4CAF50;
    }
    
    .pr-negative {
        background: #FFEBEE;
        border-color: #F44336;
    }
    
    .pr-stat-icon {
        width: 50px;
        height: 50px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.3rem;
        color: white;
        flex-shrink: 0;
    }
    
    .pr-stat-content {
        flex: 1;
    }
    
    .pr-stat-value {
        font-size: 1.5rem;
        font-weight: 800;
        color: #2C3E50;
        line-height: 1.2;
        margin-bottom: 5px;
    }
    
    .pr-top-product {
        font-size: 1.2rem;
        color: #FF9F43;
        font-weight: 700;
    }
    
    .pr-stat-label {
        font-size: 0.9rem;
        color: #7F8C8D;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
    
    .pr-stat-detail {
        font-size: 0.8rem;
        color: #95A5A6;
        margin-top: 3px;
        display: block;
    }
    
    /* Table Styles */
    .pr-table-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
    }
    
    .pr-table-header h5 {
        font-size: 1.1rem;
        font-weight: 600;
        color: #2C3E50;
        margin: 0;
    }
    
    .pr-badge-count {
        background: #ECF0F1;
        color: #7F8C8D;
        padding: 5px 12px;
        border-radius: 15px;
        font-size: 0.85rem;
        font-weight: 600;
    }
    
    .pr-table {
        background: white;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
    }
    
    .pr-table thead th {
        background: #F8F9FA;
        border-bottom: 2px solid #E9ECEF;
        padding: 15px;
        font-weight: 700;
        color: #495057;
        text-transform: uppercase;
        font-size: 0.85rem;
        letter-spacing: 0.5px;
    }
    
    .pr-table tbody td {
        padding: 15px;
        vertical-align: middle;
        border-bottom: 1px solid #F1F1F1;
    }
    
    .pr-table tbody tr:last-child td {
        border-bottom: none;
    }
    
    /* Rank Column */
    .pr-rank-col { width: 60px; }
    .pr-product-col { min-width: 200px; }
    .pr-unit-col, .pr-qty-col, .pr-revenue-col, .pr-orders-col, .pr-contrib-col { width: 100px; }
    
    .pr-rank {
        width: 35px;
        height: 35px;
        background: #ECF0F1;
        color: #7F8C8D;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 0.9rem;
    }
    
    .pr-rank-1 {
        background: #FF9F43;
        color: white;
        animation: rankGlow 2s infinite;
    }
    
    @keyframes rankGlow {
        0%, 100% { box-shadow: 0 0 0 0 rgba(255, 159, 67, 0.4); }
        50% { box-shadow: 0 0 0 5px rgba(255, 159, 67, 0); }
    }
    
    /* Product Info */
    .pr-product-info {
        max-width: 250px;
    }
    
    .pr-product-name {
        font-weight: 600;
        color: #2C3E50;
        margin-bottom: 3px;
        line-height: 1.3;
    }
    
    .pr-product-details {
        color: #95A5A6;
        font-size: 0.85rem;
        display: block;
    }
    
    /* Special Rows */
    .pr-top-row {
        background: #FFF9F0;
        border-left: 4px solid #FF9F43;
    }
    
    .pr-top-row td {
        border-bottom: 2px solid #FFE0B2;
    }
    
    .pr-peak-year {
        background: #F0F8FF;
        border-left: 4px solid #2196F3;
    }
    
    /* Value Cells */
    .pr-revenue-value {
        font-weight: 700;
        color: #FF9F43;
        font-size: 1.1rem;
    }
    
    .pr-quantity-cell, .pr-orders-cell {
        font-weight: 600;
        color: #34495E;
    }
    
    /* Percentage Badge */
    .pr-percentage-badge {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 12px;
        font-size: 0.85rem;
        font-weight: 600;
        min-width: 60px;
        text-align: center;
    }
    
    .pr-high-percent {
        background: #E8F5E9;
        color: #2E7D32;
        border: 1px solid #C8E6C9;
    }
    
    .pr-medium-percent {
        background: #E3F2FD;
        color: #1565C0;
        border: 1px solid #BBDEFB;
    }
    
    /* Year Row Styles */
    .pr-year-cell {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .pr-peak-badge {
        background: #FF9F43;
        color: white;
        padding: 2px 8px;
        border-radius: 10px;
        font-size: 0.75rem;
        font-weight: 600;
    }
    
    .pr-growth-indicator {
        font-size: 0.8rem;
        margin-top: 3px;
    }
    
    .pr-growth-up {
        color: #2E7D32;
    }
    
    .pr-growth-down {
        color: #C62828;
    }
    
    /* Contribution Bar */
    .pr-contrib-bar {
        position: relative;
        background: #ECF0F1;
        border-radius: 10px;
        height: 20px;
        min-width: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.8rem;
        font-weight: 600;
        color: #2C3E50;
        overflow: hidden;
    }
    
    .pr-contrib-fill {
        position: absolute;
        left: 0;
        top: 0;
        height: 100%;
        background: #FF9F43;
        opacity: 0.3;
    }
    
    /* Year Status */
    .pr-year-status {
        display: inline-block;
        padding: 4px 12px;
        border-radius: 15px;
        font-size: 0.85rem;
        font-weight: 600;
        min-width: 70px;
    }
    
    .pr-status-peak {
        background: #FFF3E0;
        color: #FF9800;
        border: 1px solid #FFE0B2;
    }
    
    .pr-status-growth {
        background: #E8F5E9;
        color: #4CAF50;
        border: 1px solid #C8E6C9;
    }
    
    .pr-status-decline {
        background: #FFEBEE;
        color: #F44336;
        border: 1px solid #FFCDD2;
    }
    
    /* Drill Button */
    .pr-drill-btn {
        background: #FF9F43;
        color: white;
        border: none;
        border-radius: 6px;
        padding: 6px 15px;
        font-size: 0.85rem;
        font-weight: 600;
        transition: all 0.3s ease;
    }
    
    .pr-drill-btn:hover {
        background: #FF8F00;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(255, 159, 67, 0.3);
    }
    
    /* Insight Box */
    .pr-insight-box {
        background: #F8F9FA;
        border-radius: 10px;
        padding: 20px;
        margin-top: 30px;
        border-left: 4px solid #FF9F43;
    }
    
    .pr-insight-header {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 15px;
    }
    
    .pr-insight-icon {
        color: #FF9F43;
        font-size: 1.2rem;
    }
    
    .pr-insight-header h6 {
        font-size: 1rem;
        font-weight: 700;
        color: #2C3E50;
        margin: 0;
    }
    
    .pr-insight-text {
        color: #546E7A;
        font-size: 0.95rem;
        line-height: 1.6;
        margin: 0;
    }
    
    .pr-insight-text strong {
        color: #FF9F43;
    }
    
    /* Chart Container Styling */
    .pr-product-view .chart-container {
        background: #FFF9F0;
        border-radius: 12px;
        padding: 20px;
        border: 1px solid #FFE0B2;
    }
    
    .pr-yearly-view .chart-container {
        background: #F0F8FF;
        border-radius: 12px;
        padding: 20px;
        border: 1px solid #BBDEFB;
    }
    
    /* Hover Effects */
    .pr-table tbody tr {
        transition: all 0.2s ease;
    }
    
    .pr-table tbody tr:hover {
        background: #F8F9FA;
        transform: translateX(5px);
    }
    
    /* Responsive Design */
    @media (max-width: 1200px) {
        .pr-stats-grid {
            grid-template-columns: repeat(2, 1fr);
        }
        
        .pr-large-card {
            grid-column: span 2;
        }
    }
    
    @media (max-width: 768px) {
        .pr-legend-container {
            padding: 15px;
        }
        
        .pr-header {
            flex-direction: column;
            gap: 15px;
            align-items: flex-start;
        }
        
        .pr-badge {
            align-self: flex-start;
        }
        
        .pr-stats-grid {
            grid-template-columns: 1fr;
        }
        
        .pr-large-card {
            grid-column: span 1;
        }
        
        .pr-table {
            font-size: 0.9rem;
        }
        
        .pr-table thead th {
            padding: 10px;
        }
        
        .pr-table tbody td {
            padding: 10px;
        }
        
        .pr-product-col {
            min-width: 150px;
        }
    }
    
    @media (max-width: 576px) {
        .pr-title {
            font-size: 1.2rem;
        }
        
        .pr-subtitle {
            font-size: 0.8rem;
        }
        
        .pr-stat-card {
            padding: 15px;
        }
        
        .pr-stat-value {
            font-size: 1.3rem;
        }
        
        .pr-stat-icon {
            width: 40px;
            height: 40px;
            font-size: 1.1rem;
        }
        
        .pr-insight-box {
            padding: 15px;
        }
    }
`;

// Tambahkan styles ke document (hanya jika belum ada)
if (!document.querySelector('#product-revenue-year-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'product-revenue-year-styles';
    styleEl.textContent = productRevenueYearStyles;
    document.head.appendChild(styleEl);
}

// Debug function (optional)
function debugProductRevenueData() {
    console.log('=== PRODUCT REVENUE YEAR DEBUG ===');
    console.log('Drill State:', window.productDrillState);
    console.log('Yearly Data:', window.productRevenueYearData);
    console.log('Chart Instance:', productRevenueYearChartInstance);
}