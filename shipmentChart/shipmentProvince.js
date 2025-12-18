// shipmentChart/shipmentProvince.js - Shipment by Province/City Chart with Drill-down
// DIPERBAIKI: Legend dan Statistik dengan tampilan yang lebih baik

document.addEventListener('DOMContentLoaded', function() {
    initShipmentProvinceChart();
    addShipmentProvinceStyles();
});

let shipmentProvinceChart = null;

function initShipmentProvinceChart() {
    const ctx = document.getElementById('shipmentProvinceChart');
    if (!ctx) {
        console.error('Shipment Province Chart element not found!');
        return;
    }
    
    // Destroy existing chart if exists
    if (shipmentProvinceChart) {
        shipmentProvinceChart.destroy();
    }
    
    const isCityView = window.shipmentProvinceData.currentMode === 'city';
    const isDrillDown = window.shipmentDrillState.shipmentProvince.currentMode === 'city';
    
    if (isCityView || isDrillDown) {
        // If we have city data, create city chart
        const provinceName = window.shipmentDrillState.shipmentProvince.selectedProvinceName || 
                           window.shipmentProvinceData.city.provinceName;
        
        if (window.shipmentProvinceData.city.labels.length > 0) {
            createCityShipmentChart(window.shipmentProvinceData.city, provinceName);
        } else {
            // Load city data via AJAX
            const provinceId = window.shipmentDrillState.shipmentProvince.selectedProvinceId;
            if (provinceId) {
                getCitiesByProvinceData(provinceId, provinceName, function(cityData) {
                    createCityShipmentChart(cityData, provinceName);
                });
            } else {
                createProvinceShipmentChart();
            }
        }
    } else {
        // Show province data
        createProvinceShipmentChart();
    }
}

function createProvinceShipmentChart() {
    const ctx = document.getElementById('shipmentProvinceChart');
    if (!ctx) return;
    
    const data = window.shipmentProvinceData.province;
    
    console.log('Creating Province Chart with data:', data);
    
    // Create chart data
    const chartData = {
        labels: data.labels,
        datasets: [{
            label: 'Jumlah Shipment',
            data: data.data,
            backgroundColor: generateProvinceColors(data.data),
            borderColor: generateProvinceBorderColors(data.data),
            borderWidth: 2,
            borderRadius: 8,
            borderSkipped: false,
            hoverBackgroundColor: generateProvinceHoverColors(data.data),
            hoverBorderColor: '#ffffff',
            hoverBorderWidth: 3,
            barPercentage: 0.7,
            categoryPercentage: 0.8
        }]
    };
    
    shipmentProvinceChart = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: getProvinceChartOptions()
    });
    
    // Add click event for drill-down
    ctx.onclick = function(evt) {
        const activePoints = shipmentProvinceChart.getElementsAtEvent(evt);
        if (activePoints.length > 0) {
            const index = activePoints[0]._index;
            const province = window.shipmentProvinceData.province.provinceDetails[index];
            
            if (province && province.id) {
                console.log('Drilling down to province:', province);
                showCitiesByProvince(province.id, province.name);
            }
        }
    };
    
    // Add hover effect
    ctx.style.cursor = 'pointer';
    
    // Tampilkan statistik provinsi
    showProvinceStatistics();
}

function createCityShipmentChart(cityData, provinceName) {
    const ctx = document.getElementById('shipmentProvinceChart');
    if (!ctx) return;
    
    // Destroy existing chart
    if (shipmentProvinceChart) {
        shipmentProvinceChart.destroy();
    }
    
    console.log('Creating City Chart for province:', provinceName, 'Data:', cityData);
    
    const chartData = {
        labels: cityData.labels || [],
        datasets: [{
            label: `Jumlah Shipment - ${provinceName}`,
            data: cityData.data || [],
            backgroundColor: generateCityColors(cityData.data || []),
            borderColor: generateCityBorderColors(cityData.data || []),
            borderWidth: 2,
            borderRadius: 6,
            borderSkipped: false,
            hoverBackgroundColor: generateCityHoverColors(cityData.data || []),
            hoverBorderColor: '#ffffff',
            hoverBorderWidth: 3,
            barPercentage: 0.8,
            categoryPercentage: 0.9
        }]
    };
    
    shipmentProvinceChart = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: getCityChartOptions(provinceName)
    });
    
    // Remove click event for city view
    ctx.onclick = null;
    ctx.style.cursor = 'default';
    
    // Show statistics
    showCityStatistics(cityData, provinceName);
}

