// orderCountCustomer.js - Customer Order Chart with Drill-down and Cross-filtering

document.addEventListener('DOMContentLoaded', function () {
    initOrderCountCustomerChart();
});

// Variabel global untuk menyimpan instance chart
let orderCountChart = null;

function initOrderCountCustomerChart() {
    const ctx = document.getElementById("orderCountCustomerChart");
    if (!ctx) return;

    // Destroy existing chart
    if (orderCountChart) {
        orderCountChart.destroy();
    }

    const isDrillDown = window.drillState.orderChart.currentMode === 'product';
    const isFiltered = window.crossFilterState.activeFilter === 'customer';
    
    if (isDrillDown) {
        // Load product data via AJAX
        getProductsByCustomerData(window.drillState.orderChart.selectedCustomerId, function(productData) {
            createOrderChart(ctx, {
                type: 'product',
                data: productData,
                customerName: window.drillState.orderChart.selectedCustomerName,
                isFiltered: isFiltered
            });
        });
    } else {
        // Show customer data
        createOrderChart(ctx, {
            type: 'customer',
            data: window.orderChartData.customer,
            isFiltered: isFiltered
        });
    }
}

function createOrderChart(ctx, config) {
    const isProductView = config.type === 'product';
    const data = config.data;
    const isFiltered = config.isFiltered;
    const customerName = config.customerName;
    
    const chartData = {
        labels: data.labels,
        datasets: [{
            label: isProductView ? 
                `Produk yang Dibeli (${customerName})${isFiltered ? ' (Filtered)' : ''}` : 
                `Jumlah Pesanan${isFiltered ? ' (Filtered)' : ''}`,
            backgroundColor: generateOrderColors(data.data, isProductView, isFiltered),
            borderColor: generateOrderBorderColors(data.data, isProductView, isFiltered),
            borderWidth: isFiltered ? 2 : 1,
            borderRadius: 8,
            borderSkipped: false,
            hoverBackgroundColor: generateOrderHoverColors(data.data, isProductView, isFiltered),
            hoverBorderColor: 'rgba(255, 255, 255, 0.9)',
            hoverBorderWidth: isFiltered ? 3 : 2,
            barPercentage: 0.85,
            categoryPercentage: 0.9,
            data: data.data
        }]
    };

    orderCountChart = new Chart(ctx, {
        type: "horizontalBar",
        data: chartData,
        options: getOrderChartOptions(isProductView, customerName, isFiltered)
    });

    // Add click event untuk cross-filtering (Ctrl+Klik) dan drill-down
    ctx.onclick = function(evt) {
        const points = orderCountChart.getElementsAtEvent(evt);
        if (points.length > 0) {
            const index = points[0]._index;
            
            if (window.ctrlPressed) {
                // Ctrl+Klik untuk cross-filtering berdasarkan customer
                if (!isProductView && window.orderChartData.customer.customerDetails) {
                    const customer = window.orderChartData.customer.customerDetails[index];
                    applyCustomerFilter(customer.id, customer.name);
                }
            } else if (!isProductView && window.orderChartData.customer.customerDetails) {
                // Klik normal untuk drill-down ke produk
                const customer = window.orderChartData.customer.customerDetails[index];
                
                window.drillState.orderChart.currentMode = 'product';
                window.drillState.orderChart.selectedCustomerId = customer.id;
                window.drillState.orderChart.selectedCustomerName = customer.name;
                
                // Update UI
                document.getElementById('orderChartTitle').textContent = `Produk yang Dibeli oleh ${customer.name}`;
                document.getElementById('orderChartSubtitle').textContent = `Visualisasi yang menunjukkan produk apa saja yang dibeli oleh ${customer.name}.`;
                document.getElementById('orderChartBackBtn').style.display = 'block';
                
                // Reload chart dengan product data
                initOrderCountCustomerChart();
            }
        }
    };
}

