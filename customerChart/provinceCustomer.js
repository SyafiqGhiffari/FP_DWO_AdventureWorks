// provinceCustomer.js - Province/City Distribution Chart with Drill-down and Cross-filtering

document.addEventListener('DOMContentLoaded', function () {
    initProvinceCustomerChart();
});

// Variabel global untuk menyimpan instance chart
let provinceDistributionChart = null;

function initProvinceCustomerChart() {
    const ctx = document.getElementById("provinceCustomerChart");
    if (!ctx) return;

    // Destroy existing chart
    if (provinceDistributionChart) {
        provinceDistributionChart.destroy();
    }

    const isDrillDown = window.drillState.provinceChart.currentMode === 'city';
    const isFiltered = window.crossFilterState.activeFilter === 'province';
    
    if (isDrillDown) {
        // Load city data via AJAX
        getCityByProvinceData(window.drillState.provinceChart.selectedProvinceId, function(cityData) {
            createProvinceChart(ctx, {
                type: 'city',
                data: cityData,
                provinceName: window.drillState.provinceChart.selectedProvinceName,
                isFiltered: isFiltered
            });
        });
    } else {
        // Show province data
        createProvinceChart(ctx, {
            type: 'province',
            data: window.provinceChartData.province,
            isFiltered: isFiltered
        });
    }
}

function createProvinceChart(ctx, config) {
    const isCityView = config.type === 'city';
    const data = config.data;
    const isFiltered = config.isFiltered;
    const provinceName = config.provinceName;
    
    const chartData = {
        labels: data.labels,
        datasets: [{
            label: isCityView ? 
                `Customers per City (${provinceName})${isFiltered ? ' (Filtered)' : ''}` : 
                `Jumlah Customers${isFiltered ? ' (Filtered)' : ''}`,
            backgroundColor: generateProvinceColors(data.data, isCityView, isFiltered),
            borderColor: generateProvinceBorderColors(data.data, isCityView, isFiltered),
            borderWidth: isFiltered ? 3 : 2,
            borderRadius: 8,
            borderSkipped: false,
            hoverBackgroundColor: generateProvinceHoverColors(data.data, isCityView, isFiltered),
            hoverBorderColor: 'rgba(255, 255, 255, 0.9)',
            hoverBorderWidth: isFiltered ? 4 : 3,
            data: data.data,
            barPercentage: isCityView ? 0.8 : 0.7,
            categoryPercentage: isCityView ? 0.9 : 0.8
        }]
    };

    provinceDistributionChart = new Chart(ctx, {
        type: "bar",
        data: chartData,
        options: getProvinceChartOptions(isCityView, provinceName, isFiltered)
    });

    // Add click event untuk cross-filtering (Ctrl+Klik) dan drill-down
    ctx.onclick = function(evt) {
        const points = provinceDistributionChart.getElementsAtEvent(evt);
        if (points.length > 0) {
            const index = points[0]._index;
            
            if (window.ctrlPressed) {
                // Ctrl+Klik untuk cross-filtering berdasarkan provinsi
                if (!isCityView && window.provinceChartData.province.provinceDetails) {
                    const province = window.provinceChartData.province.provinceDetails[index];
                    applyProvinceFilter(province.id, province.name);
                }
            } else if (!isCityView && window.provinceChartData.province.provinceDetails) {
                // Klik normal untuk drill-down ke kota
                const province = window.provinceChartData.province.provinceDetails[index];
                
                window.drillState.provinceChart.currentMode = 'city';
                window.drillState.provinceChart.selectedProvinceId = province.id;
                window.drillState.provinceChart.selectedProvinceName = province.name;
                
                // Update UI
                document.getElementById('provinceChartTitle').textContent = `Distribusi Customer Berdasarkan Kota (${province.name})`;
                document.getElementById('provinceChartSubtitle').textContent = `Visualisasi yang menunjukkan distribusi jumlah customers di setiap kota pada provinsi ${province.name}.`;
                document.getElementById('provinceChartBackBtn').style.display = 'block';
                
                // Reload chart dengan city data
                initProvinceCustomerChart();
            }
        }
    };
}