function generateProvinceColors(data) {
    const colors = [
        'rgba(74, 107, 227, 0.8)',
        'rgba(104, 97, 207, 0.8)',
        'rgba(138, 79, 255, 0.8)',
        'rgba(195, 85, 245, 0.8)',
        'rgba(255, 159, 67, 0.8)',
        'rgba(75, 192, 192, 0.8)',
        'rgba(153, 102, 255, 0.8)',
        'rgba(255, 99, 132, 0.8)',
        'rgba(54, 162, 235, 0.8)',
        'rgba(255, 206, 86, 0.8)'
    ];
    
    return data.map((value, index) => colors[index % colors.length]);
}

function generateProvinceBorderColors(data) {
    const colors = [
        'rgb(74, 107, 227)',
        'rgb(104, 97, 207)',
        'rgb(138, 79, 255)',
        'rgb(195, 85, 245)',
        'rgb(255, 159, 67)',
        'rgb(75, 192, 192)',
        'rgb(153, 102, 255)',
        'rgb(255, 99, 132)',
        'rgb(54, 162, 235)',
        'rgb(255, 206, 86)'
    ];
    
    return data.map((value, index) => colors[index % colors.length]);
}

function generateProvinceHoverColors(data) {
    return generateProvinceColors(data).map(color => 
        color.replace('0.8', '1')
    );
}

function generateCityColors(data) {
    // Use a gradient of blue colors for cities
    const baseColor = [74, 107, 227]; // RGB for #4a6be3
    return data.map((value, index) => {
        const alpha = 0.6 + (index % 4) * 0.1;
        return `rgba(${baseColor[0]}, ${baseColor[1]}, ${baseColor[2]}, ${alpha})`;
    });
}

function generateCityBorderColors(data) {
    const baseColor = [74, 107, 227];
    return data.map((value, index) => {
        return `rgb(${baseColor[0]}, ${baseColor[1]}, ${baseColor[2]})`;
    });
}

function generateCityHoverColors(data) {
    return generateCityColors(data).map(color => 
        color.replace(/[\d.]+\)$/, '1)')
    );
}

