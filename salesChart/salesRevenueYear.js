// salesChart/salesRevenueYear.js - Line Chart dengan Drill-down dan Cross-filtering

// Variabel global untuk menyimpan instance chart dan data
let revenueYearChart = null;
let currentTableData = null;
let currentTableMode = 'yearly'; // 'yearly' atau 'monthly'
let currentSelectedYear = null;

// Konstanta styling
const STYLES = {
    colors: {
        primary: '#FF6B8B',
        primaryLight: 'rgba(255, 107, 139, 0.1)',
        primaryDark: '#FF4D73',
        secondary: '#6861cf',
        secondaryLight: 'rgba(104, 97, 207, 0.1)',
        success: '#28a745',
        warning: '#ffc107',
        info: '#17a2b8',
        danger: '#dc3545',
        gray: '#6c757d',
        lightGray: '#e9ecef',
        darkGray: '#343a40'
    },
    fonts: {
        primary: "'Public Sans', sans-serif"
    }
};

// Fungsi utama untuk inisialisasi chart
function initRevenueYearChart() {
    const ctx = document.getElementById('revenueYearChart');
    if (!ctx) {
        console.error('Chart canvas not found!');
        return;
    }

    // Destroy existing chart
    if (revenueYearChart) {
        revenueYearChart.destroy();
    }

    const isDrillDown = window.drillState.revenueYear.currentMode === 'monthly';
    
    if (isDrillDown) {
        // Load monthly data via AJAX
        showChartLoading('Memuat data bulanan...');
        getMonthlyRevenueData(window.drillState.revenueYear.selectedYear, function(response) {
            hideChartLoading();
            createRevenueYearChart(ctx, {
                type: 'monthly',
                data: response.data,
                year: window.drillState.revenueYear.selectedYear
            });
            // Load table data
            loadMonthlyTableData(window.drillState.revenueYear.selectedYear);
        });
    } else {
        // Show yearly data
        createRevenueYearChart(ctx, {
            type: 'yearly',
            data: window.revenueYearData.yearly
        });
        // Load table data
        loadYearlyTableData();
    }
}

// Fungsi untuk membuat chart dengan konfigurasi yang sesuai
function createRevenueYearChart(ctx, config) {
    const isMonthly = config.type === 'monthly';
    const data = config.data;
    
    // Data untuk chart
    const chartData = {
        labels: data.labels,
        datasets: [{
            label: isMonthly ? `Pendapatan Bulanan (${config.year})` : 'Total Pendapatan Tahunan',
            data: isMonthly ? data.totals : data.totals,
            borderColor: isMonthly ? STYLES.colors.secondary : STYLES.colors.primary,
            backgroundColor: isMonthly ? STYLES.colors.secondaryLight : STYLES.colors.primaryLight,
            borderWidth: 3,
            fill: true,
            tension: 0.3,
            pointBackgroundColor: isMonthly ? STYLES.colors.secondary : STYLES.colors.primary,
            pointBorderColor: '#FFFFFF',
            pointBorderWidth: 2,
            pointRadius: isMonthly ? 4 : 6,
            pointHoverRadius: isMonthly ? 8 : 10,
            pointHoverBackgroundColor: isMonthly ? STYLES.colors.secondary : STYLES.colors.primaryDark,
            pointHoverBorderWidth: 3,
            cubicInterpolationMode: 'monotone'
        }]
    };

    // Buat chart baru
    revenueYearChart = new Chart(ctx.getContext('2d'), {
        type: 'line',
        data: chartData,
        options: getRevenueChartOptions(isMonthly, config.year)
    });

    // Tambahkan event click untuk drill-down (hanya untuk view tahunan)
    if (!isMonthly) {
        ctx.onclick = function(evt) {
            const points = revenueYearChart.getElementsAtEvent(evt);
            if (points.length > 0) {
                const index = points[0]._index;
                const year = data.labels[index];
                currentSelectedYear = year;
                
                // Update UI untuk filter dropdown
                document.getElementById('tableDataFilter').value = 'monthly';
                
                // Panggil fungsi drill-down
                drillToRevenueYear(year);
            }
        };
        
        // Tambahkan cursor pointer untuk indikasi klik
        ctx.style.cursor = 'pointer';
    } else {
        // Untuk view bulanan, hapus event click
        ctx.onclick = null;
        ctx.style.cursor = 'default';
    }
    
    // Update legend dan statistik
    updateRevenueYearLegend(config, isMonthly);
}

