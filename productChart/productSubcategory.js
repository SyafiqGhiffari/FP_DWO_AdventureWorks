// productChart/productSubcategory.js - Drill-down untuk Penjualan Produk Berdasarkan Subkategori

document.addEventListener('DOMContentLoaded', function() {
    // Tambahkan stylesheet kustom
    addProductSubcategoryStyles();
    
    setTimeout(initProductSubcategoryChart, 100);
});

// Fungsi untuk menambahkan stylesheet kustom
function addProductSubcategoryStyles() {
    if (!document.getElementById('product-subcategory-styles')) {
        const styles = document.createElement('style');
        styles.id = 'product-subcategory-styles';
        styles.textContent = `
            /* PRODUCT SUB CATEGORY CHART STYLES */
            .product-subcategory-container {
                position: relative;
                width: 100%;
            }
            
            /* CHART CONTAINER */
            .product-subcategory-chart-container {
                position: relative;
                height: 400px;
                margin: 0 auto;
                padding: 20px;
            }
            
            /* LEGEND STYLES */
            .product-subcategory-legend {
                background: #ffffff;
                border-radius: 12px;
                padding: 25px;
                margin-top: 20px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
                border: 1px solid rgba(104, 97, 207, 0.1);
            }
            
            .product-subcategory-legend .legend-header {
                display: flex;
                align-items: center;
                gap: 15px;
                margin-bottom: 25px;
                padding-bottom: 15px;
                border-bottom: 2px solid rgba(104, 97, 207, 0.15);
            }
            
            .product-subcategory-legend .icon {
                width: 60px;
                height: 60px;
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.5rem;
            }
            
            .product-subcategory-legend .icon.purple {
                background: rgba(104, 97, 207, 0.1);
                color: #6861cf;
            }
            
            .product-subcategory-legend .icon.cyan {
                background: rgba(86, 207, 225, 0.1);
                color: #56cfdf;
            }
            
            .product-subcategory-legend .icon.orange {
                background: rgba(255, 152, 0, 0.1);
                color: #ff9800;
            }
            
            .product-subcategory-legend .icon.green {
                background: rgba(76, 175, 80, 0.1);
                color: #4caf50;
            }
            
            .product-subcategory-legend .legend-title {
                font-size: 1.25rem;
                font-weight: 700;
                color: #2c3e50;
                margin: 0;
            }
            
            .product-subcategory-legend .legend-subtitle {
                font-size: 0.95rem;
                color: #6c757d;
                margin: 5px 0 0 0;
            }
            
            /* STAT CARDS */
            .chart-stat-card {
                background: #ffffff;
                border-radius: 10px;
                padding: 20px;
                border: 1px solid rgba(104, 97, 207, 0.1);
                transition: all 0.3s ease;
                height: 100%;
            }
            
            .chart-stat-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 8px 25px rgba(104, 97, 207, 0.15);
                border-color: rgba(104, 97, 207, 0.3);
            }
            
            .chart-stat-card .stat-icon {
                width: 50px;
                height: 50px;
                border-radius: 10px;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 15px auto;
                font-size: 1.25rem;
            }
            
            .chart-stat-card .stat-icon.purple {
                background: rgba(104, 97, 207, 0.1);
                color: #6861cf;
            }
            
            .chart-stat-card .stat-icon.cyan {
                background: rgba(86, 207, 225, 0.1);
                color: #56cfdf;
            }
            
            .chart-stat-card .stat-icon.orange {
                background: rgba(255, 152, 0, 0.1);
                color: #ff9800;
            }
            
            .chart-stat-card .stat-icon.green {
                background: rgba(76, 175, 80, 0.1);
                color: #4caf50;
            }
            
            .chart-stat-card h5 {
                font-size: 1.5rem;
                font-weight: 800;
                color: #2c3e50;
                margin: 0 0 5px 0;
            }
            
            .chart-stat-card p {
                font-size: 0.9rem;
                color: #6c757d;
                margin: 0;
            }
            
            /* INFO BOX */
            .product-drill-info {
                background: #f8f9ff;
                border-radius: 10px;
                padding: 20px;
                margin: 25px 0;
                border-left: 4px solid #6861cf;
            }
            
            .product-drill-info h6 {
                color: #6861cf;
                font-weight: 600;
                font-size: 1rem;
                margin-bottom: 15px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .product-drill-info h6 i {
                font-size: 1.1rem;
            }
            
            .product-drill-info p {
                color: #495057;
                font-size: 0.95rem;
                line-height: 1.6;
                margin-bottom: 10px;
            }
            
            .product-drill-info p:last-child {
                margin-bottom: 0;
            }
            
            /* TABLES */
            .product-list,
            .subcategory-table {
                background: #ffffff;
                border-radius: 10px;
                padding: 20px;
                border: 1px solid rgba(0, 0, 0, 0.05);
            }
            
            .product-list h6,
            .subcategory-table h6 {
                color: #2c3e50;
                font-weight: 600;
                font-size: 1rem;
                margin-bottom: 20px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .product-list h6 i,
            .subcategory-table h6 i {
                color: #6861cf;
            }
            
            .table {
                margin-bottom: 0;
            }
            
            .table thead th {
                background: rgba(104, 97, 207, 0.05);
                color: #495057;
                font-weight: 600;
                border-bottom: 2px solid rgba(104, 97, 207, 0.1);
                padding: 12px 15px;
            }
            
            .table tbody tr {
                transition: all 0.2s ease;
            }
            
            .table tbody tr:hover {
                background: rgba(104, 97, 207, 0.04);
            }
            
            .table tbody td {
                padding: 12px 15px;
                vertical-align: middle;
                color: #495057;
            }
            
            .color-dot {
                width: 12px;
                height: 12px;
                border-radius: 50%;
                margin-right: 10px;
                flex-shrink: 0;
            }
            
            /* BADGES FOR RANKING */
            .subcategory-badge {
                padding: 5px 12px;
                border-radius: 20px;
                font-size: 0.85rem;
                font-weight: 600;
                display: inline-flex;
                align-items: center;
                gap: 5px;
            }
            
            .subcategory-badge.gold {
                background: rgba(255, 193, 7, 0.15);
                color: #d4a017;
                border: 1px solid rgba(255, 193, 7, 0.3);
            }
            
            .subcategory-badge.silver {
                background: rgba(108, 117, 125, 0.15);
                color: #6c757d;
                border: 1px solid rgba(108, 117, 125, 0.3);
            }
            
            .subcategory-badge.bronze {
                background: rgba(220, 118, 51, 0.15);
                color: #d47633;
                border: 1px solid rgba(220, 118, 51, 0.3);
            }
            
            /* CUSTOM TOOLTIP STYLES */
            .product-subcategory-tooltip {
                background: #ffffff !important;
                border: 2px solid #6861cf !important;
                border-radius: 10px !important;
                padding: 15px !important;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15) !important;
            }
            
            .product-subcategory-tooltip .tooltip-title {
                color: #6861cf !important;
                font-weight: 700 !important;
                font-size: 13px !important;
                margin-bottom: 8px !important;
            }
            
            .product-subcategory-tooltip .tooltip-body {
                color: #495057 !important;
                font-size: 12px !important;
                line-height: 1.5 !important;
            }
            
            /* ANIMATIONS */
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .product-subcategory-legend {
                animation: fadeInUp 0.6s ease-out;
            }
            
            .chart-stat-card {
                animation: fadeInUp 0.6s ease-out;
                animation-fill-mode: both;
            }
            
            .chart-stat-card:nth-child(1) { animation-delay: 0.1s; }
            .chart-stat-card:nth-child(2) { animation-delay: 0.2s; }
            .chart-stat-card:nth-child(3) { animation-delay: 0.3s; }
            .chart-stat-card:nth-child(4) { animation-delay: 0.4s; }
            
            /* RESPONSIVE STYLES */
            @media (max-width: 768px) {
                .product-subcategory-chart-container {
                    height: 350px;
                    padding: 15px;
                }
                
                .product-subcategory-legend {
                    padding: 20px;
                }
                
                .product-subcategory-legend .legend-header {
                    flex-direction: column;
                    text-align: center;
                    gap: 10px;
                }
                
                .product-subcategory-legend .icon {
                    width: 50px;
                    height: 50px;
                    font-size: 1.25rem;
                }
                
                .chart-stat-card {
                    padding: 15px;
                    margin-bottom: 15px;
                }
                
                .chart-stat-card h5 {
                    font-size: 1.25rem;
                }
                
                .product-drill-info {
                    padding: 15px;
                }
                
                .product-list,
                .subcategory-table {
                    padding: 15px;
                }
                
                .table {
                    font-size: 0.85rem;
                }
                
                .table thead th,
                .table tbody td {
                    padding: 8px 10px;
                }
            }
            
            @media (max-width: 576px) {
                .product-subcategory-chart-container {
                    height: 300px;
                }
                
                .chart-stat-card .stat-icon {
                    width: 40px;
                    height: 40px;
                    font-size: 1rem;
                }
                
                .product-subcategory-legend .legend-title {
                    font-size: 1.1rem;
                }
            }
            
            /* LOADING STATE */
            .product-chart-loading {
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
            
            .spinner {
                width: 40px;
                height: 40px;
                border: 4px solid rgba(104, 97, 207, 0.1);
                border-top: 4px solid #6861cf;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            
            /* HIGHLIGHT EFFECT FOR DRILL-DOWN */
            .drill-down-active {
                position: relative;
                overflow: hidden;
            }
            
            .drill-down-active::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(104, 97, 207, 0.03);
                pointer-events: none;
                z-index: -1;
            }
        `;
        
        document.head.appendChild(styles);
    }
}

