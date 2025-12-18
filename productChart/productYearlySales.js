// productYearlySales.js - Drill-down untuk Penjualan Produk Tahunan (Improved UI)

document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi chart saat halaman dimuat
    setTimeout(initProductYearlySalesChart, 100);
});

// Variabel global untuk chart instance
let productYearlySalesChartInstance = null;

function initProductYearlySalesChart() {
    const ctx = document.getElementById("productYearlySalesChart");
    if (!ctx) return;

    // Hapus chart lama jika ada
    if (productYearlySalesChartInstance) {
        productYearlySalesChartInstance.destroy();
    }

    // Tentukan mode tampilan
    const isDrillDown = window.productDrillState.yearlySales.currentMode === 'products';
    const selectedYear = window.productDrillState.yearlySales.selectedYear;

    if (isDrillDown && selectedYear) {
        // Mode drill-down: Tampilkan produk per tahun
        // Cek apakah data sudah tersedia di localStorage
        const cacheKey = `product_year_${selectedYear}`;
        const cachedData = localStorage.getItem(cacheKey);
        
        if (cachedData) {
            // Gunakan data cache
            const response = JSON.parse(cachedData);
            if (response.success && response.data) {
                createProductYearlySalesChart(ctx, {
                    type: 'products',
                    data: response.data,
                    year: selectedYear
                });
                return;
            }
        }
        
        // Jika tidak ada cache, ambil dari server
        getProductsByYearData(selectedYear, function(response) {
            if (response.success && response.data) {
                // Simpan ke cache
                localStorage.setItem(cacheKey, JSON.stringify(response));
                
                createProductYearlySalesChart(ctx, {
                    type: 'products',
                    data: response.data,
                    year: selectedYear
                });
            } else {
                console.error('Gagal memuat data produk per tahun');
                // Coba gunakan data yang sudah ada di productYearlySalesData
                if (window.productYearlySalesData && 
                    window.productYearlySalesData.yearly &&
                    window.productYearlySalesData.yearly.yearProducts &&
                    window.productYearlySalesData.yearly.yearProducts[selectedYear]) {
                    
                    const yearProducts = window.productYearlySalesData.yearly.yearProducts[selectedYear];
                    const fallbackData = createFallbackProductData(yearProducts, selectedYear);
                    
                    createProductYearlySalesChart(ctx, {
                        type: 'products',
                        data: fallbackData,
                        year: selectedYear
                    });
                } else {
                    // Kembali ke mode yearly
                    resetProductYearlySalesChart();
                }
            }
        });
    } else {
        // Mode normal: Tampilkan penjualan tahunan
        createProductYearlySalesChart(ctx, {
            type: 'yearly',
            data: window.productYearlySalesData.yearly
        });
    }
}

function createFallbackProductData(yearProducts, year) {
    // Siapkan data fallback dari data yang sudah ada
    const labels = yearProducts.map(p => p.name);
    const quantities = yearProducts.map(p => p.quantity);
    const revenues = yearProducts.map(p => p.revenue);
    
    // Hitung statistik sederhana
    const totalQuantity = quantities.reduce((a, b) => a + b, 0);
    const totalRevenue = revenues.reduce((a, b) => a + b, 0);
    const totalProducts = labels.length;
    const avgProductRevenue = totalProducts > 0 ? totalRevenue / totalProducts : 0;
    
    // Temukan produk terlaris
    let topProduct = '';
    let topProductQuantity = 0;
    let topProductRevenue = 0;
    
    yearProducts.forEach(product => {
        if (product.quantity > topProductQuantity) {
            topProduct = product.name;
            topProductQuantity = product.quantity;
            topProductRevenue = product.revenue;
        }
    });
    
    return {
        labels: labels,
        data: quantities,
        revenues: revenues,
        percentages: yearProducts.map((p, index) => {
            return totalQuantity > 0 ? (p.quantity / totalQuantity * 100) : 0;
        }),
        productDetails: yearProducts,
        stats: {
            totalProducts: totalProducts,
            totalQuantity: totalQuantity,
            totalRevenue: totalRevenue,
            avgProductRevenue: avgProductRevenue,
            avgQuantityPerProduct: totalProducts > 0 ? totalQuantity / totalProducts : 0,
            topProduct: topProduct,
            topProductQuantity: topProductQuantity,
            topProductRevenue: topProductRevenue,
            topProductPercentage: totalQuantity > 0 ? (topProductQuantity / totalQuantity * 100) : 0,
            year: year
        }
    };
}