// Fungsi untuk mendapatkan opsi chart berdasarkan mode
function getRevenueChartOptions(isMonthly, year) {
    return {
        responsive: true,
        maintainAspectRatio: false,
        onClick: isMonthly ? null : undefined, // Nonaktifkan click event untuk view bulanan
        plugins: {
            legend: {
                display: false // Hapus legend, kita akan buat custom
            },
            tooltip: {
                backgroundColor: 'rgba(44, 62, 80, 0.95)',
                titleFont: {
                    family: STYLES.fonts.primary,
                    size: 13,
                    weight: '600'
                },
                bodyFont: {
                    family: STYLES.fonts.primary,
                    size: 13
                },
                padding: 12,
                cornerRadius: 8,
                displayColors: false,
                callbacks: {
                    label: function (context) {
                        const value = context.parsed.y;
                        const formattedValue = value.toLocaleString('en-US', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        });
                        return `$${formattedValue}`;
                    },
                    title: function (context) {
                        if (isMonthly) {
                            return `${context[0].label} ${year}`;
                        }
                        return `Tahun ${context[0].label}`;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                    drawBorder: false
                },
                ticks: {
                    font: {
                        family: STYLES.fonts.primary,
                        size: 11
                    },
                    color: STYLES.colors.gray,
                    callback: function (value) {
                        if (value >= 1000000) {
                            return '$' + (value / 1000000).toFixed(1) + 'M';
                        }
                        if (value >= 1000) {
                            return '$' + (value / 1000).toFixed(1) + 'K';
                        }
                        return '$' + value;
                    },
                    padding: 8
                },
                title: {
                    display: true,
                    text: isMonthly ? 'Pendapatan ($)' : 'Pendapatan Tahunan ($)',
                    color: STYLES.colors.gray,
                    font: {
                        family: STYLES.fonts.primary,
                        size: 12,
                        weight: '600'
                    }
                }
            },
            x: {
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                    drawBorder: false
                },
                ticks: {
                    font: {
                        family: STYLES.fonts.primary,
                        size: isMonthly ? 10 : 11
                    },
                    color: STYLES.colors.gray,
                    padding: 8,
                    maxRotation: isMonthly ? 45 : 0
                },
                title: {
                    display: true,
                    text: isMonthly ? 'Bulan' : 'Tahun',
                    color: STYLES.colors.gray,
                    font: {
                        family: STYLES.fonts.primary,
                        size: 12,
                        weight: '600'
                    }
                }
            }
        },
        interaction: {
            intersect: false,
            mode: 'index'
        },
        elements: {
            line: {
                tension: 0.3
            }
        }
    };
}

// FUNGSI CROSS-FILTERING DAN TABEL
// =============================================

// Fungsi untuk memuat data tabel tahunan
function loadYearlyTableData() {
    currentTableMode = 'yearly';
    currentSelectedYear = null;
    
    // Update UI
    updateTableUI('yearly');
    
    // Data dari window.revenueYearData.yearly
    const data = window.revenueYearData.yearly;
    
    // Format data untuk tabel
    const tableData = data.yearDetails.map((yearData, index) => ({
        year: yearData.year,
        orders: yearData.orders,
        customers: yearData.customers,
        revenue: yearData.revenue,
        avgOrderValue: yearData.avg_order_value,
        percentage: yearData.percentage,
        rank: index + 1
    }));
    
    // Simpan data
    currentTableData = tableData;
    
    // Render tabel
    renderYearlyTable(tableData);
    
    // Update summary
    updateYearlySummary(tableData);
}

// Fungsi untuk memuat data tabel bulanan
function loadMonthlyTableData(year) {
    currentTableMode = 'monthly';
    currentSelectedYear = year;
    
    // Update UI
    updateTableUI('monthly', year);
    
    // Tampilkan loading
    showTableLoading();
    
    // Ambil data via AJAX
    getMonthlyRevenueData(year, function(response) {
        hideTableLoading();
        
        if (response.success && response.data) {
            const data = response.data;
            
            // Format data untuk tabel
            const tableData = data.monthDetails.map((monthData, index) => ({
                monthNumber: monthData.month,
                month: monthData.monthName,
                orders: monthData.orders,
                revenue: monthData.revenue,
                avgOrderValue: monthData.avg_order_value,
                percentage: monthData.percentage,
                rank: index + 1,
                year: year
            }));
            
            // Simpan data
            currentTableData = tableData;
            
            // Render tabel
            renderMonthlyTable(tableData, year);
            
            // Update summary
            updateMonthlySummary(tableData, data.stats);
        } else {
            showTableError('Gagal memuat data bulanan');
        }
    });
}