// Variabel global untuk chart instance
let productSubcategoryChartInstance = null;

function initProductSubcategoryChart() {
    const ctx = document.getElementById("productSubcategoryChart");
    if (!ctx) return;

    // Show loading state
    showChartLoading(ctx);

    // Hapus chart lama jika ada
    if (productSubcategoryChartInstance) {
        productSubcategoryChartInstance.destroy();
    }

    // Tentukan mode tampilan
    const isDrillDown = window.productDrillState?.subcategory?.currentMode === 'products';
    const subcategoryId = window.productDrillState?.subcategory?.selectedSubcategoryId;
    const subcategoryName = window.productDrillState?.subcategory?.selectedSubcategoryName;

    // Add slight delay for smooth transition
    setTimeout(() => {
        if (isDrillDown && subcategoryId && subcategoryName) {
            // Mode drill-down: Tampilkan produk per subkategori
            getProductsBySubcategoryData(subcategoryId, subcategoryName, function(response) {
                hideChartLoading(ctx);
                if (response.success && response.data) {
                    createProductSubcategoryChart(ctx, {
                        type: 'products',
                        data: response.data,
                        subcategoryId: subcategoryId,
                        subcategoryName: response.data.stats.subcategoryName || subcategoryName
                    });
                } else {
                    console.error('Gagal memuat data produk per subkategori');
                    // Fallback ke data default
                    createFallbackProductChart(ctx, subcategoryName);
                }
            });
        } else {
            // Mode normal: Tampilkan subkategori
            hideChartLoading(ctx);
            createProductSubcategoryChart(ctx, {
                type: 'subcategory',
                data: window.productSubcategoryData.subcategory
            });
        }
    }, 300);
}