function createProductYearlySalesChart(ctx, config) {
    const isProductsView = config.type === 'products';
    const data = config.data;

    // Pastikan data ada
    if (!data || !data.labels || !data.data) {
        console.error('Data chart tidak valid:', config);
        return;
    }

    // Siapkan data chart dengan gradien yang lebih menarik
    const chartData = {
        labels: data.labels,
        datasets: [{
            label: isProductsView ? 'Jumlah Produk Terjual' : 'Total Penjualan Tahunan',
            data: data.data,
            backgroundColor: generateProductBarColors(data.data, isProductsView),
            borderColor: generateProductBorderColors(data.data, isProductsView),
            borderWidth: 3,
            borderRadius: 12,
            hoverBackgroundColor: generateProductHoverColors(data.data, isProductsView),
            hoverBorderColor: 'rgba(255, 255, 255, 0.95)',
            hoverBorderWidth: 4,
            barPercentage: isProductsView ? 0.7 : 0.8,
            categoryPercentage: isProductsView ? 0.85 : 0.9,
            // Tambahkan efek gradien untuk batang
            fill: true,
            pointBackgroundColor: '#fff',
            pointBorderColor: '#4a6be3',
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 10
        }]
    };

    // Buat chart dengan animasi yang lebih smooth
    productYearlySalesChartInstance = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: getProductYearlySalesChartOptions(isProductsView, config.year, data)
    });

    // Tambahkan event click untuk drill-down (hanya di mode yearly)
    if (!isProductsView) {
        ctx.onclick = function(evt) {
            const points = productYearlySalesChartInstance.getElementsAtEvent(evt);
            if (points.length > 0) {
                const index = points[0]._index;
                const year = data.labels[index];
                
                // Efek visual saat diklik
                const activeBar = points[0]._model;
                activeBar.backgroundColor = '#FF9F43'; // Ubah warna saat diklik
                
                setTimeout(() => {
                    drillToProductYear(year);
                }, 300);
            }
        };
        
        // Tambahkan instruksi klik dengan animasi
        const instructions = document.getElementById('productYearlySalesChartInstructions');
        if (instructions) {
            instructions.style.display = 'block';
            instructions.classList.add('show-instruction');
        }
    } else {
        // Sembunyikan instruksi di mode drill-down
        const instructions = document.getElementById('productYearlySalesChartInstructions');
        if (instructions) {
            instructions.style.display = 'none';
        }
    }

    // Update legend dengan tampilan yang lebih baik
    updateProductYearlySalesLegend(data, isProductsView, config.year);
}

function getProductYearlySalesChartOptions(isProductsView, year, chartData) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        onClick: isProductsView ? null : undefined,
        animation: {
            duration: 1800,
            easing: 'easeOutQuart',
            onProgress: function(animation) {
                // Efek animasi tambahan
                const chartInstance = this.chart;
                const ctx = chartInstance.ctx;
                const meta = chartInstance.getDatasetMeta(0);
                
                meta.data.forEach((bar, index) => {
                    const model = bar._model;
                    const value = chartData.data[index];
                    
                    // Tambahkan efek glow pada batang saat animasi
                    if (animation.currentStep / animation.numSteps > 0.5) {
                        ctx.shadowColor = 'rgba(86, 207, 225, 0.3)';
                        ctx.shadowBlur = 15;
                        ctx.shadowOffsetX = 0;
                        ctx.shadowOffsetY = 0;
                    }
                });
            },
            onComplete: function() {
                // Reset shadow setelah animasi selesai
                const chartInstance = this.chart;
                const ctx = chartInstance.ctx;
                ctx.shadowColor = 'transparent';
            }
        },
        hover: {
            mode: 'index',
            intersect: false,
            animationDuration: 300
        },
        tooltips: {
            enabled: true,
            mode: "index",
            intersect: false,
            backgroundColor: 'rgba(26, 32, 54, 0.95)',
            titleFontColor: '#fff',
            titleFontSize: 14,
            titleFontStyle: '600',
            bodyFontColor: '#e9ecef',
            bodyFontSize: 13,
            borderColor: '#4a6be3',
            borderWidth: 2,
            cornerRadius: 10,
            padding: 16,
            displayColors: true,
            xPadding: 16,
            yPadding: 14,
            caretSize: 10,
            caretPadding: 8,
            callbacks: {
                labelColor: function(tooltipItem, chart) {
                    return {
                        borderColor: 'rgba(255, 255, 255, 0.8)',
                        backgroundColor: isProductsView 
                            ? generateProductBarColors([], true)[tooltipItem.index] 
                            : generateProductBarColors([], false)[tooltipItem.index]
                    };
                },
                label: function(tooltipItem, data) {
                    const value = tooltipItem.yLabel;
                    const productIndex = tooltipItem.index;
                    
                    if (isProductsView) {
                        const productData = window.productDrillState.yearlySales.currentProductData;
                        if (productData && productData[productIndex]) {
                            const product = productData[productIndex];
                            return [
                                `📦 ${data.labels[productIndex]}`,
                                `🛒 Jumlah: ${formatProductNumber(value)} unit`,
                                `💰 Pendapatan: ${formatProductCurrency(product.revenue || 0)}`,
                                `📊 Persentase: ${product.percentage ? product.percentage.toFixed(1) + '%' : 'N/A'}`
                            ];
                        }
                    }
                    
                    // Untuk view tahunan
                    const yearLabel = data.labels[productIndex];
                    const totalValue = window.productYearlySalesData.yearly.data[productIndex];
                    const percentage = (value / totalValue * 100).toFixed(1);
                    
                    return [
                        `📅 Tahun: ${yearLabel}`,
                        `📈 Total Penjualan: ${formatProductNumber(value)} unit`,
                        `📊 Kontribusi: ${percentage}% dari total`
                    ];
                },
                title: function(tooltipItems, data) {
                    const index = tooltipItems[0].index;
                    return isProductsView 
                        ? `🎯 Detail Produk` 
                        : `📊 Analisis Tahun ${data.labels[index]}`;
                }
            }
        },
        scales: {
            xAxes: [{
                gridLines: {
                    display: true,
                    drawBorder: true,
                    borderDash: [4, 4],
                    color: 'rgba(86, 207, 225, 0.15)',
                    zeroLineColor: 'rgba(86, 207, 225, 0.3)',
                    drawTicks: true,
                    tickMarkLength: 12
                },
                ticks: {
                    fontColor: "#495057",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: isProductsView ? 12 : 13,
                    padding: 15,
                    fontStyle: '600',
                    maxRotation: isProductsView ? 45 : 0,
                    minRotation: isProductsView ? 45 : 0,
                    callback: function(value, index, values) {
                        // Format label dengan ikon
                        if (isProductsView) {
                            const icon = getProductIcon(index);
                            const maxLength = 22;
                            const label = value.length > maxLength 
                                ? value.substring(0, maxLength - 3) + '...' 
                                : value;
                            return `${icon} ${label}`;
                        } else {
                            return `📅 ${value}`;
                        }
                    }
                },
                scaleLabel: {
                    display: true,
                    labelString: isProductsView ? '📦 Produk' : '📅 Tahun',
                    fontColor: '#2c3e50',
                    fontSize: 15,
                    fontStyle: 'bold',
                    padding: { top: 20, bottom: 10 }
                }
            }],
            yAxes: [{
                ticks: {
                    beginAtZero: true,
                    fontColor: "#495057",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 12,
                    padding: 15,
                    fontStyle: '600',
                    callback: function(value) {
                        return formatProductNumber(value);
                    },
                    // Tambahkan grid untuk nilai tertentu
                    callback: function(value, index, values) {
                        if (index === 0 || index === values.length - 1 || value % 100 === 0) {
                            return formatProductNumber(value);
                        }
                        return formatProductNumber(value);
                    }
                },
                gridLines: {
                    drawBorder: true,
                    borderDash: [4, 4],
                    color: 'rgba(86, 207, 225, 0.1)',
                    zeroLineColor: 'rgba(86, 207, 225, 0.4)',
                    zeroLineWidth: 3,
                    drawTicks: true,
                    tickMarkLength: 10,
                    lineWidth: 2
                },
                scaleLabel: {
                    display: true,
                    labelString: isProductsView ? '📦 Jumlah Unit Terjual' : '📈 Total Penjualan (unit)',
                    fontColor: '#2c3e50',
                    fontSize: 15,
                    fontStyle: 'bold',
                    padding: { top: 10, bottom: 20 }
                }
            }]
        },
        legend: {
            display: false
        },
        layout: {
            padding: {
                left: 15,
                right: 15,
                top: 25,
                bottom: 20
            }
        },
        plugins: {
            datalabels: {
                display: false
            }
        }
    };
}