// Fungsi untuk render tabel tahunan
function renderYearlyTable(data) {
    const tableHeader = document.getElementById('revenueTableHeader');
    const tableBody = document.getElementById('revenueTableBody');
    const tableFooter = document.getElementById('revenueTableFooter');
    
    if (!tableHeader || !tableBody || !tableFooter) return;
    
    // Header tabel
    tableHeader.innerHTML = `
        <tr class="table-primary">
            <th width="50">#</th>
            <th>Tahun</th>
            <th class="text-end">Jumlah Pesanan</th>
            <th class="text-end">Total Pelanggan</th>
            <th class="text-end">Total Pendapatan</th>
            <th class="text-end">Rata-rata per Pesanan</th>
            <th class="text-end">Kontribusi (%)</th>
            <th class="text-center">Aksi</th>
        </tr>
    `;
    
    // Body tabel
    let bodyHTML = '';
    let totalRevenue = 0;
    let totalOrders = 0;
    let totalCustomers = 0;
    
    data.forEach((row, index) => {
        totalRevenue += row.revenue;
        totalOrders += row.orders;
        totalCustomers += row.customers;
        
        bodyHTML += `
            <tr>
                <td class="text-center">
                    <span class="badge bg-${getRankColor(row.rank)}">${row.rank}</span>
                </td>
                <td>
                    <strong>Tahun ${row.year}</strong>
                </td>
                <td class="text-end">${formatNumber(row.orders)}</td>
                <td class="text-end">${formatNumber(row.customers)}</td>
                <td class="text-end">
                    <strong class="text-success">${formatCurrency(row.revenue)}</strong>
                </td>
                <td class="text-end">${formatCurrency(row.avgOrderValue)}</td>
                <td class="text-end">
                    <span class="badge bg-info bg-opacity-75">${row.percentage.toFixed(1)}%</span>
                </td>
                <td class="text-center">
                    <button class="btn btn-sm btn-outline-primary" onclick="drillToTableYear(${row.year})">
                        <i class="fas fa-chart-line me-1"></i> Lihat Detail
                    </button>
                </td>
            </tr>
        `;
    });
    
    tableBody.innerHTML = bodyHTML;
    
    // Footer tabel dengan total
    tableFooter.innerHTML = `
        <tr class="table-secondary">
            <td colspan="2" class="text-end"><strong>TOTAL:</strong></td>
            <td class="text-end"><strong>${formatNumber(totalOrders)}</strong></td>
            <td class="text-end"><strong>${formatNumber(totalCustomers)}</strong></td>
            <td class="text-end"><strong class="text-success">${formatCurrency(totalRevenue)}</strong></td>
            <td class="text-end"><strong>${formatCurrency(totalRevenue / totalOrders)}</strong></td>
            <td class="text-end"><strong>100.0%</strong></td>
            <td></td>
        </tr>
    `;
}