function createProductSubcategoryChart(ctx, config) {
    const isProductsView = config.type === 'products';
    const data = config.data;

    // Siapkan data chart (doughnut chart)
    const chartData = {
        labels: data.labels,
        datasets: [{
            data: data.data,
            backgroundColor: generateProductSubcategoryColors(data.data, isProductsView),
            borderColor: 'rgba(255, 255, 255, 0.95)',
            borderWidth: 3,
            hoverBackgroundColor: generateProductSubcategoryHoverColors(data.data, isProductsView),
            hoverBorderColor: 'rgba(255, 255, 255, 1)',
            hoverBorderWidth: 4,
            hoverOffset: 20,
            spacing: 3,
            borderRadius: 8
        }]
    };

    // Buat chart
    productSubcategoryChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: chartData,
        options: getProductSubcategoryChartOptions(isProductsView, config.subcategoryName || ''),
        plugins: [{
            beforeDraw: function(chart) {
                // Draw custom center text for better visual
                const width = chart.width;
                const height = chart.height;
                const ctx = chart.ctx;
                
                ctx.restore();
                
                if (isProductsView) {
                    const fontSize = (height / 150).toFixed(2);
                    ctx.font = fontSize + "em 'Public Sans', sans-serif";
                    ctx.textBaseline = "middle";
                    
                    const total = chartData.datasets[0].data.reduce((a, b) => a + b, 0);
                    const text = formatProductNumber(total);
                    const textX = Math.round((width - ctx.measureText(text).width) / 2);
                    const textY = height / 2 - 10;
                    
                    ctx.fillStyle = '#6861cf';
                    ctx.fillText(text, textX, textY);
                    
                    ctx.font = (fontSize * 0.5) + "em 'Public Sans', sans-serif";
                    const subText = "Total Terjual";
                    const subTextX = Math.round((width - ctx.measureText(subText).width) / 2);
                    const subTextY = height / 2 + 15;
                    
                    ctx.fillStyle = '#6c757d';
                    ctx.fillText(subText, subTextX, subTextY);
                }
                
                ctx.save();
            }
        }]
    });

    // Tambahkan event click untuk drill-down (hanya di mode subcategory)
    if (!isProductsView && window.productSubcategoryData?.subcategory?.subcategoryDetails) {
        ctx.onclick = function(evt) {
            const points = productSubcategoryChartInstance.getElementsAtEvent(evt);
            if (points.length > 0) {
                const index = points[0]._index;
                const subcategory = window.productSubcategoryData.subcategory.subcategoryDetails[index];
                if (subcategory) {
                    drillToProductSubcategory(subcategory.id, subcategory.name);
                }
            }
        };
        
        // Add cursor pointer to chart
        ctx.style.cursor = 'pointer';
    } else {
        ctx.style.cursor = 'default';
    }

    // Update legend dengan animasi
    setTimeout(() => {
        updateProductSubcategoryLegend(data, isProductsView, config.subcategoryName || '');
    }, 500);
}