function getProvinceChartOptions() {
    return {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 1000,
            easing: 'easeOutQuart',
            onComplete: function() {
                const ctx = this.chart.ctx;
                ctx.save();
                ctx.font = Chart.helpers.fontString(
                    Chart.defaults.global.defaultFontSize,
                    'bold',
                    Chart.defaults.global.defaultFontFamily
                );
                ctx.textAlign = 'center';
                ctx.textBaseline = 'bottom';
                ctx.fillStyle = '#666';
                
                this.data.datasets.forEach(function(dataset, i) {
                    const meta = this.getDatasetMeta(i);
                    meta.data.forEach(function(bar, index) {
                        const data = dataset.data[index];
                        if (data > 0) {
                            ctx.fillText(
                                data.toLocaleString(),
                                bar._model.x,
                                bar._model.y - 5
                            );
                        }
                    }, this);
                }, this);
                ctx.restore();
            }
        },
        hover: {
            mode: 'index',
            intersect: false,
            animationDuration: 300,
            onHover: function(evt, items) {
                if (items.length) {
                    evt.target.style.cursor = 'pointer';
                } else {
                    evt.target.style.cursor = 'default';
                }
            }
        },
        tooltips: {
            mode: 'index',
            intersect: false,
            backgroundColor: 'rgba(26, 32, 54, 0.95)',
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
                label: function(tooltipItem, data) {
                    const value = tooltipItem.yLabel;
                    const provinceName = data.labels[tooltipItem.index];
                    const provinceDetails = window.shipmentProvinceData.province.provinceDetails[tooltipItem.index];
                    
                    let tooltipText = [
                        `📦 Jumlah Shipment: ${value.toLocaleString()}`,
                        `💰 Total Freight: $${provinceDetails?.total_freight?.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) || '0.00'}`,
                        `📊 Rata-rata Freight: $${provinceDetails?.avg_freight?.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) || '0.00'}`
                    ];
                    
                    return tooltipText;
                },
                title: function(tooltipItems, data) {
                    return `🗺️ ${data.labels[tooltipItems[0].index]}`;
                },
                afterBody: function(tooltipItems, data) {
                    return '\n👇 Klik untuk melihat detail kota';
                }
            }
        },
        scales: {
            xAxes: [{
                gridLines: {
                    display: true,
                    drawBorder: true,
                    color: 'rgba(0, 0, 0, 0.08)',
                    zeroLineColor: 'rgba(0, 0, 0, 0.1)',
                    drawTicks: true,
                    tickMarkLength: 10
                },
                ticks: {
                    fontColor: "#333",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 11,
                    padding: 8,
                    maxRotation: 45,
                    minRotation: 45,
                    callback: function(value) {
                        if (value.length > 15) {
                            return value.substring(0, 12) + '...';
                        }
                        return value;
                    }
                },
                scaleLabel: {
                    display: true,
                    labelString: 'Provinsi Tujuan',
                    fontColor: '#333',
                    fontSize: 12,
                    fontStyle: 'bold',
                    padding: { top: 10, bottom: 5 }
                }
            }],
            yAxes: [{
                ticks: {
                    beginAtZero: true,
                    fontColor: "#333",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 11,
                    padding: 8,
                    callback: function(value) {
                        return value.toLocaleString();
                    }
                },
                gridLines: {
                    display: true,
                    drawBorder: true,
                    color: 'rgba(0, 0, 0, 0.08)',
                    zeroLineColor: 'rgba(0, 0, 0, 0.15)',
                    zeroLineWidth: 1,
                    drawTicks: true,
                    tickMarkLength: 5
                },
                scaleLabel: {
                    display: true,
                    labelString: 'Jumlah Shipment',
                    fontColor: '#333',
                    fontSize: 12,
                    fontStyle: 'bold',
                    padding: { top: 5, bottom: 10 }
                }
            }]
        },
        legend: {
            display: true,
            position: 'top',
            labels: {
                boxWidth: 12,
                padding: 15,
                usePointStyle: true,
                fontColor: '#495057',
                fontFamily: "'Public Sans', sans-serif",
                fontSize: 12,
                fontStyle: '600'
            }
        },
        layout: {
            padding: {
                top: 25,
                bottom: 10,
                left: 10,
                right: 10
            }
        },
        plugins: {
            datalabels: {
                display: false // Disable for province view, we use custom rendering
            }
        }
    };
}