// Fungsi untuk render tabel bulanan
function renderMonthlyTable(data, year) {
    const tableHeader = document.getElementById('revenueTableHeader');
    const tableBody = document.getElementById('revenueTableBody');
    const tableFooter = document.getElementById('revenueTableFooter');
    
    if (!tableHeader || !tableBody || !tableFooter) return;
    
    // Header tabel
    tableHeader.innerHTML = `
        <tr class="table-primary">
            <th width="50">#</th>
            <th>Bulan</th>
            <th class="text-end">Jumlah Pesanan</th>
            <th class="text-end">Total Pendapatan</th>
            <th class="text-end">Rata-rata per Pesanan</th>
            <th class="text-end">Kontribusi (%)</th>
            <th class="text-center">Tren</th>
        </tr>
    `;
    
    // Body tabel
    let bodyHTML = '';
    let totalRevenue = 0;
    let totalOrders = 0;
    
    data.forEach((row, index) => {
        totalRevenue += row.revenue;
        totalOrders += row.orders;
        
        // Hitung tren (naik/turun dari bulan sebelumnya)
        const trend = index > 0 ? calculateTrend(row.revenue, data[index-1].revenue) : null;
        
        bodyHTML += `
            <tr>
                <td class="text-center">
                    <span class="badge bg-${getRankColor(row.rank)}">${row.monthNumber}</span>
                </td>
                <td>
                    <strong>${row.month} ${year}</strong>
                </td>
                <td class="text-end">${formatNumber(row.orders)}</td>
                <td class="text-end">
                    <strong class="text-success">${formatCurrency(row.revenue)}</strong>
                </td>
                <td class="text-end">${formatCurrency(row.avgOrderValue)}</td>
                <td class="text-end">
                    <span class="badge bg-info bg-opacity-75">${row.percentage.toFixed(1)}%</span>
                </td>
                <td class="text-center">
                    ${trend ? getTrendIcon(trend) : '<span class="text-muted">-</span>'}
                </td>
            </tr>
        `;
    });
    
    tableBody.innerHTML = bodyHTML;
    
    // Footer tabel dengan total
    tableFooter.innerHTML = `
        <tr class="table-secondary">
            <td colspan="2" class="text-end"><strong>TOTAL TAHUN ${year}:</strong></td>
            <td class="text-end"><strong>${formatNumber(totalOrders)}</strong></td>
            <td class="text-end"><strong class="text-success">${formatCurrency(totalRevenue)}</strong></td>
            <td class="text-end"><strong>${formatCurrency(totalRevenue / totalOrders)}</strong></td>
            <td class="text-end"><strong>100.0%</strong></td>
            <td></td>
        </tr>
    `;
}

// Fungsi untuk update UI tabel
function updateTableUI(mode, year = null) {
    const tableTitle = document.getElementById('revenueTableTitle');
    const tableSubtitle = document.getElementById('revenueTableSubtitle');
    const filterSelect = document.getElementById('tableDataFilter');
    
    if (mode === 'yearly') {
        tableTitle.innerHTML = `<i class="fas fa-table me-2"></i>Detail Data Pendapatan Tahunan`;
        tableSubtitle.textContent = 'Tabel lengkap data pendapatan per tahun dengan cross-filtering dari chart';
        filterSelect.value = 'yearly';
    } else if (mode === 'monthly' && year) {
        tableTitle.innerHTML = `<i class="fas fa-table me-2"></i>Detail Data Pendapatan Bulanan (${year})`;
        tableSubtitle.textContent = `Tabel detail pendapatan per bulan tahun ${year} dengan cross-filtering dari chart`;
        filterSelect.value = 'monthly';
    }
}