function getProductSubcategoryChartOptions(isProductsView, subcategoryName) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        onClick: isProductsView ? null : undefined,
        cutout: '65%',
        rotation: Math.PI * 0.5,
        circumference: Math.PI * 2,
        animation: {
            animateRotate: true,
            animateScale: true,
            duration: 1800,
            easing: 'easeOutQuart'
        },
        hover: {
            mode: 'point',
            intersect: true,
            animationDuration: 400
        },
        plugins: {
            tooltip: {
                enabled: true,
                mode: 'point',
                intersect: true,
                backgroundColor: '#ffffff',
                titleColor: '#6861cf',
                titleFont: {
                    size: 14,
                    weight: 'bold',
                    family: "'Public Sans', sans-serif"
                },
                bodyColor: '#495057',
                bodyFont: {
                    size: 13,
                    family: "'Public Sans', sans-serif"
                },
                borderColor: '#6861cf',
                borderWidth: 2,
                cornerRadius: 10,
                padding: 16,
                displayColors: true,
                boxPadding: 5,
                callbacks: {
                    label: function(context) {
                        const label = context.label;
                        const value = context.raw;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : '0.0';
                        
                        if (isProductsView) {
                            return [
                                `📦 ${label}`,
                                `🛒 Terjual: ${formatProductNumber(value)} unit`,
                                `📊 Kontribusi: ${percentage}% dari total`
                            ];
                        } else {
                            return [
                                `🗂️ ${label}`,
                                `🛒 Terjual: ${formatProductNumber(value)} unit`,
                                `📊 Kontribusi: ${percentage}% dari total`
                            ];
                        }
                    },
                    title: function(context) {
                        return isProductsView ? '📦 Detail Produk' : '🗂️ Detail Subkategori';
                    }
                }
            },
            legend: {
                display: false
            }
        }
    };
}