function generateOrderColors(data, isProductView, isFiltered) {
    if (!data || data.length === 0) return [];
    
    let colors;
    if (isFiltered) {
        colors = isProductView ? [
            'rgba(76, 175, 80, 0.8)',   // Green
            'rgba(33, 150, 243, 0.8)',  // Blue
            'rgba(156, 39, 176, 0.8)',  // Purple
            'rgba(255, 152, 0, 0.8)',   // Orange
            'rgba(244, 67, 54, 0.8)',   // Red
            'rgba(0, 188, 212, 0.8)',   // Cyan
            'rgba(121, 85, 72, 0.8)',   // Brown
            'rgba(96, 125, 139, 0.8)'   // Blue Grey
        ] : [
            'rgba(76, 175, 80, 0.8)',   // Green
            'rgba(33, 150, 243, 0.8)',  // Blue
            'rgba(156, 39, 176, 0.8)',  // Purple
            'rgba(255, 152, 0, 0.8)',   // Orange
            'rgba(244, 67, 54, 0.8)',   // Red
            'rgba(0, 188, 212, 0.8)',   // Cyan
            'rgba(255, 193, 7, 0.8)',   // Yellow
            'rgba(121, 85, 72, 0.8)',   // Brown
            'rgba(96, 125, 139, 0.8)',  // Blue Grey
            'rgba(233, 30, 99, 0.8)'    // Pink
        ];
    } else {
        colors = isProductView ? [
            'rgba(255, 107, 139, 0.8)',
            'rgba(255, 159, 67, 0.8)',
            'rgba(75, 192, 192, 0.8)',
            'rgba(153, 102, 255, 0.8)',
            'rgba(255, 99, 132, 0.8)',
            'rgba(54, 162, 235, 0.8)',
            'rgba(255, 206, 86, 0.8)',
            'rgba(199, 199, 199, 0.8)'
        ] : [
            'rgba(104, 97, 207, 0.8)',
            'rgba(255, 107, 139, 0.8)',
            'rgba(255, 159, 67, 0.8)',
            'rgba(75, 192, 192, 0.8)',
            'rgba(153, 102, 255, 0.8)',
            'rgba(255, 99, 132, 0.8)',
            'rgba(54, 162, 235, 0.8)',
            'rgba(255, 206, 86, 0.8)',
            'rgba(199, 199, 199, 0.8)',
            'rgba(102, 187, 106, 0.8)'
        ];
    }
    
    return data.map((value, index) => colors[index % colors.length]);
}

function generateOrderBorderColors(data, isProductView, isFiltered) {
    return generateOrderColors(data, isProductView, isFiltered).map(color => 
        color.replace('0.8', '1')
    );
}

function generateOrderHoverColors(data, isProductView, isFiltered) {
    return generateOrderColors(data, isProductView, isFiltered).map(color => 
        color.replace('0.8', '0.95')
    );
}

function getOrderChartOptions(isProductView, customerName, isFiltered) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 1000,
            easing: 'easeOutBack'
        },
        hover: {
            mode: 'dataset',
            intersect: true,
            animationDuration: 400
        },
        tooltips: {
            mode: "index",
            intersect: true,
            backgroundColor: isFiltered ? 'rgba(76, 175, 80, 0.9)' : 'rgba(0, 0, 0, 0.85)',
            titleFontColor: '#fff',
            titleFontSize: 14,
            titleFontStyle: 'bold',
            bodyFontColor: '#fff',
            bodyFontSize: 13,
            borderColor: isFiltered ? '#81c784' : 'rgba(255, 255, 255, 0.2)',
            borderWidth: 1,
            cornerRadius: 8,
            padding: 14,
            displayColors: true,
            xPadding: 14,
            yPadding: 12,
            caretSize: 8,
            callbacks: {
                label: function (tooltipItem, data) {
                    const value = tooltipItem.xLabel;
                    const label = isProductView ? 'Jumlah Pembelian' : 'Jumlah Pesanan';
                    const prefix = isFiltered ? '📌 ' : '';
                    return prefix + `${label}: ${value.toLocaleString('id-ID')}`;
                },
                title: function(tooltipItems, data) {
                    const prefix = isFiltered ? '🎯 ' : '';
                    return isProductView ? 
                        prefix + `📦 Produk: ${data.labels[tooltipItems[0].index]}` :
                        prefix + `🙍‍♂️ Customer: ${data.labels[tooltipItems[0].index]}`;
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
                ticks: {
                    beginAtZero: true,
                    fontColor: "#666",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 12,
                    padding: 8,
                    callback: function (value) {
                        return value.toLocaleString('id-ID');
                    }
                },
                gridLines: {
                    display: true,
                    drawBorder: true,
                    borderDash: [3, 3],
                    color: isFiltered ? 'rgba(76, 175, 80, 0.1)' : 'rgba(104, 97, 207, 0.1)',
                    zeroLineColor: isFiltered ? 'rgba(76, 175, 80, 0.3)' : 'rgba(104, 97, 207, 0.3)',
                    zeroLineWidth: 2,
                    drawTicks: true,
                    tickMarkLength: 6
                },
                scaleLabel: {
                    display: true,
                    labelString: isProductView ? 'Jumlah Pembelian' : 'Jumlah Pesanan',
                    fontColor: '#333',
                    fontSize: 14,
                    fontStyle: 'bold',
                    padding: { top: 5, bottom: 10 }
                }
            }],
            yAxes: [{
                ticks: {
                    fontColor: "#333",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: isProductView ? 11 : 12,
                    padding: 10,
                    callback: function(value, index) {
                        const maxLength = isProductView ? 35 : 40;
                        let label = value;
                        if (label.length > maxLength) {
                            label = label.substring(0, maxLength - 3) + '...';
                        }
                        
                        // Tambahkan indicator untuk item yang difilter
                        if (isFiltered && window.crossFilterState.customerId) {
                            const customerDetails = window.orderChartData.customer.customerDetails;
                            if (customerDetails && customerDetails[index] && 
                                customerDetails[index].id === window.crossFilterState.customerId) {
                                return `🎯 ${label}`;
                            }
                        }
                        return label;
                    }
                },
                gridLines: {
                    display: true,
                    drawBorder: false,
                    color: isFiltered ? 'rgba(76, 175, 80, 0.05)' : 'rgba(0, 0, 0, 0.05)',
                    drawTicks: true,
                    tickMarkLength: 8,
                    lineWidth: 1
                },
                scaleLabel: {
                    display: true,
                    labelString: isProductView ? 'Produk' : 'Customer',
                    fontColor: '#333',
                    fontSize: 14,
                    fontStyle: 'bold',
                    padding: { top: 10, bottom: 5 }
                }
            }]
        },
        legend: {
            display: false
        }
    };
}