// Fungsi untuk mendapatkan ikon produk berdasarkan indeks
function getProductIcon(index) {
    const icons = ['📦', '📱', '💻', '🎮', '👕', '👟', '⌚', '🎧', '📷', '📺', '🔌', '💡', '🍽️', '🏠', '✈️'];
    return icons[index % icons.length];
}

function generateProductBarColors(data, isProductsView) {
    // Palet warna yang lebih menarik dengan gradien
    const colorPalette = isProductsView ? [
        '#56CFE1', // Cyan
        '#6861CF', // Purple
        '#FF9800', // Orange
        '#56CF96', // Green
        '#CF5696', // Pink
        '#9656CF', // Light Purple
        '#4CAF50', // Green 2
        '#2196F3', // Blue
        '#F44336', // Red
        '#9C27B0', // Dark Purple
        '#00BCD4', // Cyan 2
        '#FF5722', // Deep Orange
        '#3F51B5', // Indigo
        '#E91E63', // Pink 2
        '#009688'  // Teal
    ] : [
        '#56CFE1', // Cyan (Tahunan)
        '#6861CF',
        '#FF9800',
        '#56CF96',
        '#CF5696',
        '#9656CF',
        '#4CAF50',
        '#2196F3',
        '#F44336',
        '#9C27B0'
    ];
    

    return data.map((value, index) => colorPalette[index % colorPalette.length]);
}

function generateProductBorderColors(data, isProductsView) {
    const borderColors = isProductsView ? [
        '#56CFE1', '#6861CF', '#FF9800', '#56CF96', '#CF5696',
        '#9656CF', '#4CAF50', '#2196F3', '#F44336', '#9C27B0',
        '#00BCD4', '#FF5722', '#3F51B5', '#E91E63', '#009688'
    ] : [
        '#56CFE1', '#6861CF', '#FF9800', '#56CF96', '#CF5696',
        '#9656CF', '#4CAF50', '#2196F3', '#F44336', '#9C27B0'
    ];

    return data.map((value, index) => borderColors[index % borderColors.length]);
}

function generateProductHoverColors(data, isProductsView) {
    const hoverColors = isProductsView ? [
        '#66DFF1', // Cyan hover
        '#7871DF', // Purple hover
        '#FFA820', // Orange hover
        '#66DFA6', // Green hover
        '#DF66A6', // Pink hover
        '#A666DF', // Light Purple hover
        '#5CBF60', // Green 2 hover
        '#31A6FF', // Blue hover
        '#FF5346', // Red hover
        '#AC37C0', // Dark Purple hover
        '#10CCE4', // Cyan 2 hover
        '#FF6732', // Deep Orange hover
        '#4F61C5', // Indigo hover
        '#F92E73', // Pink 2 hover
        '#10A698'  // Teal hover
    ] : [
        '#66DFF1',
        '#7871DF',
        '#FFA820',
        '#66DFA6',
        '#DF66A6',
        '#A666DF',
        '#5CBF60',
        '#31A6FF',
        '#FF5346',
        '#AC37C0'
    ];
    

    return data.map((value, index) => hoverColors[index % hoverColors.length]);
}