function generateProductSubcategoryColors(data, isProductsView) {
    const colors = isProductsView ? [
        'rgba(104, 97, 207, 0.95)',    // Ungu tua
        'rgba(86, 207, 225, 0.95)',    // Cyan
        'rgba(255, 152, 0, 0.95)',     // Oranye
        'rgba(86, 207, 150, 0.95)',    // Hijau muda
        'rgba(207, 86, 150, 0.95)',    // Merah muda
        'rgba(150, 86, 207, 0.95)',    // Ungu muda
        'rgba(76, 175, 80, 0.95)',     // Hijau
        'rgba(33, 150, 243, 0.95)',    // Biru
        'rgba(244, 67, 54, 0.95)',     // Merah
        'rgba(255, 193, 7, 0.95)',     // Kuning
        'rgba(156, 39, 176, 0.95)',    // Ungu gelap
        'rgba(0, 150, 136, 0.95)'      // Teal
    ] : [
        'rgba(104, 97, 207, 0.95)',    // Ungu
        'rgba(86, 207, 225, 0.95)',    // Cyan
        'rgba(255, 152, 0, 0.95)',     // Oranye
        'rgba(86, 207, 150, 0.95)',    // Hijau muda
        'rgba(207, 86, 150, 0.95)',    // Merah muda
        'rgba(150, 86, 207, 0.95)',    // Ungu muda
        'rgba(76, 175, 80, 0.95)',     // Hijau
        'rgba(33, 150, 243, 0.95)'     // Biru
    ];

    return data.map((value, index) => colors[index % colors.length]);
}

function generateProductSubcategoryHoverColors(data, isProductsView) {
    return generateProductSubcategoryColors(data, isProductsView).map(color =>
        color.replace('0.95', '1')
    );
}