function getCityChartOptions(provinceName) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 800,
            easing: 'easeOutQuart'
        },
        hover: {
            mode: 'index',
            intersect: false,
            animationDuration: 200
        },
        tooltips: {
            mode: 'index',
            intersect: false,
            backgroundColor: 'rgba(26, 32, 54, 0.95)',
            titleFontColor: '#fff',
            titleFontSize: 12,
            titleFontStyle: 'bold',
            bodyFontColor: '#fff',
            bodyFontSize: 11,
            borderColor: '#4a6be3',
            borderWidth: 1,
            cornerRadius: 6,
            padding: 10,
            displayColors: false,
            xPadding: 10,
            yPadding: 8,
            caretSize: 5,
            callbacks: {
                label: function(tooltipItem, data) {
                    const value = tooltipItem.yLabel;
                    return `📦 Shipment: ${value.toLocaleString()}`;
                },
                title: function(tooltipItems, data) {
                    return `🏙️ ${data.labels[tooltipItems[0].index]}`;
                }
            }
        },
        scales: {
            xAxes: [{
                gridLines: {
                    display: true,
                    drawBorder: true,
                    color: 'rgba(0, 0, 0, 0.06)',
                    zeroLineColor: 'rgba(0, 0, 0, 0.08)',
                    drawTicks: true,
                    tickMarkLength: 8
                },
                ticks: {
                    fontColor: "#333",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 10,
                    padding: 6,
                    maxRotation: 45,
                    minRotation: 45,
                    callback: function(value) {
                        if (value.length > 12) {
                            return value.substring(0, 9) + '...';
                        }
                        return value;
                    }
                },
                scaleLabel: {
                    display: true,
                    labelString: `Kota di ${provinceName}`,
                    fontColor: '#333',
                    fontSize: 11,
                    fontStyle: 'bold',
                    padding: { top: 8, bottom: 4 }
                }
            }],
            yAxes: [{
                ticks: {
                    beginAtZero: true,
                    fontColor: "#333",
                    fontFamily: "'Public Sans', sans-serif",
                    fontSize: 10,
                    padding: 6,
                    callback: function(value) {
                        return value.toLocaleString();
                    }
                },
                gridLines: {
                    display: true,
                    drawBorder: true,
                    color: 'rgba(0, 0, 0, 0.06)',
                    zeroLineColor: 'rgba(0, 0, 0, 0.12)',
                    zeroLineWidth: 1,
                    drawTicks: true,
                    tickMarkLength: 4
                },
                scaleLabel: {
                    display: true,
                    labelString: 'Jumlah Shipment',
                    fontColor: '#333',
                    fontSize: 11,
                    fontStyle: 'bold',
                    padding: { top: 4, bottom: 8 }
                }
            }]
        },
        legend: {
            display: true,
            position: 'top',
            labels: {
                boxWidth: 12,
                padding: 10,
                usePointStyle: true,
                fontColor: '#495057',
                fontFamily: "'Public Sans', sans-serif",
                fontSize: 11,
                fontStyle: '600'
            }
        },
        plugins: {
            datalabels: {
                display: true,
                color: '#333',
                font: {
                    family: "'Public Sans', sans-serif",
                    size: 9,
                    weight: '600'
                },
                anchor: 'end',
                align: 'top',
                formatter: function(value) {
                    return value > 0 ? value.toLocaleString() : '';
                }
            }
        },
        layout: {
            padding: {
                top: 20,
                bottom: 10,
                left: 5,
                right: 5
            }
        }
    };
}