function generateProvinceColors(data, isCityView, isFiltered) {
    if (!data || data.length === 0) return [];
    
    let colors;
    if (isFiltered) {
        colors = isCityView ? [
            'rgba(255, 159, 67, 0.8)',  // Orange
            'rgba(255, 205, 86, 0.8)',  // Yellow
            'rgba(75, 192, 192, 0.8)',  // Teal
            'rgba(54, 162, 235, 0.8)',  // Blue
            'rgba(153, 102, 255, 0.8)'  // Purple
        ] : [
            'rgba(255, 159, 67, 0.8)',  // Orange
            'rgba(255, 99, 132, 0.8)',  // Red
            'rgba(54, 162, 235, 0.8)',  // Blue
            'rgba(75, 192, 192, 0.8)',  // Teal
            'rgba(153, 102, 255, 0.8)', // Purple
            'rgba(255, 205, 86, 0.8)',  // Yellow
            'rgba(201, 203, 207, 0.8)', // Grey
            'rgba(255, 107, 139, 0.8)', // Pink
            'rgba(102, 187, 106, 0.8)', // Green
            'rgba(179, 136, 255, 0.8)'  // Light Purple
        ];
    } else {
        colors = isCityView ? [
            'rgba(74, 107, 227, 0.8)',
            'rgba(104, 97, 207, 0.8)',
            'rgba(138, 79, 255, 0.8)',
            'rgba(195, 85, 245, 0.8)',
            'rgba(23, 125, 255, 0.8)'
        ] : [
            'rgba(104, 97, 207, 0.8)',
            'rgba(74, 107, 227, 0.8)',
            'rgba(23, 125, 255, 0.8)',
            'rgba(138, 79, 255, 0.8)',
            'rgba(195, 85, 245, 0.8)',
            'rgba(255, 65, 129, 0.8)',
            'rgba(255, 107, 53, 0.8)',
            'rgba(255, 167, 38, 0.8)',
            'rgba(76, 175, 80, 0.8)',
            'rgba(0, 188, 212, 0.8)'
        ];
    }
    
    return data.map((value, index) => colors[index % colors.length]);
}

function generateProvinceBorderColors(data, isCityView, isFiltered) {
    return generateProvinceColors(data, isCityView, isFiltered).map(color => 
        color.replace('0.8', '1')
    );
}

function generateProvinceHoverColors(data, isCityView, isFiltered) {
    return generateProvinceColors(data, isCityView, isFiltered).map(color => 
        color.replace('0.8', '0.95')
    );
}

function getProvinceChartOptions(isCityView, provinceName, isFiltered) {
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
            backgroundColor: isFiltered ? 'rgba(255, 159, 67, 0.9)' : '#1a2036',
            titleFontColor: '#fff',
            titleFontSize: 13,
            titleFontStyle: 'bold',
            bodyFontColor: '#fff',
            bodyFontSize: 12,
            borderColor: isFiltered ? '#ffc266' : '#6861cf',
            borderWidth: 1,
            cornerRadius: 6,
            padding: 12,
            displayColors: false,
            xPadding: 12,
            yPadding: 10,
            caretSize: 6,
            callbacks: {
                label: function (tooltipItem, data) {
                    var value = tooltipItem.yLabel;
                    var prefix = isFiltered ? '📌 ' : '';
                    return prefix + '👨‍👩‍👧‍👦 Customers: ' + value.toLocaleString();
                },
                title: function(tooltipItems, data) {
                    var prefix = isFiltered ? '🎯 ' : '';
                    return isCityView ? 
                        prefix + '🏙️ ' + data.labels[tooltipItems[0].index] : 
                        prefix + '🗺️ ' + data.labels[tooltipItems[0].index];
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
                    borderDash: [2, 2],
                    color: 'rgba(0, 0, 0, 0.05)',
                    zeroLineColor: isFiltered ? 'rgba(255, 159, 67, 0.1)' : 'rgba(104, 97, 207, 0.1)',
                    drawTicks: true,
                    tickMarkLength: 8
                },
                ticks: {
                    fontColor: "#666",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: isCityView ? 10 : 11,
                    padding: 10,
                    maxRotation: isCityView ? 45 : 45,
                    minRotation: isCityView ? 45 : 45,
                    callback: function(value, index) {
                        const maxLength = isCityView ? 15 : 20;
                        let label = value;
                        if (label.length > maxLength) {
                            label = label.substring(0, maxLength - 3) + '...';
                        }
                        
                        // Tambahkan indicator untuk item yang difilter
                        if (isFiltered && window.crossFilterState.provinceId) {
                            const provinceDetails = window.provinceChartData.province.provinceDetails;
                            if (provinceDetails && provinceDetails[index] && 
                                provinceDetails[index].id === window.crossFilterState.provinceId) {
                                return `🎯 ${label}`;
                            }
                        }
                        return label;
                    }
                },
                scaleLabel: {
                    display: true,
                    labelString: isCityView ? 'Kota' : 'Provinsi',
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
                        return value.toLocaleString();
                    }
                },
                gridLines: {
                    drawBorder: true,
                    borderDash: [2, 2],
                    color: isFiltered ? 'rgba(255, 159, 67, 0.05)' : 'rgba(104, 97, 207, 0.05)',
                    zeroLineColor: isFiltered ? 'rgba(255, 159, 67, 0.3)' : 'rgba(104, 97, 207, 0.3)',
                    zeroLineWidth: 2,
                    drawTicks: true,
                    tickMarkLength: 5
                },
                scaleLabel: {
                    display: true,
                    labelString: 'Jumlah Customers',
                    fontColor: '#333',
                    fontSize: 12,
                    fontStyle: 'bold',
                    padding: { top: 5, bottom: 10 }
                }
            }]
        },
        legend: {
            display: false
        }
    };
}