// Fungsi untuk reset chart ke view customer
function resetOrderChart() {
    window.drillState.orderChart.currentMode = 'customer';
    window.drillState.orderChart.selectedCustomerId = null;
    window.drillState.orderChart.selectedCustomerName = null;
    
    // Update UI
    document.getElementById('orderChartTitle').textContent = 'Jumlah Pesanan (Order Count) 10 Customers Teratas';
    document.getElementById('orderChartSubtitle').textContent = 'Visualisasi Yang Menunjukkan Jumlah Pesanan (Order Count) 10 Customers Teratas. Data Ini Membantu Mengidentifikasi Frekuensi Pembelian dari Setiap Customer.';
    document.getElementById('orderChartBackBtn').style.display = 'none';
    
    // Reload chart
    initOrderCountCustomerChart();
}

// Styling CSS untuk order chart
const orderChartStyles = `
    .order-chart-container {
        position: relative;
        overflow: hidden;
    }
    
    .order-chart-container.filtered {
        border: 2px solid #4CAF50;
        border-radius: 10px;
        padding: 15px;
        background: linear-gradient(135deg, rgba(76, 175, 80, 0.05), rgba(76, 175, 80, 0.1));
        box-shadow: 0 5px 20px rgba(76, 175, 80, 0.1);
    }
    
    .customer-bar-chart {
        cursor: pointer;
    }
    
    .customer-bar-chart .chart-bar:hover {
        filter: brightness(1.2);
        transform: translateY(-5px);
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(104, 97, 207, 0.3);
    }
    
    .filtered-bar {
        animation: glow-bar 2s infinite;
    }
    
    @keyframes glow-bar {
        0% { box-shadow: 0 0 5px rgba(76, 175, 80, 0.5); }
        50% { box-shadow: 0 0 20px rgba(76, 175, 80, 0.8); }
        100% { box-shadow: 0 0 5px rgba(76, 175, 80, 0.5); }
    }
    
    .product-bar-chart .chart-bar {
        background: linear-gradient(90deg, 
            rgba(255, 107, 139, 0.1) 0%, 
            rgba(255, 107, 139, 0.3) 30%, 
            rgba(255, 107, 139, 0.6) 70%, 
            rgba(255, 107, 139, 0.8) 100%) !important;
        border-left: 4px solid #ff6b8b;
    }
    
    .chart-filter-indicator {
        position: absolute;
        top: 10px;
        right: 10px;
        background: linear-gradient(135deg, #4CAF50, #66BB6A);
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
    
    .chart-drill-info {
        background: linear-gradient(135deg, rgba(104, 97, 207, 0.1), rgba(255, 107, 139, 0.1));
        border-radius: 10px;
        padding: 15px;
        margin: 15px 0;
        border-left: 4px solid #6861cf;
    }
    
    .cross-filter-notification {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4CAF50, #66BB6A);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.5s ease;
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    .cross-filter-notification button {
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        padding: 4px 8px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.8rem;
    }
    
    .cross-filter-notification button:hover {
        background: rgba(255, 255, 255, 0.3);
    }
`;

// Tambahkan styles ke document
if (!document.querySelector('#order-chart-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'order-chart-styles';
    styleEl.textContent = orderChartStyles;
    document.head.appendChild(styleEl);
}

// Tambahkan indicator filter jika ada
document.addEventListener('DOMContentLoaded', function() {
    const chartContainer = document.querySelector('#orderCountCustomerChart').closest('.chart-container');
    if (chartContainer && window.crossFilterState.activeFilter === 'customer') {
        const indicator = document.createElement('div');
        indicator.className = 'chart-filter-indicator';
        indicator.innerHTML = '<i class="fas fa-filter"></i> Filter: Customer';
        chartContainer.style.position = 'relative';
        chartContainer.appendChild(indicator);
        
        // Tambahkan class filtered ke chart container
        chartContainer.classList.add('filtered');
    }
});