// DIPERBAIKI: Fungsi untuk menampilkan statistik provinsi dengan tampilan yang lebih baik
function showProvinceStatistics() {
    const statsContainer = document.getElementById('provinceStats');
    if (!statsContainer) return;
    
    const provinceData = window.shipmentProvinceData.province.provinceDetails;
    
    if (!provinceData || provinceData.length === 0) {
        statsContainer.style.display = 'none';
        return;
    }
    
    // Hitung statistik total
    let totalShipments = 0;
    let totalFreight = 0;
    let avgFreight = 0;
    let provinceCount = provinceData.length;
    
    provinceData.forEach(province => {
        totalShipments += province.shipments || 0;
        totalFreight += province.total_freight || 0;
    });
    
    avgFreight = provinceCount > 0 ? totalFreight / provinceCount : 0;
    
    // Temukan provinsi dengan shipment terbanyak
    let topProvince = { name: 'N/A', shipments: 0 };
    provinceData.forEach(province => {
        if (province.shipments > topProvince.shipments) {
            topProvince = { name: province.name, shipments: province.shipments };
        }
    });
    
    statsContainer.innerHTML = `
        <div class="col-md-12">
            <div class="card">
                <div class="card-header">
                    <h4 class="card-title mb-0">
                        <i class="fa-solid fa-chart-pie me-2"></i>
                        Statistik Provinsi Shipment
                    </h4>
                </div>
                <div class="card-body">
                    <div class="row">
                        <div class="col-md-3">
                            <div class="stat-card">
                                <div class="stat-icon" style="background: linear-gradient(135deg, #4a6be3, #6861cf);">
                                    <i class="fa-solid fa-globe-americas fa-lg"></i>
                                </div>
                                <div class="stat-content">
                                    <h3 class="stat-value">${provinceCount}</h3>
                                    <p class="stat-label">Total Provinsi</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="stat-card">
                                <div class="stat-icon" style="background: linear-gradient(135deg, #28a745, #20c997);">
                                    <i class="fa-solid fa-boxes-packing fa-lg"></i>
                                </div>
                                <div class="stat-content">
                                    <h3 class="stat-value">${totalShipments.toLocaleString()}</h3>
                                    <p class="stat-label">Total Shipment</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="stat-card">
                                <div class="stat-icon" style="background: linear-gradient(135deg, #ff9f43, #ffc107);">
                                    <i class="fa-solid fa-money-bill-wave fa-lg"></i>
                                </div>
                                <div class="stat-content">
                                    <h3 class="stat-value">$${totalFreight.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</h3>
                                    <p class="stat-label">Total Freight</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="stat-card">
                                <div class="stat-icon" style="background: linear-gradient(135deg, #ff6b8b, #ff4081);">
                                    <i class="fa-solid fa-crown fa-lg"></i>
                                </div>
                                <div class="stat-content">
                                    <h3 class="stat-value">${topProvince.name}</h3>
                                    <p class="stat-label">Top Province (${topProvince.shipments.toLocaleString()})</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="mt-4">
                        <h5 class="mb-3">
                            <i class="fa-solid fa-ranking-star me-2"></i>
                            Ranking Provinsi
                        </h5>
                        <div class="ranking-container">
                            ${provinceData.slice(0, 5).map((province, index) => `
                                <div class="ranking-item">
                                    <div class="rank-badge">#${index + 1}</div>
                                    <div class="province-info">
                                        <span class="province-name">${province.name}</span>
                                        <span class="province-shipments">${province.shipments.toLocaleString()} shipments</span>
                                    </div>
                                    <div class="province-stats">
                                        <span class="badge bg-primary">$${province.total_freight?.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) || '0.00'}</span>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    statsContainer.style.display = 'block';
}