// Fungsi untuk reset chart ke view provinsi
function resetProvinceChart() {
    window.drillState.provinceChart.currentMode = 'province';
    window.drillState.provinceChart.selectedProvinceId = null;
    window.drillState.provinceChart.selectedProvinceName = null;
    
    // Update UI
    document.getElementById('provinceChartTitle').textContent = 'Distribusi Customer Berdasarkan 10 Provinsi (State) Teratas';
    document.getElementById('provinceChartSubtitle').textContent = 'Visualisasi Yang Menunjukkan Distribusi Jumlah Customers di Setiap Provinsi (State). Data Ini Membantu Memahami Daerah Provinsi Mana Yang Memiliki Basis Customers Terbesar.';
    document.getElementById('provinceChartBackBtn').style.display = 'none';
    
    // Reload chart
    initProvinceCustomerChart();
}

// Styling CSS untuk province chart
const provinceChartStyles = `
    .province-distribution-chart {
        cursor: pointer;
        position: relative;
    }
    
    .province-distribution-chart.filtered {
        border: 2px solid #FF9F43;
        border-radius: 10px;
        padding: 15px;
        background: linear-gradient(135deg, rgba(255, 159, 67, 0.05), rgba(255, 159, 67, 0.1));
        box-shadow: 0 5px 20px rgba(255, 159, 67, 0.1);
    }
    
    .province-bar:hover {
        opacity: 0.8;
        transform: translateY(-3px);
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(104, 97, 207, 0.3);
    }
    
    .filtered-bar {
        animation: pulse-bar 2s infinite;
    }
    
    @keyframes pulse-bar {
        0% { box-shadow: 0 0 0 0 rgba(255, 159, 67, 0.4); }
        70% { box-shadow: 0 0 0 10px rgba(255, 159, 67, 0); }
        100% { box-shadow: 0 0 0 0 rgba(255, 159, 67, 0); }
    }
    
    .city-view .chart-bar {
        background: linear-gradient(90deg, rgba(74, 107, 227, 0.8), rgba(104, 97, 207, 0.8)) !important;
    }
    
    .chart-filter-indicator {
        position: absolute;
        top: 10px;
        right: 10px;
        background: linear-gradient(135deg, #FF9F43, #FFB74D);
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
    
    .chart-controls {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
    }
    
    .cross-filter-instruction {
        background: #f8f9fa;
        border: 1px solid #dee2e6;
        border-radius: 6px;
        padding: 8px 12px;
        font-size: 0.85rem;
        color: #6c757d;
    }
    
    .cross-filter-instruction kbd {
        background: #6c757d;
        color: white;
        padding: 2px 6px;
        border-radius: 3px;
        font-size: 0.8rem;
    }
`;

// Tambahkan styles ke document
if (!document.querySelector('#province-distribution-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'province-distribution-styles';
    styleEl.textContent = provinceChartStyles;
    document.head.appendChild(styleEl);
}

// Tambahkan indicator filter jika ada
document.addEventListener('DOMContentLoaded', function() {
    const chartContainer = document.querySelector('#provinceCustomerChart').closest('.chart-container');
    if (chartContainer && window.crossFilterState.activeFilter === 'province') {
        const indicator = document.createElement('div');
        indicator.className = 'chart-filter-indicator';
        indicator.innerHTML = '<i class="fas fa-filter"></i> Filter: Provinsi';
        chartContainer.style.position = 'relative';
        chartContainer.appendChild(indicator);
        
        // Tambahkan class filtered ke chart container
        chartContainer.classList.add('filtered');
    }
});