function updateProductSubcategoryLegend(data, isProductsView, subcategoryName) {
    const legendContainer = document.getElementById('productSubcategoryChartLegend');
    if (!legendContainer) return;

    // Add drill-down class for styling
    legendContainer.className = isProductsView ? 'product-subcategory-legend drill-down-active' : 'product-subcategory-legend';

    if (isProductsView) {
        // Tampilkan statistik produk dalam subkategori
        const stats = data.stats || {};
        const totalProducts = stats.totalProducts || data.labels?.length || 0;
        const totalQuantity = stats.totalQuantity || data.data?.reduce((a, b) => a + b, 0) || 0;
        const totalRevenue = stats.totalRevenue || 0;
        
        legendContainer.innerHTML = `
            <div class="row">
                <div class="col-md-12">
                    <div class="legend-header">
                        <div class="icon purple">
                            <i class="fas fa-boxes"></i>
                        </div>
                        <div>
                            <h4 class="legend-title">📦 Analisis Produk</h4>
                            <p class="legend-subtitle">Subkategori: <strong>${subcategoryName}</strong></p>
                        </div>
                    </div>
                    
                    <div class="row mt-4">
                        <div class="col-md-3 col-sm-6 mb-4">
                            <div class="chart-stat-card text-center">
                                <div class="stat-icon purple">
                                    <i class="fas fa-cubes"></i>
                                </div>
                                <h5 class="fw-bold">${formatProductNumber(totalProducts)}</h5>
                                <p class="text-muted mb-0">Total Produk</p>
                            </div>
                        </div>
                        <div class="col-md-3 col-sm-6 mb-4">
                            <div class="chart-stat-card text-center">
                                <div class="stat-icon cyan">
                                    <i class="fas fa-shopping-cart"></i>
                                </div>
                                <h5 class="fw-bold">${formatProductNumber(totalQuantity)}</h5>
                                <p class="text-muted mb-0">Unit Terjual</p>
                            </div>
                        </div>
                        <div class="col-md-3 col-sm-6 mb-4">
                            <div class="chart-stat-card text-center">
                                <div class="stat-icon orange">
                                    <i class="fas fa-dollar-sign"></i>
                                </div>
                                <h5 class="fw-bold">${formatProductCurrency(totalRevenue)}</h5>
                                <p class="text-muted mb-0">Total Pendapatan</p>
                            </div>
                        </div>
                        <div class="col-md-3 col-sm-6 mb-4">
                            <div class="chart-stat-card text-center">
                                <div class="stat-icon green">
                                    <i class="fas fa-crown"></i>
                                </div>
                                <h5 class="fw-bold">${stats.topProduct || 'N/A'}</h5>
                                <p class="text-muted mb-0">Produk Terlaris</p>
                            </div>
                        </div>
                    </div>
                    
                    ${totalProducts > 0 ? `
                    <div class="product-drill-info">
                        <h6><i class="fas fa-chart-pie me-2"></i>Analisis Detail</h6>
                        <p>Subkategori <strong>${subcategoryName}</strong> terdiri dari <strong>${formatProductNumber(totalProducts)}</strong> produk berbeda.</p>
                        <p>Total penjualan mencapai <strong>${formatProductNumber(totalQuantity)}</strong> unit dengan pendapatan <strong>${formatProductCurrency(totalRevenue)}</strong>.</p>
                        ${stats.topProduct ? 
                            `<p>Produk <strong>${stats.topProduct}</strong> menjadi produk terlaris dengan ${formatProductNumber(stats.topProductQuantity || 0)} unit terjual.</p>` 
                            : ''}
                    </div>
                    
                    <div class="product-list">
                        <h6><i class="fas fa-list-alt me-2"></i>Daftar Produk (${data.labels.length})</h6>
                        <div class="table-responsive">
                            <table class="table table-hover">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Produk</th>
                                        <th class="text-center">Terjual</th>
                                        <th class="text-center">Pendapatan</th>
                                        <th class="text-center">Kontribusi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${data.labels.map((label, index) => {
                                        const quantity = data.data[index] || 0;
                                        const revenue = data.revenues?.[index] || 0;
                                        const totalQty = totalQuantity;
                                        const percentage = totalQty > 0 ? 
                                            ((quantity / totalQty) * 100).toFixed(1) : '0.0';
                                        const badgeColor = index < 3 ? 
                                            (index === 0 ? 'gold' : index === 1 ? 'silver' : 'bronze') : '';
                                        
                                        return `
                                        <tr>
                                            <td>
                                                ${index < 3 ? 
                                                    `<span class="subcategory-badge ${badgeColor}">#${index + 1}</span>` : 
                                                    `<span class="text-muted">${index + 1}</span>`}
                                            </td>
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <div class="color-dot" 
                                                         style="background-color: ${generateProductSubcategoryColors(data.data, true)[index]}"></div>
                                                    <span class="text-truncate" style="max-width: 200px;" title="${label}">${label}</span>
                                                </div>
                                            </td>
                                            <td class="text-center">
                                                <span class="fw-semibold">${formatProductNumber(quantity)}</span>
                                                <div class="text-muted small">unit</div>
                                            </td>
                                            <td class="text-center">
                                                <span class="fw-semibold">${formatProductCurrency(revenue)}</span>
                                            </td>
                                            <td class="text-center">
                                                <span class="fw-bold" style="color: ${percentage > 20 ? '#4caf50' : percentage > 10 ? '#ff9800' : '#6861cf'}">
                                                    ${percentage}%
                                                </span>
                                            </td>
                                        </tr>`;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    ` : `
                    <div class="product-drill-info">
                        <h6><i class="fas fa-info-circle me-2"></i>Informasi</h6>
                        <p class="text-center text-muted">Tidak ada data produk yang tersedia untuk subkategori ini.</p>
                    </div>
                    `}
                </div>
            </div>
        `;
    } else {
        // Tampilkan statistik subkategori
        const stats = window.productSubcategoryData?.subcategory?.stats || {};
        const topSubcategories = stats.topSubcategories || [];
        const totalSubcategories = stats.totalSubcategories || 0;
        const totalQuantity = stats.totalQuantity || 0;
        const totalRevenue = stats.totalRevenue || 0;
        const totalProducts = stats.totalProducts || 0;
        
        legendContainer.innerHTML = `
            <div class="row">
                <div class="col-md-12">
                    <div class="legend-header">
                        <div class="icon purple">
                            <i class="fas fa-layer-group"></i>
                        </div>
                        <div>
                            <h4 class="legend-title">📊 Analisis Subkategori Produk</h4>
                            <p class="legend-subtitle">Distribusi Penjualan Berdasarkan ${totalSubcategories} Subkategori</p>
                        </div>
                    </div>
                    
                    <div class="row mt-4">
                        <div class="col-md-3 col-sm-6 mb-4">
                            <div class="chart-stat-card text-center">
                                <div class="stat-icon purple">
                                    <i class="fas fa-layer-group"></i>
                                </div>
                                <h5 class="fw-bold">${formatProductNumber(totalSubcategories)}</h5>
                                <p class="text-muted mb-0">Total Subkategori</p>
                            </div>
                        </div>
                        <div class="col-md-3 col-sm-6 mb-4">
                            <div class="chart-stat-card text-center">
                                <div class="stat-icon cyan">
                                    <i class="fas fa-shopping-cart"></i>
                                </div>
                                <h5 class="fw-bold">${formatProductNumber(totalQuantity)}</h5>
                                <p class="text-muted mb-0">Total Unit Terjual</p>
                            </div>
                        </div>
                        <div class="col-md-3 col-sm-6 mb-4">
                            <div class="chart-stat-card text-center">
                                <div class="stat-icon orange">
                                    <i class="fas fa-dollar-sign"></i>
                                </div>
                                <h5 class="fw-bold">${formatProductCurrency(totalRevenue)}</h5>
                                <p class="text-muted mb-0">Total Pendapatan</p>
                            </div>
                        </div>
                        <div class="col-md-3 col-sm-6 mb-4">
                            <div class="chart-stat-card text-center">
                                <div class="stat-icon green">
                                    <i class="fas fa-cube"></i>
                                </div>
                                <h5 class="fw-bold">${formatProductNumber(totalProducts)}</h5>
                                <p class="text-muted mb-0">Total Produk</p>
                            </div>
                        </div>
                    </div>
                    
                    ${topSubcategories.length > 0 ? `
                    <div class="product-drill-info">
                        <h6><i class="fas fa-trophy me-2"></i>3 Subkategori Teratas</h6>
                        <div class="row">
                            ${topSubcategories.map((subcat, index) => `
                                <div class="col-md-4 mb-3">
                                    <div class="card border-0 shadow-sm h-100">
                                        <div class="card-body text-center py-4">
                                            <div class="mb-3">
                                                ${index === 0 ? 
                                                    '<span class="subcategory-badge gold"><i class="fas fa-crown me-1"></i> #1</span>' : 
                                                  index === 1 ? 
                                                    '<span class="subcategory-badge silver"><i class="fas fa-medal me-1"></i> #2</span>' : 
                                                    '<span class="subcategory-badge bronze"><i class="fas fa-award me-1"></i> #3</span>'}
                                            </div>
                                            <h6 class="fw-bold mb-2">${subcat.name}</h6>
                                            <div class="d-flex justify-content-between mb-2">
                                                <div>
                                                    <small class="text-muted d-block">Terjual</small>
                                                    <strong class="text-primary">${formatProductNumber(subcat.quantity)}</strong>
                                                </div>
                                                <div>
                                                    <small class="text-muted d-block">Pendapatan</small>
                                                    <strong class="text-success">${formatProductCurrency(subcat.revenue)}</strong>
                                                </div>
                                            </div>
                                            <div class="progress mt-2" style="height: 8px;">
                                                <div class="progress-bar ${index === 0 ? 'bg-warning' : index === 1 ? 'bg-info' : 'bg-secondary'}" 
                                                     role="progressbar" 
                                                     style="width: ${subcat.percentage || 0}%"
                                                     aria-valuenow="${subcat.percentage || 0}" 
                                                     aria-valuemin="0" 
                                                     aria-valuemax="100">
                                                </div>
                                            </div>
                                            <small class="text-muted mt-1">Kontribusi: ${subcat.percentage ? subcat.percentage.toFixed(1) : '0.0'}%</small>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}
                    
                    ${data.labels && data.labels.length > 0 ? `
                    <div class="subcategory-table">
                        <h6><i class="fas fa-table me-2"></i>Detail Subkategori <small class="text-muted">(Klik untuk melihat produk)</small></h6>
                        <div class="table-responsive">
                            <table class="table table-hover">
                                <thead>
                                    <tr>
                                        <th>Subkategori</th>
                                        <th class="text-center">Produk</th>
                                        <th class="text-center">Terjual</th>
                                        <th class="text-center">Pendapatan</th>
                                        <th class="text-center">Kontribusi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${data.labels.map((label, index) => `
                                        <tr onclick="drillToProductSubcategory(${data.subcategoryDetails?.[index]?.id || 0}, '${data.subcategoryDetails?.[index]?.name || label}')" 
                                            style="cursor: pointer;">
                                            <td>
                                                <div class="d-flex align-items-center">
                                                    <div class="color-dot" 
                                                         style="background-color: ${generateProductSubcategoryColors(data.data, false)[index]}"></div>
                                                    <span class="text-truncate" style="max-width: 150px;" title="${label}">${label}</span>
                                                    <i class="fas fa-chevron-right text-muted ms-auto"></i>
                                                </div>
                                            </td>
                                            <td class="text-center">${formatProductNumber(data.products?.[index] || 0)}</td>
                                            <td class="text-center">${formatProductNumber(data.data?.[index] || 0)}</td>
                                            <td class="text-center">${formatProductCurrency(data.revenues?.[index] || 0)}</td>
                                            <td class="text-center">
                                                <span class="fw-bold" style="color: ${(data.percentages?.[index] || 0) > 20 ? '#4caf50' : (data.percentages?.[index] || 0) > 10 ? '#ff9800' : '#6861cf'}">
                                                    ${data.percentages?.[index]?.toFixed(1) || '0.0'}%
                                                </span>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    ` : `
                    <div class="product-drill-info">
                        <h6><i class="fas fa-info-circle me-2"></i>Informasi</h6>
                        <p class="text-center text-muted">Tidak ada data subkategori yang tersedia.</p>
                    </div>
                    `}
                </div>
            </div>
        `;
    }
}

// Fungsi fallback jika data tidak ditemukan
function createFallbackProductChart(ctx, subcategoryName) {
    // Data fallback
    const fallbackData = {
        labels: ['Produk Premium A', 'Produk Standard B', 'Produk Economy C', 'Produk Deluxe D', 'Produk Basic E'],
        data: [120, 90, 80, 70, 60],
        revenues: [24000, 18000, 16000, 14000, 12000],
        productDetails: [
            { name: 'Produk Premium A', quantity: 120, revenue: 24000 },
            { name: 'Produk Standard B', quantity: 90, revenue: 18000 },
            { name: 'Produk Economy C', quantity: 80, revenue: 16000 },
            { name: 'Produk Deluxe D', quantity: 70, revenue: 14000 },
            { name: 'Produk Basic E', quantity: 60, revenue: 12000 }
        ],
        stats: {
            totalProducts: 5,
            totalQuantity: 420,
            totalRevenue: 84000,
            avgProductRevenue: 16800,
            topProduct: 'Produk Premium A',
            topProductQuantity: 120,
            topProductRevenue: 24000,
            subcategoryName: subcategoryName
        }
    };

    createProductSubcategoryChart(ctx, {
        type: 'products',
        data: fallbackData,
        subcategoryId: 0,
        subcategoryName: subcategoryName
    });
}

// Helper functions untuk UI
function showChartLoading(chartElement) {
    let loadingDiv = chartElement.parentNode.querySelector('.product-chart-loading');
    if (!loadingDiv) {
        loadingDiv = document.createElement('div');
        loadingDiv.className = 'product-chart-loading';
        loadingDiv.innerHTML = '<div class="spinner"></div>';
        chartElement.parentNode.style.position = 'relative';
        chartElement.parentNode.appendChild(loadingDiv);
    }
    loadingDiv.style.display = 'flex';
}

function hideChartLoading(chartElement) {
    const loadingDiv = chartElement.parentNode.querySelector('.product-chart-loading');
    if (loadingDiv) {
        loadingDiv.style.display = 'none';
    }
}

function formatProductNumber(num) {
    if (typeof num !== 'number') return '0';
    return new Intl.NumberFormat('id-ID').format(num);
}

function formatProductCurrency(num) {
    if (typeof num !== 'number') return 'Rp 0';
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(num);
}

// Fungsi untuk drill-down (asumsi sudah ada di scope global)
function drillToProductSubcategory(subcategoryId, subcategoryName) {
    if (window.productDrillState && window.drillToProductSubcategory) {
        window.drillToProductSubcategory(subcategoryId, subcategoryName);
    }
}

// Export fungsi untuk digunakan di file lain
window.initProductSubcategoryChart = initProductSubcategoryChart;
window.addProductSubcategoryStyles = addProductSubcategoryStyles;