function updateProductYearlySalesLegend(data, isProductsView, year) {
    const legendContainer = document.getElementById('productYearlySalesLegend');
    if (!legendContainer) return;

    if (isProductsView) {
        // Tampilkan statistik produk dengan UI yang lebih menarik
        const stats = data.stats || {};
        const totalProducts = data.labels?.length || 0;
        const topProduct = stats.topProduct || (data.labels && data.labels[0]) || 'Tidak tersedia';
        
        legendContainer.innerHTML = `
            <div class="product-yearly-legend">
                <!-- Header dengan gradien -->
                <div class="product-legend-header">
                    <div class="header-icon">
                        <i class="fas fa-boxes"></i>
                    </div>
                    <div class="header-content">
                        <h4 class="product-legend-title">Analisis Produk Tahun ${year}</h4>
                        <p class="product-legend-subtitle">
                            <i class="fas fa-chart-pie me-2"></i>
                            Detail penjualan ${totalProducts} produk teratas
                        </p>
                    </div>
                    <div class="header-badge">
                        <span class="badge drill-badge">
                            <i class="fas fa-layer-group me-1"></i>Drill-down Mode
                        </span>
                    </div>
                </div>
                
                <!-- Info Box -->
                <div class="product-drill-info-box">
                    <div class="info-header">
                        <i class="fas fa-info-circle"></i>
                        <h6>Informasi Drill-down</h6>
                    </div>
                    <div class="info-body">
                        <p>Anda sedang melihat detail produk untuk tahun ${year}. Analisis ini menampilkan ${totalProducts} produk dengan penjualan tertinggi pada tahun tersebut.</p>
                        <div class="info-tip">
                            <i class="fas fa-lightbulb"></i>
                            <strong>Tip:</strong> Perhatikan produk dengan warna berbeda untuk analisis kontras.
                        </div>
                    </div>
                </div>
                
                <!-- Statistik Grid -->
                <div class="product-stats-grid">
                    <div class="stat-card card-cyan">
                        <div class="stat-icon">
                            <i class="fas fa-calendar-alt"></i>
                        </div>
                        <div class="stat-content">
                            <h3 class="stat-value">${year}</h3>
                            <p class="stat-label">Tahun Analisis</p>
                        </div>
                    </div>
                    
                    <div class="stat-card card-purple">
                        <div class="stat-icon">
                            <i class="fas fa-cubes"></i>
                        </div>
                        <div class="stat-content">
                            <h3 class="stat-value">${formatProductNumber(totalProducts)}</h3>
                            <p class="stat-label">Produk Dianalisis</p>
                        </div>
                    </div>
                    
                    <div class="stat-card card-orange">
                        <div class="stat-icon">
                            <i class="fas fa-shopping-cart"></i>
                        </div>
                        <div class="stat-content">
                            <h3 class="stat-value">${formatProductNumber(stats.totalQuantity || 0)}</h3>
                            <p class="stat-label">Total Unit Terjual</p>
                        </div>
                    </div>
                    
                    <div class="stat-card card-green">
                        <div class="stat-icon">
                            <i class="fas fa-dollar-sign"></i>
                        </div>
                        <div class="stat-content">
                            <h3 class="stat-value">${formatProductCurrency(stats.totalRevenue || 0)}</h3>
                            <p class="stat-label">Total Pendapatan</p>
                        </div>
                    </div>
                </div>
                
                <!-- Highlights -->
                <div class="product-highlights">
                    <div class="highlight-card highlight-warning">
                        <div class="highlight-header">
                            <i class="fas fa-crown"></i>
                            <h6>Produk Terlaris</h6>
                        </div>
                        <div class="highlight-body">
                            <div class="d-flex justify-content-between align-items-center">
                                <div>
                                    <h4 class="highlight-title">${topProduct}</h4>
                                    <p class="highlight-subtitle">
                                        ${formatProductNumber(stats.topProductQuantity || 0)} unit terjual
                                    </p>
                                </div>
                                <div class="highlight-badge">
                                    <span class="badge bg-warning">
                                        ${stats.topProductPercentage ? stats.topProductPercentage.toFixed(1) + '%' : 'N/A'}
                                    </span>
                                </div>
                            </div>
                            <div class="highlight-progress">
                                <div class="progress">
                                    <div class="progress-bar bg-warning" 
                                         style="width: ${stats.topProductPercentage || 0}%">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="highlight-card highlight-info">
                        <div class="highlight-header">
                            <i class="fas fa-chart-line"></i>
                            <h6>Rata-rata per Produk</h6>
                        </div>
                        <div class="highlight-body">
                            <div class="d-flex justify-content-between align-items-center">
                                <div>
                                    <h4 class="highlight-title">
                                        ${formatProductNumber(Math.round(stats.avgQuantityPerProduct || 0))}
                                    </h4>
                                    <p class="highlight-subtitle">Unit per produk</p>
                                </div>
                                <div class="highlight-badge">
                                    <span class="badge bg-info">
                                        ${formatProductCurrency(stats.avgProductRevenue || 0)}
                                    </span>
                                </div>
                            </div>
                            <div class="highlight-metric">
                                <small class="text-muted">
                                    <i class="fas fa-chart-bar me-1"></i>
                                    ${stats.totalProducts || 0} produk dianalisis
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Produk List (collapsible) -->
                <div class="product-list-section">
                    <div class="section-header" data-bs-toggle="collapse" data-bs-target="#productListCollapse">
                        <h6>
                            <i class="fas fa-list me-2"></i>
                            Daftar Produk
                            <span class="badge bg-secondary ms-2">${totalProducts}</span>
                        </h6>
                        <i class="fas fa-chevron-down"></i>
                    </div>
                    <div class="collapse show" id="productListCollapse">
                        <div class="product-list">
                            ${data.labels && data.labels.length > 0 ? data.labels.map((product, index) => `
                                <div class="product-item" style="border-left-color: ${generateProductBorderColors([], true)[index % 15]}">
                                    <div class="product-rank">
                                        <span class="rank-badge">#${index + 1}</span>
                                    </div>
                                    <div class="product-info">
                                        <h6 class="product-name">${product}</h6>
                                        <div class="product-stats">
                                            <span class="stat-quantity">
                                                <i class="fas fa-box me-1"></i>
                                                ${formatProductNumber(data.data[index] || 0)} unit
                                            </span>
                                            ${data.revenues && data.revenues[index] ? `
                                                <span class="stat-revenue">
                                                    <i class="fas fa-dollar-sign me-1"></i>
                                                    ${formatProductCurrency(data.revenues[index])}
                                                </span>
                                            ` : ''}
                                        </div>
                                    </div>
                                    <div class="product-percentage">
                                        <div class="percentage-badge">
                                            ${data.percentages && data.percentages[index] ? data.percentages[index].toFixed(1) + '%' : '0%'}
                                        </div>
                                    </div>
                                </div>
                            `).join('') : '<p class="text-muted text-center p-3">Tidak ada data produk</p>'}
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else {
        // Tampilkan statistik tahunan dengan UI yang lebih menarik
        const stats = window.productYearlySalesData.yearly.stats;
        const totalYears = stats.totalYears || 0;
        
        legendContainer.innerHTML = `
            <div class="product-yearly-legend">
                <!-- Header dengan gradien -->
                <div class="product-legend-header">
                    <div class="header-icon">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <div class="header-content">
                        <h4 class="product-legend-title">Analisis Penjualan Tahunan</h4>
                        <p class="product-legend-subtitle">
                            <i class="fas fa-history me-2"></i>
                            Tren penjualan produk ${stats.startYear} - ${stats.endYear}
                        </p>
                    </div>
                    <div class="header-badge">
                        <span class="badge interactive-badge">
                            <i class="fas fa-mouse-pointer me-1"></i>Klik untuk Detail
                        </span>
                    </div>
                </div>
                
                <!-- Info Box -->
                <div class="product-drill-info-box">
                    <div class="info-header">
                        <i class="fas fa-lightbulb"></i>
                        <h6>Instruksi Interaktif</h6>
                    </div>
                    <div class="info-body">
                        <p>Klik pada salah satu batang tahun untuk melihat detail produk yang terjual pada tahun tersebut.</p>
                        <div class="info-tip">
                            <i class="fas fa-star"></i>
                            <strong>Rekomendasi:</strong> Fokus pada tahun ${stats.peakYear} (tertinggi) untuk analisis mendalam.
                        </div>
                    </div>
                </div>
                
                <!-- Statistik Grid -->
                <div class="product-stats-grid">
                    <div class="stat-card card-cyan">
                        <div class="stat-icon">
                            <i class="fas fa-history"></i>
                        </div>
                        <div class="stat-content">
                            <h3 class="stat-value">${totalYears}</h3>
                            <p class="stat-label">Tahun Analisis</p>
                        </div>
                    </div>
                    
                    <div class="stat-card card-purple">
                        <div class="stat-icon">
                            <i class="fas fa-cubes"></i>
                        </div>
                        <div class="stat-content">
                            <h3 class="stat-value">${formatProductNumber(stats.totalQuantity)}</h3>
                            <p class="stat-label">Total Unit Terjual</p>
                        </div>
                    </div>
                    
                    <div class="stat-card card-orange">
                        <div class="stat-icon">
                            <i class="fas fa-money-bill-wave"></i>
                        </div>
                        <div class="stat-content">
                            <h3 class="stat-value">${formatProductCurrency(stats.totalRevenue)}</h3>
                            <p class="stat-label">Total Pendapatan</p>
                        </div>
                    </div>
                    
                    <div class="stat-card ${stats.growthRate >= 0 ? 'card-success' : 'card-danger'}">
                        <div class="stat-icon">
                            <i class="fas fa-chart-line"></i>
                        </div>
                        <div class="stat-content">
                            <h3 class="stat-value ${stats.growthRate >= 0 ? 'text-success' : 'text-danger'}">
                                ${stats.growthRate >= 0 ? '+' : ''}${stats.growthRate}%
                            </h3>
                            <p class="stat-label">Pertumbuhan Tahunan</p>
                        </div>
                    </div>
                </div>
                
                <!-- Highlights -->
                <div class="product-highlights">
                    <div class="highlight-card highlight-warning">
                        <div class="highlight-header">
                            <i class="fas fa-crown"></i>
                            <h6>Tahun Terbaik</h6>
                        </div>
                        <div class="highlight-body">
                            <h4 class="highlight-title">${stats.peakYear}</h4>
                            <p class="highlight-subtitle">
                                ${formatProductNumber(stats.peakQuantity)} unit terjual
                            </p>
                            <div class="highlight-metric">
                                <small class="text-muted">
                                    <i class="fas fa-trophy me-1"></i>
                                    Puncak penjualan dalam periode analisis
                                </small>
                            </div>
                        </div>
                    </div>
                    
                    <div class="highlight-card highlight-info">
                        <div class="highlight-header">
                            <i class="fas fa-trophy"></i>
                            <h6>Rata-rata Tahunan</h6>
                        </div>
                        <div class="highlight-body">
                            <h4 class="highlight-title">
                                ${formatProductNumber(stats.avgQuantityPerYear)}
                            </h4>
                            <p class="highlight-subtitle">Unit per tahun</p>
                            <div class="highlight-metric">
                                <small class="text-muted">
                                    <i class="fas fa-chart-bar me-1"></i>
                                    Rata-rata penjualan per tahun
                                </small>
                            </div>
                        </div>
                    </div>
                    
                    <div class="highlight-card highlight-success">
                        <div class="highlight-header">
                            <i class="fas fa-chart-bar"></i>
                            <h6>Produk Unik</h6>
                        </div>
                        <div class="highlight-body">
                            <h4 class="highlight-title">
                                ${formatProductNumber(stats.totalUniqueProducts)}
                            </h4>
                            <p class="highlight-subtitle">Jenis produk berbeda</p>
                            <div class="highlight-metric">
                                <small class="text-muted">
                                    <i class="fas fa-box-open me-1"></i>
                                    Total varian produk yang terjual
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Timeline Progress -->
                <div class="timeline-section">
                    <div class="section-header">
                        <h6>
                            <i class="fas fa-timeline me-2"></i>
                            Timeline Analisis
                        </h6>
                    </div>
                    <div class="timeline-progress">
                        <div class="timeline-range">
                            <span class="range-start">${stats.startYear}</span>
                            <div class="timeline-bar">
                                <div class="timeline-fill" style="width: 100%"></div>
                            </div>
                            <span class="range-end">${stats.endYear}</span>
                        </div>
                        <div class="timeline-stats">
                            <div class="timeline-stat">
                                <small class="text-muted">Durasi</small>
                                <div class="stat-value">${totalYears} tahun</div>
                            </div>
                            <div class="timeline-stat">
                                <small class="text-muted">Rata-rata/Tahun</small>
                                <div class="stat-value">${formatProductNumber(Math.round(stats.avgQuantityPerYear))}</div>
                            </div>
                            <div class="timeline-stat">
                                <small class="text-muted">Trend</small>
                                <div class="stat-value ${stats.growthRate >= 0 ? 'text-success' : 'text-danger'}">
                                    ${stats.growthRate >= 0 ? '↑' : '↓'} ${Math.abs(stats.growthRate)}%
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Inisialisasi collapse untuk produk list
    const collapseElements = legendContainer.querySelectorAll('[data-bs-toggle="collapse"]');
    collapseElements.forEach(element => {
        element.addEventListener('click', function() {
            const icon = this.querySelector('.fa-chevron-down');
            if (icon) {
                icon.classList.toggle('fa-chevron-down');
                icon.classList.toggle('fa-chevron-up');
            }
        });
    });
}

// Tambahkan styles yang lebih spesifik dan menarik
const productYearlySalesStyles = `
    /* === PRODUCT YEARLY SALES CHART STYLES === */
    .product-yearly-legend {
        background: #f8f9ff;
        border-radius: 16px;
        padding: 25px;
        margin: 20px 0;
        border: 1px solid rgba(86, 207, 225, 0.2);
        box-shadow: 0 8px 32px rgba(86, 207, 225, 0.1);
        position: relative;
        overflow: hidden;
    }
    
    .product-yearly-legend::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: #6861CF;
        z-index: 1;
    }
    
    /* Header Styles */
    .product-legend-header {
        display: flex;
        align-items: center;
        gap: 20px;
        margin-bottom: 25px;
        padding-bottom: 20px;
        border-bottom: 2px solid rgba(86, 207, 225, 0.15);
        position: relative;
    }
    
    .header-icon {
        width: 60px;
        height: 60px;
        background: #56CFE1;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 24px;
        box-shadow: 0 6px 20px rgba(86, 207, 225, 0.3);
    }
    
    .header-content {
        flex: 1;
    }
    
    .product-legend-title {
        font-size: 1.5rem;
        font-weight: 800;
        color: #2c3e50;
        margin: 0 0 5px 0;
        background: #3b55a6;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }
    
    .product-legend-subtitle {
        color: #6c757d;
        font-size: 0.95rem;
        margin: 0;
        display: flex;
        align-items: center;
        gap: 8px;
    }
    
    .header-badge .badge {
        padding: 8px 16px;
        font-size: 0.85rem;
        font-weight: 600;
        border-radius: 50px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    .drill-badge {
        background-color: #FF9800; /* Orange */
        color: #ffffff;
    }
    
    .interactive-badge {
        background-color: #6861CF; /* Purple */
        color: #ffffff;
    }    
    
    /* Info Box Styles */
    .product-drill-info-box {
        background: rgba(95, 152, 216, 0.08);
        border-radius: 12px;
        padding: 20px;
        margin-bottom: 25px;
        border: 1px solid rgba(86, 207, 225, 0.2);
    }
    
    .info-header {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 15px;
    }
    
    .info-header i {
        color: #56CFE1;
        font-size: 1.2rem;
    }
    
    .info-header h6 {
        font-weight: 700;
        color: #2c3e50;
        margin: 0;
    }
    
    .info-body p {
        color: #495057;
        line-height: 1.6;
        margin-bottom: 10px;
    }
    
    .info-tip {
        background: rgba(255, 152, 0, 0.1);
        border-left: 4px solid #FF9800;
        padding: 12px 15px;
        border-radius: 0 8px 8px 0;
        margin-top: 10px;
    }
    
    .info-tip i {
        color: #FF9800;
        margin-right: 8px;
    }
    
    /* Stat Cards Grid */
    .product-stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        margin-bottom: 30px;
    }
    
    .stat-card {
        background: white;
        border-radius: 12px;
        padding: 20px;
        display: flex;
        align-items: center;
        gap: 15px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        transition: all 0.3s ease;
        border: 2px solid transparent;
    }
    
    .stat-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    }
    
    .card-cyan {
        border-color: #56CFE1;
        background-color: rgba(86, 207, 225, 0.05);
    }
    
    .card-purple {
        border-color: #6861CF;
        background-color: rgba(104, 97, 207, 0.05);
    }
    
    .card-orange {
        border-color: #FF9800;
        background-color: rgba(255, 152, 0, 0.05);
    }
    
    .card-green {
        border-color: #56CF96;
        background-color: rgba(86, 207, 150, 0.05);
    }
    
    .card-success {
        border-color: #28a745;
        background-color: rgba(40, 167, 69, 0.05);
        color: #ffffff; /* warna huruf putih */
    }
    
    
    .card-danger {
        border-color: #dc3545;
        background-color: rgba(220, 53, 69, 0.05);
    }    
    
    .stat-icon {
        width: 50px;
        height: 50px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 22px;
        color: white;
    }
    
    .card-cyan .stat-icon {
        background-color: #56CFE1;
    }
    
    .card-purple .stat-icon {
        background-color: #6861CF;
    }
    
    .card-orange .stat-icon {
        background-color: #FF9800;
    }
    
    .card-green .stat-icon {
        background-color: #56CF96;
    }
    
    .card-success .stat-icon {
        background-color: #28a745;
        color: #ffffff;
    }
    
    .card-danger .stat-icon {
        background-color: #dc3545;
    }
    
    
    .stat-content {
        flex: 1;
    }
    
    .stat-value {
        font-size: 1.8rem;
        font-weight: 800;
        margin: 0 0 5px 0;
        line-height: 1.2;
    }
    
    .stat-label {
        color: #6c757d;
        font-size: 0.85rem;
        margin: 0;
        font-weight: 500;
    }
    
    /* Highlight Cards */
    .product-highlights {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
        margin-bottom: 30px;
    }
    
    .highlight-card {
        background: white;
        border-radius: 12px;
        padding: 20px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        transition: all 0.3s ease;
        border-top: 4px solid transparent;
    }
    
    .highlight-card:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
    }
    
    .highlight-warning {
        border-top-color: #FF9800;
        background-color: rgba(255, 152, 0, 0.05);
    }
    
    .highlight-info {
        border-top-color: #17a2b8;
        background-color: rgba(23, 162, 184, 0.05);
    }
    
    .highlight-success {
        border-top-color: #28a745;
        background-color: rgba(40, 167, 69, 0.05);
    }    
    
    .highlight-header {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 15px;
        padding-bottom: 10px;
        border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    }
    
    .highlight-header i {
        font-size: 1.2rem;
    }
    
    .highlight-warning .highlight-header i { color: #FF9800; }
    .highlight-info .highlight-header i { color: #17a2b8; }
    .highlight-success .highlight-header i { color: #28a745; }
    
    .highlight-header h6 {
        font-weight: 700;
        color: #2c3e50;
        margin: 0;
        font-size: 1rem;
    }
    
    .highlight-title {
        font-size: 1.4rem;
        font-weight: 800;
        color: #2c3e50;
        margin: 0 0 5px 0;
    }
    
    .highlight-subtitle {
        color: #6c757d;
        font-size: 0.9rem;
        margin: 0 0 10px 0;
    }
    
    .highlight-badge .badge {
        padding: 6px 12px;
        font-size: 0.85rem;
        font-weight: 600;
        border-radius: 50px;
    }
    
    .highlight-progress {
        margin-top: 15px;
    }
    
    .highlight-progress .progress {
        height: 8px;
        border-radius: 4px;
        background-color: rgba(0, 0, 0, 0.05);
    }
    
    .highlight-metric {
        margin-top: 10px;
    }
    
    /* Product List Section */
    .product-list-section {
        background: white;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        margin-top: 20px;
    }
    
    .section-header {
        padding: 15px 20px;
        background: #f8f9ff;
        border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        transition: all 0.3s ease;
    }
    
    .section-header:hover {
        background: #f1f5ff;
    }
    
    .section-header h6 {
        font-weight: 700;
        color: #2c3e50;
        margin: 0;
        display: flex;
        align-items: center;
        gap: 8px;
    }
    
    .section-header .badge {
        font-size: 0.75rem;
        padding: 4px 8px;
    }
    
    .section-header i {
        color: #6c757d;
        transition: transform 0.3s ease;
    }
    
    .product-list {
        max-height: 300px;
        overflow-y: auto;
        padding: 10px;
    }
    
    .product-list::-webkit-scrollbar {
        width: 6px;
    }
    
    .product-list::-webkit-scrollbar-track {
        background: #f1f1f1;
        border-radius: 10px;
    }
    
    .product-list::-webkit-scrollbar-thumb {
        background: #56CFE1;
        border-radius: 10px;
    }
    
    .product-item {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 12px 15px;
        margin-bottom: 8px;
        background: white;
        border-radius: 8px;
        border-left: 4px solid #56CFE1;
        transition: all 0.3s ease;
    }
    
    .product-item:hover {
        background: rgba(86, 207, 225, 0.05);
        transform: translateX(5px);
    }
    
    .product-rank {
        flex-shrink: 0;
    }
    
    .rank-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 35px;
        height: 35px;
        background: #56CFE1;
        color: white;
        font-weight: 700;
        border-radius: 8px;
        font-size: 0.9rem;
    }
    
    .product-info {
        flex: 1;
    }
    
    .product-name {
        font-weight: 600;
        color: #2c3e50;
        margin: 0 0 5px 0;
        font-size: 0.95rem;
    }
    
    .product-stats {
        display: flex;
        gap: 15px;
    }
    
    .stat-quantity, .stat-revenue {
        font-size: 0.85rem;
        color: #6c757d;
        display: flex;
        align-items: center;
        gap: 5px;
    }
    
    .product-percentage {
        flex-shrink: 0;
    }
    
    .percentage-badge {
        padding: 4px 10px;
        background: rgba(86, 207, 225, 0.1);
        color: #56CFE1;
        border-radius: 20px;
        font-size: 0.85rem;
        font-weight: 600;
        min-width: 60px;
        text-align: center;
    }
    
    /* Timeline Section */
    .timeline-section {
        background: white;
        border-radius: 12px;
        padding: 20px;
        margin-top: 20px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
    }
    
    .timeline-progress {
        margin-top: 15px;
    }
    
    .timeline-range {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 15px;
    }
    
    .range-start, .range-end {
        color: #6c757d;
        font-size: 0.9rem;
        font-weight: 600;
        min-width: 50px;
    }
    
    .timeline-bar {
        flex: 1;
        height: 8px;
        background: rgba(86, 207, 225, 0.1);
        border-radius: 4px;
        overflow: hidden;
    }
    
    .timeline-fill {
        height: 100%;
        background-color: #56CFE1;
        border-radius: 4px;
    }
    
    .timeline-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 20px;
        text-align: center;
    }
    
    .timeline-stat {
        padding: 10px;
        background: rgba(86, 207, 225, 0.05);
        border-radius: 8px;
    }
    
    .timeline-stat small {
        display: block;
        margin-bottom: 5px;
        color: #6c757d;
    }
    
    .timeline-stat .stat-value {
        font-size: 1.2rem;
        font-weight: 700;
        color: #2c3e50;
    }
    
    /* Chart-specific styles */
    #productYearlySalesChart {
        cursor: pointer !important;
        position: relative;
    }
    
    #productYearlySalesChart canvas {
        transition: all 0.3s ease;
    }
    
    #productYearlySalesChart:hover canvas {
        transform: scale(1.01);
    }
    
    .show-instruction {
        animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
        0% { opacity: 0.7; }
        50% { opacity: 1; }
        100% { opacity: 0.7; }
    }
    
    /* Responsive Design */
    @media (max-width: 768px) {
        .product-stats-grid,
        .product-highlights {
            grid-template-columns: 1fr;
        }
        
        .product-legend-header {
            flex-direction: column;
            text-align: center;
            gap: 15px;
        }
        
        .header-content {
            text-align: center;
        }
        
        .header-badge {
            margin-top: 10px;
        }
        
        .product-yearly-legend {
            padding: 20px 15px;
        }
        
        .stat-card {
            flex-direction: column;
            text-align: center;
            padding: 15px;
        }
        
        .stat-icon {
            margin-bottom: 10px;
        }
        
        .product-stats {
            flex-direction: column;
            gap: 8px;
            align-items: flex-start;
        }
    }
    
    @media (max-width: 576px) {
        .product-yearly-legend {
            padding: 15px 10px;
        }
        
        .product-legend-title {
            font-size: 1.3rem;
        }
        
        .stat-value {
            font-size: 1.5rem;
        }
        
        .highlight-title {
            font-size: 1.2rem;
        }
        
        .product-item {
            flex-direction: column;
            text-align: center;
            gap: 10px;
        }
        
        .product-stats {
            align-items: center;
        }
    }
`;

// Tambahkan styles ke document (jika belum ada)
if (!document.querySelector('#product-yearly-sales-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'product-yearly-sales-styles';
    styleEl.textContent = productYearlySalesStyles;
    document.head.appendChild(styleEl);
}

// Simpan data produk untuk tooltip (fungsi existing)
function saveProductDataForTooltip(data) {
    window.productDrillState.yearlySales.currentProductData = data.productDetails || [];
}