// DIPERBAIKI: Fungsi untuk menampilkan statistik kota dengan tampilan yang lebih baik
function showCityStatistics(cityData, provinceName) {
    const statsContainer = document.getElementById('provinceStats');
    if (!statsContainer) return;
    
    const stats = cityData.statistics || {};
    const cities = cityData.cities || [];
    
    statsContainer.innerHTML = `
        <div class="col-md-12">
            <div class="card">
                <div class="card-header">
                    <div class="d-flex justify-content-between align-items-center">
                        <h4 class="card-title mb-0">
                            <i class="fa-solid fa-city me-2"></i>
                            Statistik Kota - ${provinceName}
                        </h4>
                        <span class="badge bg-info">
                            <i class="fa-solid fa-map-pin me-1"></i>
                            ${stats.cityCount || 0} Kota
                        </span>
                    </div>
                </div>
                <div class="card-body">
                    <div class="row mb-4">
                        <div class="col-md-3">
                            <div class="city-stat-card">
                                <div class="city-stat-header" style="border-color: #4a6be3;">
                                    <i class="fa-solid fa-truck-fast" style="color: #4a6be3;"></i>
                                    <h3 class="city-stat-title">Total Shipment</h3>
                                </div>
                                <div class="city-stat-body">
                                    <h2 class="city-stat-value">${stats.totalShipments?.toLocaleString() || '0'}</h2>
                                    <p class="city-stat-desc">Total pengiriman di semua kota</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="city-stat-card">
                                <div class="city-stat-header" style="border-color: #28a745;">
                                    <i class="fa-solid fa-money-bill" style="color: #28a745;"></i>
                                    <h3 class="city-stat-title">Total Freight</h3>
                                </div>
                                <div class="city-stat-body">
                                    <h2 class="city-stat-value">$${stats.totalFreight?.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) || '0.00'}</h2>
                                    <p class="city-stat-desc">Total biaya pengiriman</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="city-stat-card">
                                <div class="city-stat-header" style="border-color: #ff9f43;">
                                    <i class="fa-solid fa-chart-line" style="color: #ff9f43;"></i>
                                    <h3 class="city-stat-title">Avg Freight</h3>
                                </div>
                                <div class="city-stat-body">
                                    <h2 class="city-stat-value">$${stats.avgFreight?.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) || '0.00'}</h2>
                                    <p class="city-stat-desc">Rata-rata biaya per shipment</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="city-stat-card">
                                <div class="city-stat-header" style="border-color: #ff6b8b;">
                                    <i class="fa-solid fa-crown" style="color: #ff6b8b;"></i>
                                    <h3 class="city-stat-title">Top City</h3>
                                </div>
                                <div class="city-stat-body">
                                    <h2 class="city-stat-value">${cities[0]?.name || 'N/A'}</h2>
                                    <p class="city-stat-desc">${cities[0]?.shipments?.toLocaleString() || '0'} shipments</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="row">
                        <div class="col-md-12">
                            <h5 class="mb-3">
                                <i class="fa-solid fa-list-ol me-2"></i>
                                Detail Kota
                            </h5>
                            <div class="table-responsive">
                                <table class="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>Nama Kota</th>
                                            <th>Jumlah Shipment</th>
                                            <th>Total Freight</th>
                                            <th>Avg Freight</th>
                                            <th>Persentase</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${cities.map((city, index) => {
                                            const percentage = stats.totalShipments > 0 ? 
                                                ((city.shipments / stats.totalShipments) * 100).toFixed(1) : 0;
                                            return `
                                                <tr>
                                                    <td><span class="badge bg-secondary">${index + 1}</span></td>
                                                    <td><strong>${city.name}</strong></td>
                                                    <td>${city.shipments?.toLocaleString() || 0}</td>
                                                    <td><span class="text-success fw-bold">$${city.total_freight?.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) || '0.00'}</span></td>
                                                    <td><span class="text-warning fw-bold">$${city.avg_freight?.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) || '0.00'}</span></td>
                                                    <td>
                                                        <div class="progress" style="height: 8px;">
                                                            <div class="progress-bar" role="progressbar" 
                                                                style="width: ${percentage}%; background: linear-gradient(90deg, #4a6be3, #6861cf);" 
                                                                aria-valuenow="${percentage}" 
                                                                aria-valuemin="0" 
                                                                aria-valuemax="100">
                                                            </div>
                                                        </div>
                                                        <small class="text-muted">${percentage}%</small>
                                                    </td>
                                                </tr>
                                            `;
                                        }).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    statsContainer.style.display = 'block';
}

function addShipmentProvinceStyles() {
    const styleId = 'shipment-province-styles';
    if (document.getElementById(styleId)) return;
    
    const styles = `
        /* Shipment Province Chart Styles - DIPERBAIKI */
        
        /* Legend Styles */
        .chartjs-legend {
            background: linear-gradient(135deg, rgba(248, 249, 255, 0.9), rgba(255, 255, 255, 0.95));
            border-radius: 10px;
            padding: 15px;
            margin-bottom: 20px;
            border: 1px solid #e3e6f0;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
        }
        
        .chartjs-legend ul {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin: 0;
            padding: 0;
            list-style: none;
        }
        
        .chartjs-legend li {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 12px;
            background: white;
            border-radius: 8px;
            border: 1px solid #e9ecef;
            transition: all 0.3s ease;
        }
        
        .chartjs-legend li:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
            border-color: #4a6be3;
        }
        
        .chartjs-legend .legend-color-box {
            width: 20px;
            height: 20px;
            border-radius: 4px;
            border: 2px solid rgba(255, 255, 255, 0.8);
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .chartjs-legend .legend-text {
            font-weight: 600;
            color: #333;
            font-size: 0.9rem;
        }
        
        /* Statistic Cards */
        .stat-card {
            display: flex;
            align-items: center;
            background: white;
            border-radius: 12px;
            padding: 20px;
            border: 1px solid #e9ecef;
            transition: all 0.3s ease;
            height: 100%;
        }
        
        .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
            border-color: #4a6be3;
        }
        
        .stat-icon {
            width: 60px;
            height: 60px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 1.5rem;
            margin-right: 20px;
            flex-shrink: 0;
        }
        
        .stat-content {
            flex: 1;
        }
        
        .stat-value {
            font-size: 2rem;
            font-weight: 800;
            color: #2c3e50;
            line-height: 1.2;
            margin-bottom: 5px;
        }
        
        .stat-label {
            font-size: 0.9rem;
            color: #6c757d;
            font-weight: 500;
            margin: 0;
        }
        
        /* City Stat Cards */
        .city-stat-card {
            background: white;
            border-radius: 12px;
            padding: 0;
            border: 1px solid #e9ecef;
            transition: all 0.3s ease;
            height: 100%;
            overflow: hidden;
        }
        
        .city-stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }
        
        .city-stat-header {
            padding: 20px;
            border-bottom: 3px solid;
            background: linear-gradient(135deg, rgba(248, 249, 255, 0.9), rgba(255, 255, 255, 0.95));
        }
        
        .city-stat-header i {
            font-size: 1.8rem;
            margin-bottom: 10px;
            display: block;
        }
        
        .city-stat-title {
            font-size: 1rem;
            font-weight: 700;
            color: #2c3e50;
            margin: 0;
        }
        
        .city-stat-body {
            padding: 25px 20px;
            text-align: center;
        }
        
        .city-stat-value {
            font-size: 2.2rem;
            font-weight: 900;
            color: #2c3e50;
            line-height: 1.2;
            margin-bottom: 10px;
        }
        
        .city-stat-desc {
            font-size: 0.85rem;
            color: #6c757d;
            margin: 0;
        }
        
        /* Ranking Container */
        .ranking-container {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        
        .ranking-item {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px;
            background: #f8f9ff;
            border-radius: 10px;
            border: 1px solid #e3e6f0;
            transition: all 0.3s ease;
        }
        
        .ranking-item:hover {
            background: white;
            transform: translateX(5px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            border-color: #4a6be3;
        }
        
        .rank-badge {
            width: 40px;
            height: 40px;
            background: linear-gradient(135deg, #4a6be3, #6861cf);
            color: white;
            font-weight: 700;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            font-size: 1rem;
        }
        
        .province-info {
            flex: 1;
        }
        
        .province-name {
            font-weight: 700;
            color: #2c3e50;
            font-size: 1rem;
            display: block;
        }
        
        .province-shipments {
            font-size: 0.85rem;
            color: #6c757d;
        }
        
        .province-stats .badge {
            font-size: 0.85rem;
            padding: 5px 10px;
            border-radius: 6px;
        }
        
        /* Table Styles */
        .table-responsive {
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid #e9ecef;
        }
        
        .table-hover tbody tr:hover {
            background-color: rgba(74, 107, 227, 0.05);
            transform: translateX(3px);
            transition: all 0.3s ease;
        }
        
        .table th {
            font-weight: 700;
            color: #2c3e50;
            border-bottom: 2px solid #4a6be3;
            padding: 15px;
        }
        
        .table td {
            padding: 15px;
            vertical-align: middle;
        }
        
        .progress {
            background-color: rgba(0, 0, 0, 0.05);
            border-radius: 10px;
            overflow: hidden;
        }
        
        .progress-bar {
            border-radius: 10px;
            transition: width 0.6s ease;
        }
        
        /* Chart Bar Styles */
        .chart-bar {
            transition: all 0.4s ease !important;
            cursor: pointer;
        }
        
        .chart-bar:hover {
            transform: translateY(-5px) !important;
            box-shadow: 0 8px 20px rgba(74, 107, 227, 0.3) !important;
            z-index: 10 !important;
        }
        
        /* Drill Down Indicator */
        .drill-indicator {
            position: absolute;
            top: 15px;
            right: 15px;
            background: linear-gradient(135deg, #4a6be3, #6861cf);
            color: white;
            padding: 6px 15px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            box-shadow: 0 4px 12px rgba(74, 107, 227, 0.3);
            z-index: 100;
            display: flex;
            align-items: center;
            gap: 6px;
        }
        
        /* Responsive Design */
        @media (max-width: 768px) {
            .stat-card {
                flex-direction: column;
                text-align: center;
                padding: 15px;
            }
            
            .stat-icon {
                margin-right: 0;
                margin-bottom: 15px;
            }
            
            .stat-value {
                font-size: 1.8rem;
            }
            
            .chartjs-legend ul {
                justify-content: center;
            }
            
            .ranking-item {
                flex-direction: column;
                text-align: center;
                gap: 10px;
            }
            
            .province-info {
                text-align: center;
            }
            
            .city-stat-value {
                font-size: 1.8rem;
            }
        }
        
        @media (max-width: 576px) {
            .stat-value {
                font-size: 1.5rem;
            }
            
            .city-stat-value {
                font-size: 1.5rem;
            }
            
            .table-responsive {
                font-size: 0.85rem;
            }
            
            .chart-bar {
                min-height: 25px !important;
            }
        }
        
        /* Animation Effects */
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
        
        .stat-card, .city-stat-card, .ranking-item {
            animation: fadeInUp 0.6s ease forwards;
        }
        
        .stat-card:nth-child(2) { animation-delay: 0.1s; }
        .stat-card:nth-child(3) { animation-delay: 0.2s; }
        .stat-card:nth-child(4) { animation-delay: 0.3s; }
        
        /* Custom Scrollbar for Table */
        .table-responsive::-webkit-scrollbar {
            height: 6px;
        }
        
        .table-responsive::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 3px;
        }
        
        .table-responsive::-webkit-scrollbar-thumb {
            background: linear-gradient(90deg, #4a6be3, #6861cf);
            border-radius: 3px;
        }
        
        /* Tooltip Styling */
        .chartjs-tooltip {
            border-radius: 10px !important;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15) !important;
            border: 2px solid #4a6be3 !important;
            padding: 15px !important;
            backdrop-filter: blur(10px);
        }
    `;
    
    const styleElement = document.createElement('style');
    styleElement.id = styleId;
    styleElement.textContent = styles;
    document.head.appendChild(styleElement);
}

// Debug function
function debugProvinceChart() {
    console.log('=== SHIPMENT PROVINCE CHART DEBUG ===');
    console.log('Current Mode:', window.shipmentProvinceData.currentMode);
    console.log('Drill State:', window.shipmentDrillState.shipmentProvince);
    console.log('Province Data:', window.shipmentProvinceData.province);
    console.log('City Data:', window.shipmentProvinceData.city);
    console.log('Chart Instance:', shipmentProvinceChart);
}

// Initialize debug on window
if (typeof window !== 'undefined') {
    window.debugProvinceChart = debugProvinceChart;
}