// Fungsi untuk update summary tahunan
function updateYearlySummary(data) {
    const summaryContainer = document.getElementById('tableSummary');
    if (!summaryContainer) return;
    
    const totalYears = data.length;
    const totalRevenue = data.reduce((sum, row) => sum + row.revenue, 0);
    const avgRevenue = totalRevenue / totalYears;
    const peakYear = data.reduce((prev, current) => 
        (prev.revenue > current.revenue) ? prev : current
    );
    
    summaryContainer.innerHTML = `
        <div class="row">
            <div class="col-md-3 col-6 mb-3">
                <div class="card border-0 bg-light">
                    <div class="card-body text-center p-3">
                        <h5 class="card-title text-primary mb-1">${totalYears}</h5>
                        <small class="text-muted">Total Tahun</small>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6 mb-3">
                <div class="card border-0 bg-light">
                    <div class="card-body text-center p-3">
                        <h5 class="card-title text-success mb-1">${formatCurrency(totalRevenue)}</h5>
                        <small class="text-muted">Total Pendapatan</small>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6 mb-3">
                <div class="card border-0 bg-light">
                    <div class="card-body text-center p-3">
                        <h5 class="card-title text-warning mb-1">${formatCurrency(avgRevenue)}</h5>
                        <small class="text-muted">Rata-rata per Tahun</small>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6 mb-3">
                <div class="card border-0 bg-light">
                    <div class="card-body text-center p-3">
                        <h5 class="card-title text-info mb-1">${peakYear.year}</h5>
                        <small class="text-muted">Tahun Tertinggi</small>
                        <div class="small">${formatCurrency(peakYear.revenue)}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Fungsi untuk update summary bulanan
function updateMonthlySummary(data, stats) {
    const summaryContainer = document.getElementById('tableSummary');
    if (!summaryContainer) return;
    
    summaryContainer.innerHTML = `
        <div class="row">
            <div class="col-md-3 col-6 mb-3">
                <div class="card border-0 bg-light">
                    <div class="card-body text-center p-3">
                        <h5 class="card-title text-primary mb-1">12</h5>
                        <small class="text-muted">Total Bulan</small>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6 mb-3">
                <div class="card border-0 bg-light">
                    <div class="card-body text-center p-3">
                        <h5 class="card-title text-success mb-1">${formatCurrency(stats.totalMonthlyRevenue)}</h5>
                        <small class="text-muted">Total Pendapatan</small>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6 mb-3">
                <div class="card border-0 bg-light">
                    <div class="card-body text-center p-3">
                        <h5 class="card-title text-warning mb-1">${formatCurrency(stats.averageMonthlyRevenue)}</h5>
                        <small class="text-muted">Rata-rata per Bulan</small>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6 mb-3">
                <div class="card border-0 bg-light">
                    <div class="card-body text-center p-3">
                        <h5 class="card-title text-info mb-1">${stats.peakMonth}</h5>
                        <small class="text-muted">Bulan Tertinggi</small>
                        <div class="small">${formatCurrency(stats.peakMonthRevenue)}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Fungsi untuk drill-down dari tabel
function drillToTableYear(year) {
    // Update chart drill state
    window.drillState.revenueYear.currentMode = 'monthly';
    window.drillState.revenueYear.selectedYear = year;
    
    // Update filter dropdown
    document.getElementById('tableDataFilter').value = 'monthly';
    
    // Update UI
    document.getElementById('revenueYearChartTitle').innerHTML =
        `<i class="fas fa-chart-line me-2"></i>Tren Pendapatan Penjualan Bulanan (${year})`;
    document.getElementById('revenueYearChartSubtitle').textContent =
        `Analisis Perkembangan Pendapatan Bulanan pada Tahun ${year}`;
    
    // Update drill info
    const drillInfo = document.getElementById('revenueYearDrillInfo');
    if (drillInfo) {
        drillInfo.style.display = 'inline';
    }
    
    // Update tahun saat ini
    const currentYearSpan = document.getElementById('currentRevenueYear');
    if (currentYearSpan) {
        currentYearSpan.textContent = year;
    }
    
    // Tampilkan tombol kembali
    document.getElementById('revenueYearChartBackBtn').style.display = 'block';
    
    // Sembunyikan instruksi
    const instructions = document.getElementById('revenueYearChartInstructions');
    if (instructions) {
        instructions.style.display = 'none';
    }
    
    // Reload chart dengan data bulanan
    initRevenueYearChart();
}



// FUNGSI UTILITY
// =============================================

// Fungsi untuk format angka dengan separator
function formatNumber(num) {
    return num.toLocaleString('id-ID');
}

// Fungsi untuk format mata uang
function formatCurrency(amount) {
    return '$' + amount.toLocaleString('id-ID', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
}

// Fungsi untuk menghitung tren
function calculateTrend(current, previous) {
    if (!previous || previous === 0) return null;
    const change = ((current - previous) / previous) * 100;
    return change;
}

// Fungsi untuk mendapatkan icon tren
function getTrendIcon(trend) {
    if (trend > 5) {
        return '<i class="fas fa-arrow-up text-success" title="Naik signifikan"></i>';
    } else if (trend > 0) {
        return '<i class="fas fa-arrow-up text-success" style="opacity: 0.7" title="Sedikit naik"></i>';
    } else if (trend < -5) {
        return '<i class="fas fa-arrow-down text-danger" title="Turun signifikan"></i>';
    } else if (trend < 0) {
        return '<i class="fas fa-arrow-down text-danger" style="opacity: 0.7" title="Sedikit turun"></i>';
    } else {
        return '<i class="fas fa-minus text-warning" title="Stabil"></i>';
    }
}

// Fungsi untuk mendapatkan warna berdasarkan ranking
function getRankColor(rank) {
    if (rank === 1) return 'warning';
    if (rank === 2) return 'secondary';
    if (rank === 3) return 'info';
    return 'light text-dark';
}

// Fungsi untuk menampilkan loading tabel
function showTableLoading() {
    const loading = document.getElementById('tableLoading');
    const container = document.getElementById('tableContainer');
    if (loading && container) {
        loading.style.display = 'block';
        container.style.display = 'none';
    }
}

// Fungsi untuk menyembunyikan loading tabel
function hideTableLoading() {
    const loading = document.getElementById('tableLoading');
    const container = document.getElementById('tableContainer');
    if (loading && container) {
        loading.style.display = 'none';
        container.style.display = 'block';
    }
}

// Fungsi untuk menampilkan error tabel
function showTableError(message) {
    const tableBody = document.getElementById('revenueTableBody');
    if (tableBody) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-5">
                    <div class="text-danger">
                        <i class="fas fa-exclamation-triangle fa-2x mb-3"></i>
                        <p class="mb-0">${message}</p>
                    </div>
                </td>
            </tr>
        `;
    }
}

// Update legend dan statistik
function updateRevenueYearLegend(config, isMonthly) {
    const legendContainer = document.getElementById('revenueYearChartLegend');
    if (!legendContainer) return;

    const data = config.data;
    const stats = data.stats;
    
    let html = '';
    
    if (isMonthly) {
        // Legend untuk view bulanan
        html = `
            <div class="col-md-12">
                <div class="card border-0 bg-light">
                    <div class="card-body p-3">
                        <div class="row">
                            <div class="col-md-3 mb-3 mb-md-0">
                                <div class="text-center">
                                    <h5 class="mb-1 text-primary fw-bold">${formatCurrency(stats.totalMonthlyRevenue)}</h5>
                                    <small class="text-muted">Total Pendapatan</small>
                                </div>
                            </div>
                            <div class="col-md-3 mb-3 mb-md-0">
                                <div class="text-center">
                                    <h5 class="mb-1 text-success fw-bold">${formatCurrency(stats.averageMonthlyRevenue)}</h5>
                                    <small class="text-muted">Rata-rata per Bulan</small>
                                </div>
                            </div>
                            <div class="col-md-3 mb-3 mb-md-0">
                                <div class="text-center">
                                    <h5 class="mb-1 text-warning fw-bold">${stats.peakMonth}</h5>
                                    <small class="text-muted">Bulan Tertinggi</small>
                                    <div class="small text-muted">${formatCurrency(stats.peakMonthRevenue)}</div>
                                </div>
                            </div>
                            <div class="col-md-3">
                                <div class="text-center">
                                    <h5 class="mb-1 text-info fw-bold">${stats.lowestMonth}</h5>
                                    <small class="text-muted">Bulan Terendah</small>
                                    <div class="small text-muted">${formatCurrency(stats.lowestMonthRevenue)}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else {
        // Legend untuk view tahunan
        html = `
            <div class="col-md-12">
                <div class="card border-0 bg-light">
                    <div class="card-body p-3">
                        <div class="row">
                            <div class="col-md-3 mb-3 mb-md-0">
                                <div class="text-center">
                                    <h5 class="mb-1 text-primary fw-bold">${formatCurrency(stats.totalRevenue)}</h5>
                                    <small class="text-muted">Total Pendapatan</small>
                                </div>
                            </div>
                            <div class="col-md-3 mb-3 mb-md-0">
                                <div class="text-center">
                                    <h5 class="mb-1 text-success fw-bold">${formatCurrency(stats.averageRevenue)}</h5>
                                    <small class="text-muted">Rata-rata per Tahun</small>
                                </div>
                            </div>
                            <div class="col-md-3 mb-3 mb-md-0">
                                <div class="text-center">
                                    <h5 class="mb-1 text-warning fw-bold">${stats.highestYear}</h5>
                                    <small class="text-muted">Tahun Tertinggi</small>
                                    <div class="small text-muted">${formatCurrency(stats.highestRevenue)}</div>
                                </div>
                            </div>
                            <div class="col-md-3">
                                <div class="text-center">
                                    <h5 class="mb-1 text-info fw-bold">${stats.growthRate > 0 ? '+' : ''}${stats.growthRate}%</h5>
                                    <small class="text-muted">Pertumbuhan</small>
                                    <div class="small text-muted">${stats.startYear} - ${stats.endYear}</div>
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

// Tambahkan CSS styling untuk chart dan tabel
function addRevenueYearChartStyles() {
    if (!document.querySelector('#revenue-year-chart-styles')) {
        const styleEl = document.createElement('style');
        styleEl.id = 'revenue-year-chart-styles';
        styleEl.textContent = `
            .revenue-year-chart-container {
                position: relative;
            }
            
            .revenue-year-chart-container .chart-drill-info {
                background: linear-gradient(135deg, 
                    rgba(255, 107, 139, 0.1), 
                    rgba(104, 97, 207, 0.1));
                border-radius: 8px;
                padding: 12px 15px;
                margin-bottom: 20px;
                border-left: 4px solid #FF6B8B;
            }
            
            .revenue-year-chart-container .chart-drill-info .info-title {
                color: #FF6B8B;
                font-weight: 600;
                font-size: 0.9rem;
                margin-bottom: 5px;
                display: flex;
                align-items: center;
                gap: 8px;
            }
            
            .revenue-year-chart-container .chart-drill-info .info-title i {
                font-size: 1rem;
            }
            
            .revenue-year-chart-container .chart-drill-info .info-text {
                color: #6c757d;
                font-size: 0.85rem;
                line-height: 1.4;
            }
            
            .revenue-year-point-hover {
                transform: scale(1.2);
                transition: transform 0.2s ease;
            }
            
            .revenue-year-line-hover {
                stroke-width: 4px;
                transition: stroke-width 0.2s ease;
            }
            
            /* Tabel Styling */
            #revenueDataTable {
                font-size: 0.9rem;
            }
            
            #revenueDataTable thead th {
                background: linear-gradient(135deg, #f8f9ff, #e9ecef);
                border-bottom: 2px solid #dee2e6;
                font-weight: 600;
                color: #495057;
            }
            
            #revenueDataTable tbody tr:hover {
                background-color: rgba(255, 107, 139, 0.05);
                transition: background-color 0.2s ease;
            }
            
            #revenueDataTable .table-action-btn {
                padding: 3px 8px;
                font-size: 0.8rem;
                transition: all 0.2s ease;
            }
            
            #revenueDataTable .table-action-btn:hover {
                transform: translateY(-1px);
                box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
            }
            
            .table-summary-card {
                border-radius: 8px;
                background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);
                border: 1px solid #e3e6f0;
                transition: all 0.3s ease;
            }
            
            .table-summary-card:hover {
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
            }
            
            .table-summary-card .card-title {
                font-size: 1.1rem;
                font-weight: 700;
                margin-bottom: 0.25rem;
            }
            
            .table-summary-card small {
                font-size: 0.8rem;
            }
            
            .table-summary-card .small {
                font-size: 0.75rem;
                color: #6c757d;
            }
            
            .chart-back-btn {
                background: linear-gradient(135deg, #6c757d, #495057);
                color: white;
                border: none;
                padding: 6px 12px;
                border-radius: 6px;
                font-weight: 500;
                font-size: 0.85rem;
                transition: all 0.3s ease;
                display: inline-flex;
                align-items: center;
                gap: 5px;
            }
            
            .chart-back-btn:hover {
                background: linear-gradient(135deg, #5a6268, #343a40);
                transform: translateY(-2px);
                box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
            }
            
            .chart-back-btn:active {
                transform: translateY(0);
            }
            
            .chart-instruction-badge {
                background: rgba(40, 167, 69, 0.15);
                color: #28a745;
                border: 1px solid rgba(40, 167, 69, 0.3);
                font-size: 0.8rem;
                font-weight: 500;
            }
            
            .chart-instruction-badge i {
                font-size: 0.8rem;
            }
            
            /* Filter dropdown styling */
            .table-filter-select {
                border: 1px solid #dee2e6;
                border-radius: 6px;
                padding: 5px 10px;
                font-size: 0.85rem;
                transition: all 0.2s ease;
            }
            
            .table-filter-select:focus {
                border-color: #6861cf;
                box-shadow: 0 0 0 0.2rem rgba(104, 97, 207, 0.25);
            }
            
            /* Loading overlay untuk tabel */
            #tableLoading {
                min-height: 200px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
            }
            
            /* Responsive design */
            @media (max-width: 768px) {
                .revenue-year-chart-container .chart-drill-info {
                    padding: 10px;
                }
                
                #revenueDataTable {
                    font-size: 0.8rem;
                }
                
                #revenueDataTable th,
                #revenueDataTable td {
                    padding: 8px 5px;
                }
                
                .table-summary-card .card-title {
                    font-size: 1rem;
                }
                
                .chart-back-btn {
                    padding: 5px 10px;
                    font-size: 0.8rem;
                }
                
            }
            
            @media (max-width: 576px) {
                .revenue-year-legend-card .row > div,
                .table-summary-card .row > div {
                    margin-bottom: 15px;
                }
                
                .revenue-year-legend-card .row > div:last-child,
                .table-summary-card .row > div:last-child {
                    margin-bottom: 0;
                }
                
                .chart-instruction-badge {
                    font-size: 0.75rem;
                    padding: 4px 8px;
                }
                
                #tableDataFilter {
                    width: 120px !important;
                }
            }
            
            /* Animasi untuk chart container dan tabel */
            .revenue-year-chart-container,
            #tableContainer {
                animation: fadeInUp 0.6s ease-out;
            }
            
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
            
            /* Animasi untuk baris tabel baru */
            @keyframes tableRowFadeIn {
                from {
                    opacity: 0;
                    transform: translateY(10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            #revenueDataTable tbody tr {
                animation: tableRowFadeIn 0.3s ease-out;
            }
            
            /* Animasi untuk titik chart pada hover */
            @keyframes pointPulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.3); }
                100% { transform: scale(1.2); }
            }
            
            /* Highlight untuk tahun/bulan yang dipilih di chart */
            .chart-highlight {
                animation: highlightPulse 1.5s ease-in-out infinite;
            }
            
            @keyframes highlightPulse {
                0% { opacity: 0.7; }
                50% { opacity: 1; }
                100% { opacity: 0.7; }
            }
        `;
        document.head.appendChild(styleEl);
    }
}

// Inisialisasi chart dan tabel ketika DOM siap
document.addEventListener('DOMContentLoaded', function () {
    // Tambahkan styles
    addRevenueYearChartStyles();
    
    // Tunggu data tersedia
    const checkDataInterval = setInterval(() => {
        if (window.revenueYearData && document.getElementById('revenueYearChart')) {
            clearInterval(checkDataInterval);
            
            // Inisialisasi chart
            initRevenueYearChart();
            
            // Inisialisasi tabel dengan data tahunan
            setTimeout(() => {
                loadYearlyTableData();
            }, 500);
            
            // Event listener untuk filter dropdown
            const filterSelect = document.getElementById('tableDataFilter');
            if (filterSelect) {
                filterSelect.addEventListener('change', function() {
                    if (this.value === 'yearly') {
                        // Kembali ke view tahunan
                        resetRevenueYearChart();
                    } else if (this.value === 'monthly' && currentSelectedYear) {
                        // Tampilkan data bulanan untuk tahun yang dipilih
                        if (!currentSelectedYear) {
                            // Jika belum ada tahun yang dipilih, gunakan tahun pertama
                            const data = window.revenueYearData.yearly;
                            if (data.labels && data.labels.length > 0) {
                                currentSelectedYear = data.labels[0];
                                drillToRevenueYear(currentSelectedYear);
                            }
                        } else {
                            drillToRevenueYear(currentSelectedYear);
                        }
                    }
                });
            }
        }
    }, 100);
});

// Fungsi untuk menampilkan pesan loading chart
function showChartLoading(message = 'Memuat data...') {
    const ctx = document.getElementById('revenueYearChart');
    if (ctx) {
        const parent = ctx.parentElement;
        const loadingHtml = `
            <div class="chart-loading-overlay" style="
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(255, 255, 255, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 100;
                border-radius: 8px;
            ">
                <div class="text-center">
                    <div class="spinner-border text-primary mb-3" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <p class="text-muted mb-0">${message}</p>
                </div>
            </div>
        `;
        
        // Tambahkan loading overlay
        const loadingDiv = document.createElement('div');
        loadingDiv.innerHTML = loadingHtml;
        parent.appendChild(loadingDiv.firstElementChild);
        
        return loadingDiv;
    }
    return null;
}

// Fungsi untuk menghapus loading overlay chart
function hideChartLoading() {
    const overlay = document.querySelector('.chart-loading-overlay');
    if (overlay) {
        overlay.remove();
    }
}