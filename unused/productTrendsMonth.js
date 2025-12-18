// // productTrendsMonth.js
// document.addEventListener('DOMContentLoaded', function() {
//     // Cek apakah chart container ada
//     const chartContainer = document.getElementById('productTrendsMonthChart');
//     if (!chartContainer) return;
    
//     // Buat wrapper khusus untuk chart ini
//     const chartCard = chartContainer.closest('.card');
//     if (!chartCard) return;
    
//     // Tambahkan ID unik untuk card ini
//     const uniqueId = 'product-trends-month-' + Date.now();
//     chartCard.setAttribute('data-chart-id', uniqueId);
    
//     // Tambahkan class khusus untuk styling
//     chartCard.classList.add('product-trends-chart');
    
//     // Tambahkan styling CSS yang scoped
//     addChartStyles(uniqueId);
    
//     // Inisialisasi chart tren penjualan produk bulanan
//     let productTrendsMonthChart = null;
//     let isLegendExpanded = true;
//     let currentYear = 'all';
    
//     // Palet warna untuk tahun yang berbeda
//     const yearColors = {
//         2001: { 
//             primary: "#FF6384", 
//             light: "rgba(255, 99, 132, 0.1)",
//             gradient: "linear-gradient(135deg, #FF6384 0%, #FF9A9E 100%)"
//         },
//         2002: { 
//             primary: "#4BC0C0", 
//             light: "rgba(75, 192, 192, 0.1)",
//             gradient: "linear-gradient(135deg, #4BC0C0 0%, #6DD5FA 100%)"
//         },
//         2003: { 
//             primary: "#FFCE56", 
//             light: "rgba(255, 206, 86, 0.1)",
//             gradient: "linear-gradient(135deg, #FFCE56 0%, #FFD166 100%)"
//         },
//         2004: { 
//             primary: "#9966FF", 
//             light: "rgba(153, 102, 255, 0.1)",
//             gradient: "linear-gradient(135deg, #9966FF 0%, #C9AFFF 100%)"
//         },
//         "all": { 
//             primary: "#36A2EB", 
//             light: "rgba(54, 162, 235, 0.1)",
//             gradient: "linear-gradient(135deg, #36A2EB 0%, #8EC5FC 100%)"
//         }
//     };
    
//     // Nama bulan dalam format Indonesia
//     const monthNames = [
//         "Januari", "Februari", "Maret", "April", "Mei", "Juni",
//         "Juli", "Agustus", "September", "Oktober", "November", "Desember"
//     ];
    
//     // Nama bulan pendek untuk label chart
//     const monthNamesShort = [
//         "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
//         "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
//     ];
    
//     // Fungsi untuk menambahkan styling CSS yang scoped
//     function addChartStyles(containerId) {
//         const style = document.createElement('style');
//         style.textContent = `
//             /* ===== STYLING UNTUK PRODUCT TRENDS MONTH CHART ===== */
//             /* Styling hanya untuk card dengan data-chart-id="${containerId}" */
//             [data-chart-id="${containerId}"] .year-filter-container {
//                 background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//                 border-radius: 12px;
//                 padding: 15px;
//                 margin-bottom: 20px;
//                 box-shadow: 0 4px 15px rgba(102, 126, 234, 0.2);
//             }
            
//             [data-chart-id="${containerId}"] .filter-label {
//                 color: white;
//                 font-weight: 600;
//                 margin-bottom: 12px;
//                 font-size: 0.9rem;
//                 display: flex;
//                 align-items: center;
//                 gap: 8px;
//             }
            
//             [data-chart-id="${containerId}"] .filter-label i {
//                 font-size: 1.1rem;
//             }
            
//             [data-chart-id="${containerId}"] .year-filter-group {
//                 display: flex;
//                 flex-wrap: wrap;
//                 gap: 10px;
//                 align-items: center;
//             }
            
//             [data-chart-id="${containerId}"] .year-btn {
//                 min-width: 85px;
//                 padding: 10px 15px;
//                 border: 2px solid rgba(255, 255, 255, 0.2);
//                 background: rgba(255, 255, 255, 0.1);
//                 backdrop-filter: blur(10px);
//                 color: white;
//                 font-weight: 600;
//                 border-radius: 12px;
//                 transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
//                 font-size: 0.9rem;
//                 position: relative;
//                 overflow: hidden;
//                 cursor: pointer;
//                 display: flex;
//                 align-items: center;
//                 justify-content: center;
//                 gap: 8px;
//             }
            
//             [data-chart-id="${containerId}"] .year-btn::before {
//                 content: '';
//                 position: absolute;
//                 top: 0;
//                 left: -100%;
//                 width: 100%;
//                 height: 100%;
//                 background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
//                 transition: 0.5s;
//             }
            
//             [data-chart-id="${containerId}"] .year-btn:hover::before {
//                 left: 100%;
//             }
            
//             [data-chart-id="${containerId}"] .year-btn:hover {
//                 border-color: white;
//                 transform: translateY(-3px) scale(1.05);
//                 box-shadow: 0 8px 25px rgba(255, 255, 255, 0.3);
//             }
            
//             [data-chart-id="${containerId}"] .year-btn.active {
//                 background: white;
//                 color: #667eea;
//                 border-color: white;
//                 transform: translateY(-2px);
//                 box-shadow: 0 6px 20px rgba(255, 255, 255, 0.4);
//             }
            
//             [data-chart-id="${containerId}"] .year-btn.active:hover {
//                 transform: translateY(-3px) scale(1.05);
//             }
            
//             [data-chart-id="${containerId}"] .year-btn i {
//                 font-size: 0.95rem;
//             }
            
//             /* Styling untuk chart container */
//             [data-chart-id="${containerId}"] .chart-container {
//                 position: relative;
//                 height: 450px;
//                 background: linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%);
//                 border-radius: 16px;
//                 padding: 25px;
//                 border: 1px solid #e9ecef;
//                 box-shadow: 
//                     0 4px 6px rgba(0, 0, 0, 0.05),
//                     inset 0 1px 0 rgba(255, 255, 255, 0.5);
//             }
            
//             /* Styling untuk legend container */
//             [data-chart-id="${containerId}"] .chart-legend-container {
//                 background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
//                 border-radius: 16px;
//                 padding: 25px;
//                 margin-top: 25px;
//                 border: 1px solid #e2e8f0;
//                 box-shadow: 
//                     0 10px 25px -5px rgba(0, 0, 0, 0.05),
//                     0 8px 10px -6px rgba(0, 0, 0, 0.01);
//                 position: relative;
//                 overflow: hidden;
//             }
            
//             [data-chart-id="${containerId}"] .chart-legend-container::before {
//                 content: '';
//                 position: absolute;
//                 top: 0;
//                 left: 0;
//                 right: 0;
//                 height: 4px;
//                 background: linear-gradient(90deg, #667eea, #764ba2);
//                 border-radius: 4px 4px 0 0;
//             }
            
//             [data-chart-id="${containerId}"] .legend-header {
//                 display: flex;
//                 justify-content: space-between;
//                 align-items: center;
//                 cursor: pointer;
//                 padding-bottom: 15px;
//                 margin-bottom: 20px;
//                 border-bottom: 2px solid #edf2f7;
//                 background: linear-gradient(90deg, #667eea, #764ba2);
//             }
            
//             [data-chart-id="${containerId}"] .legend-title {
//                 font-weight: 700;
//                 color: white;
//                 font-size: 1.55rem;
//                 margin: 0;
//                 display: flex;
//                 align-items: center;
//                 gap: 12px;
//             }
            
//             [data-chart-id="${containerId}"] .legend-title::before {
//                 content: '📊';
//                 font-size: 1.8rem;
//             }
            
//             [data-chart-id="${containerId}"] .legend-toggle {
//                 background: white;
//                 color: black;
//                 border: none;
//                 padding: 10px 20px;
//                 border-radius: 10px;
//                 font-weight: 600;
//                 cursor: pointer;
//                 transition: all 0.3s ease;
//                 display: flex;
//                 align-items: center;
//                 gap: 8px;
//                 box-shadow: 0 4px 15px rgba(102, 126, 234, 0.2);
//             }
            
//             [data-chart-id="${containerId}"] .legend-toggle:hover {
//                 transform: translateY(-2px);
//                 box-shadow: 0 6px 20px rgba(102, 126, 234, 0.3);
//             }
            
//             [data-chart-id="${containerId}"] .legend-content {
//                 overflow: hidden;
//                 transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
//             }
            
//             [data-chart-id="${containerId}"] .legend-content.collapsed {
//                 max-height: 0;
//                 opacity: 0;
//             }
            
//             [data-chart-id="${containerId}"] .legend-content.expanded {
//                 max-height: 600px;
//                 opacity: 1;
//             }
            
//             [data-chart-id="${containerId}"] .legend-grid {
//                 display: grid;
//                 grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//                 gap: 20px;
//             }
            
//             [data-chart-id="${containerId}"] .legend-card {
//                 background: white;
//                 border-radius: 12px;
//                 padding: 20px;
//                 border: 1px solid #e2e8f0;
//                 box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
//                 transition: all 0.3s ease;
//                 position: relative;
//                 overflow: hidden;
//             }
            
//             [data-chart-id="${containerId}"] .legend-card:hover {
//                 transform: translateY(-5px);
//                 box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
//             }
            
//             [data-chart-id="${containerId}"] .legend-card::before {
//                 content: '';
//                 position: absolute;
//                 top: 0;
//                 left: 0;
//                 width: 100%;
//                 height: 4px;
//                 background: linear-gradient(90deg, #667eea, #764ba2);
//             }
            
//             [data-chart-id="${containerId}"] .legend-card-header {
//                 display: flex;
//                 align-items: center;
//                 gap: 15px;
//                 margin-bottom: 15px;
//             }
            
//             [data-chart-id="${containerId}"] .legend-icon {
//                 width: 50px;
//                 height: 50px;
//                 border-radius: 12px;
//                 display: flex;
//                 align-items: center;
//                 justify-content: center;
//                 font-size: 1.5rem;
//                 color: white;
//                 box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
//             }
            
//             [data-chart-id="${containerId}"] .legend-card-title {
//                 font-weight: 700;
//                 color: #2d3748;
//                 font-size: 1.1rem;
//                 margin: 0;
//             }
            
//             [data-chart-id="${containerId}"] .legend-card-subtitle {
//                 color: #718096;
//                 font-size: 0.875rem;
//                 margin: 0;
//                 line-height: 1.5;
//             }
            
//             [data-chart-id="${containerId}"] .legend-stats {
//                 display: grid;
//                 grid-template-columns: repeat(2, 1fr);
//                 gap: 15px;
//                 margin-top: 20px;
//             }
            
//             [data-chart-id="${containerId}"] .stat-item {
//                 text-align: center;
//                 padding: 15px;
//                 background: #f7fafc;
//                 border-radius: 10px;
//                 border: 1px solid #e2e8f0;
//             }
            
//             [data-chart-id="${containerId}"] .stat-value {
//                 font-weight: 800;
//                 font-size: 1.5rem;
//                 color: #2d3748;
//                 margin-bottom: 5px;
//                 line-height: 1;
//             }
            
//             [data-chart-id="${containerId}"] .stat-label {
//                 color: #718096;
//                 font-size: 0.875rem;
//                 font-weight: 500;
//             }
            
//             [data-chart-id="${containerId}"] .legend-info {
//                 background: linear-gradient(135deg, #fdfcfb 0%, #f7f9fc 100%);
//                 border-radius: 12px;
//                 padding: 20px;
//                 margin-top: 20px;
//                 border: 1px dashed #cbd5e0;
//             }
            
//             [data-chart-id="${containerId}"] .info-title {
//                 font-weight: 700;
//                 color: #2d3748;
//                 margin-bottom: 10px;
//                 font-size: 1rem;
//             }
            
//             [data-chart-id="${containerId}"] .info-list {
//                 list-style: none;
//                 padding: 0;
//                 margin: 0;
//             }
            
//             [data-chart-id="${containerId}"] .info-list li {
//                 padding: 8px 0;
//                 color: #4a5568;
//                 font-size: 0.9rem;
//                 display: flex;
//                 align-items: center;
//                 gap: 10px;
//             }
            
//             [data-chart-id="${containerId}"] .info-list li::before {
//                 content: '•';
//                 color: #667eea;
//                 font-weight: bold;
//                 font-size: 1.2rem;
//             }
            
//             /* Responsive adjustments */
//             @media (max-width: 768px) {
//                 [data-chart-id="${containerId}"] .year-filter-group {
//                     justify-content: center;
//                 }
                
//                 [data-chart-id="${containerId}"] .year-btn {
//                     min-width: 70px;
//                     padding: 8px 12px;
//                     font-size: 0.85rem;
//                 }
                
//                 [data-chart-id="${containerId}"] .legend-grid {
//                     grid-template-columns: 1fr;
//                 }
                
//                 [data-chart-id="${containerId}"] .legend-stats {
//                     grid-template-columns: 1fr;
//                 }
                
//                 [data-chart-id="${containerId}"] .chart-container {
//                     padding: 15px;
//                     height: 400px;
//                 }
                
//                 [data-chart-id="${containerId}"] .legend-toggle {
//                     padding: 8px 16px;
//                     font-size: 0.875rem;
//                 }
//             }
            
//             /* Animasi loading */
//             @keyframes shimmer {
//                 0% {
//                     background-position: -200px 0;
//                 }
//                 100% {
//                     background-position: 200px 0;
//                 }
//             }
            
//             [data-chart-id="${containerId}"] .loading {
//                 background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
//                 background-size: 200px 100%;
//                 animation: shimmer 1.5s infinite;
//             }
            
//             /* Styling untuk tooltip chart */
//             .product-trends-tooltip {
//                 background: rgba(255, 255, 255, 0.95) !important;
//                 backdrop-filter: blur(10px);
//                 border-radius: 12px !important;
//                 border: 1px solid rgba(255, 255, 255, 0.2) !important;
//                 box-shadow: 
//                     0 10px 40px rgba(0, 0, 0, 0.1),
//                     0 0 0 1px rgba(255, 255, 255, 0.2) !important;
//                 padding: 20px !important;
//             }
//         `;
//         document.head.appendChild(style);
//     }
    
//     // Fungsi untuk membuat chart
//     function createProductTrendsMonthChart(year = 'all') {
//         const ctx = document.getElementById('productTrendsMonthChart').getContext('2d');
//         currentYear = year;
        
//         // Hancurkan chart sebelumnya jika ada
//         if (productTrendsMonthChart) {
//             productTrendsMonthChart.destroy();
//         }
        
//         let chartData, chartLabel;
        
//         if (year === 'all') {
//             chartData = window.productTrendsMonthAllData;
//             chartLabel = "Semua Tahun";
//         } else {
//             if (window.productTrendsYearlyData[year]) {
//                 chartData = window.productTrendsYearlyData[year];
//                 chartLabel = "Tahun " + year;
//             } else {
//                 chartData = window.productTrendsMonthAllData;
//                 chartLabel = "Tahun " + year + " (Data Tidak Tersedia)";
//             }
//         }
        
//         // Hitung statistik untuk legend
//         const dataValues = chartData.datasets[0].data;
//         const totalSold = dataValues.reduce((a, b) => a + b, 0);
//         const averageSold = Math.round(totalSold / dataValues.length);
//         const maxSold = Math.max(...dataValues);
//         const minSold = Math.min(...dataValues.filter(v => v > 0));
//         const maxMonthIndex = dataValues.indexOf(maxSold);
//         const maxMonthName = monthNames[maxMonthIndex];
        
//         // Dapatkan warna berdasarkan tahun
//         const colors = yearColors[year] || yearColors["all"];
        
//         // Konfigurasi chart
//         const config = {
//             type: 'line',
//             data: {
//                 labels: monthNamesShort,
//                 datasets: [{
//                     label: chartLabel,
//                     data: dataValues,
//                     borderColor: colors.primary,
//                     backgroundColor: colors.light,
//                     pointBackgroundColor: colors.primary,
//                     pointBorderColor: '#ffffff',
//                     pointBorderWidth: 2,
//                     pointRadius: 6,
//                     pointHoverRadius: 10,
//                     borderWidth: 3,
//                     tension: 0.4,
//                     fill: true,
//                     pointStyle: 'circle',
//                     pointHoverBackgroundColor: '#ffffff',
//                     pointHoverBorderColor: colors.primary,
//                     pointHoverBorderWidth: 3
//                 }]
//             },
//             options: {
//                 responsive: true,
//                 maintainAspectRatio: false,
//                 interaction: {
//                     intersect: false,
//                     mode: 'index'
//                 },
//                 plugins: {
//                     legend: {
//                         display: false
//                     },
//                     tooltip: {
//                         mode: 'index',
//                         intersect: false,
//                         backgroundColor: 'rgba(255, 255, 255, 0.95)',
//                         titleColor: '#2d3748',
//                         bodyColor: '#4a5568',
//                         borderColor: 'rgba(226, 232, 240, 0.8)',
//                         borderWidth: 1,
//                         padding: 16,
//                         cornerRadius: 12,
//                         boxPadding: 8,
//                         usePointStyle: true,
//                         callbacks: {
//                             title: function(tooltipItems) {
//                                 const monthIndex = tooltipItems[0].dataIndex;
//                                 return monthNames[monthIndex];
//                             },
//                             label: function(context) {
//                                 return [
//                                     `Tahun: ${chartLabel}`,
//                                     `Penjualan: ${context.parsed.y.toLocaleString('id-ID')} unit`,
//                                     `Performa: ${getPerformanceLevel(context.parsed.y, maxSold)}`
//                                 ];
//                             },
//                             labelColor: function(context) {
//                                 return {
//                                     borderColor: colors.primary,
//                                     backgroundColor: colors.primary,
//                                     borderWidth: 2,
//                                     borderRadius: 6
//                                 };
//                             }
//                         }
//                     }
//                 },
//                 scales: {
//                     x: {
//                         title: {
//                             display: true,
//                             text: 'BULAN',
//                             color: '#718096',
//                             font: {
//                                 size: 13,
//                                 weight: '700',
//                                 family: "'Inter', sans-serif"
//                             },
//                             padding: { top: 10 }
//                         },
//                         grid: {
//                             color: 'rgba(226, 232, 240, 0.5)',
//                             drawBorder: false,
//                             drawTicks: false
//                         },
//                         ticks: {
//                             color: '#718096',
//                             font: {
//                                 size: 12,
//                                 family: "'Inter', sans-serif"
//                             },
//                             padding: 10
//                         }
//                     },
//                     y: {
//                         beginAtZero: true,
//                         title: {
//                             display: true,
//                             text: 'JUMLAH UNIT TERJUAL',
//                             color: '#718096',
//                             font: {
//                                 size: 13,
//                                 weight: '700',
//                                 family: "'Inter', sans-serif"
//                             },
//                             padding: { bottom: 10 }
//                         },
//                         grid: {
//                             color: 'rgba(226, 232, 240, 0.5)',
//                             drawBorder: false
//                         },
//                         ticks: {
//                             color: '#718096',
//                             font: {
//                                 size: 12,
//                                 family: "'Inter', sans-serif"
//                             },
//                             callback: function(value) {
//                                 return value.toLocaleString('id-ID');
//                             },
//                             padding: 8
//                         }
//                     }
//                 },
//                 elements: {
//                     point: {
//                         radius: 6,
//                         hoverRadius: 10,
//                         hoverBorderWidth: 3
//                     },
//                     line: {
//                         tension: 0.4,
//                         borderWidth: 3,
//                         fill: true
//                     }
//                 },
//                 animation: {
//                     duration: 1500,
//                     easing: 'easeOutQuart'
//                 }
//             }
//         };
        
//         // Buat chart baru
//         productTrendsMonthChart = new Chart(ctx, config);
        
//         // Update legend
//         updateLegend(year, {
//             totalSold: totalSold,
//             averageSold: averageSold,
//             maxSold: maxSold,
//             minSold: minSold,
//             maxMonth: maxMonthName
//         }, chartCard.getAttribute('data-chart-id'));
        
//         // Tambahkan efek animasi
//         animateChartLoad();
//     }
    
//     // Fungsi untuk mendapatkan level performa
//     function getPerformanceLevel(value, maxValue) {
//         const percentage = (value / maxValue) * 100;
//         if (percentage >= 80) return '🏆 Sangat Tinggi';
//         if (percentage >= 60) return '👍 Tinggi';
//         if (percentage >= 40) return '📊 Sedang';
//         if (percentage >= 20) return '📉 Rendah';
//         return '⚠️ Sangat Rendah';
//     }
    
//     // Fungsi untuk animasi load chart
//     function animateChartLoad() {
//         const canvas = document.getElementById('productTrendsMonthChart');
//         canvas.style.opacity = '0';
//         canvas.style.transform = 'translateY(20px)';
        
//         setTimeout(() => {
//             canvas.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
//             canvas.style.opacity = '1';
//             canvas.style.transform = 'translateY(0)';
//         }, 100);
//     }
    
//     // Fungsi untuk update legend
//     function updateLegend(year, stats, containerId) {
//         const legendContainer = document.getElementById('productTrendsMonthChartLegend');
//         const colors = yearColors[year] || yearColors["all"];
        
//         const legendHtml = `
//             <div class="chart-legend-container">
//                 <div class="legend-header" id="${containerId}-legendToggle">
//                     <h3 class="legend-title">Analisis Tren Penjualan</h3>
//                     <button class="legend-toggle" id="${containerId}-legendToggleBtn">
//                         <i class="fas ${isLegendExpanded ? 'fa-chevron-up' : 'fa-chevron-down'}"></i>
//                         ${isLegendExpanded ? 'Sembunyikan' : 'Tampilkan'}
//                     </button>
//                 </div>
//                 <div class="legend-content ${isLegendExpanded ? 'expanded' : 'collapsed'}" id="${containerId}-legendContent">
//                     <div class="legend-grid">
//                         <div class="legend-card">
//                             <div class="legend-card-header">
//                                 <div class="legend-icon" style="background: ${colors.gradient};">
//                                     <i class="fas fa-calendar-alt"></i>
//                                 </div>
//                                 <div>
//                                     <h4 class="legend-card-title">${year === 'all' ? 'Semua Tahun' : 'Tahun ' + year}</h4>
//                                     <p class="legend-card-subtitle">Analisis tren penjualan produk bulanan</p>
//                                 </div>
//                             </div>
//                             <div class="legend-stats">
//                                 <div class="stat-item">
//                                     <div class="stat-value" style="color: #667eea;">${stats.totalSold.toLocaleString('id-ID')}</div>
//                                     <div class="stat-label">Total Unit Terjual</div>
//                                 </div>
//                                 <div class="stat-item">
//                                     <div class="stat-value" style="color: #4BC0C0;">${stats.averageSold.toLocaleString('id-ID')}</div>
//                                     <div class="stat-label">Rata-rata per Bulan</div>
//                                 </div>
//                                 <div class="stat-item">
//                                     <div class="stat-value" style="color: #FF6384;">${stats.maxSold.toLocaleString('id-ID')}</div>
//                                     <div class="stat-label">Tertinggi (${stats.maxMonth})</div>
//                                 </div>
//                                 <div class="stat-item">
//                                     <div class="stat-value" style="color: #9966FF;">${stats.minSold.toLocaleString('id-ID')}</div>
//                                     <div class="stat-label">Terendah</div>
//                                 </div>
//                             </div>
//                         </div>
                        
//                         <div class="legend-card">
//                             <div class="legend-card-header">
//                                 <div class="legend-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
//                                     <i class="fas fa-chart-line"></i>
//                                 </div>
//                                 <div>
//                                     <h4 class="legend-card-title">Interpretasi Data</h4>
//                                     <p class="legend-card-subtitle">Cara membaca tren penjualan</p>
//                                 </div>
//                             </div>
//                             <div class="legend-info">
//                                 <h5 class="info-title">📈 Panduan Analisis:</h5>
//                                 <ul class="info-list">
//                                     <li><strong>Pola Musiman:</strong> Identifikasi bulan dengan penjualan tinggi/rendah</li>
//                                     <li><strong>Tren Pertumbuhan:</strong> Lihat kenaikan/penurunan dari bulan ke bulan</li>
//                                     <li><strong>Perbandingan Antar Tahun:</strong> Gunakan filter untuk analisis tahunan</li>
//                                     <li><strong>Puncak Penjualan:</strong> Bulan ${stats.maxMonth} mencapai puncak (${stats.maxSold.toLocaleString('id-ID')} unit)</li>
//                                 </ul>
//                             </div>
//                         </div>
//                     </div>
                    
//                     <div class="legend-info">
//                         <h5 class="info-title">💡 Tips Analisis:</h5>
//                         <ul class="info-list">
//                             <li>Hover pada titik data untuk detail penjualan per bulan</li>
//                             <li>Gunakan filter tahun untuk analisis spesifik periode</li>
//                             <li>Bandingkan pola antar tahun untuk identifikasi tren jangka panjang</li>
//                             <li>Perhatikan pola musiman untuk perencanaan stok</li>
//                         </ul>
//                     </div>
//                 </div>
//             </div>
//         `;
        
//         legendContainer.innerHTML = legendHtml;
        
//         // Setup event listener untuk toggle legend
//         setupLegendToggle(containerId);
//     }
    
//     // Fungsi untuk setup toggle legend
//     function setupLegendToggle(containerId) {
//         const toggleBtn = document.getElementById(`${containerId}-legendToggleBtn`);
//         const legendHeader = document.getElementById(`${containerId}-legendToggle`);
//         const legendContent = document.getElementById(`${containerId}-legendContent`);
        
//         if (toggleBtn && legendHeader) {
//             toggleBtn.addEventListener('click', function(e) {
//                 e.stopPropagation();
//                 toggleLegend(containerId);
//             });
            
//             legendHeader.addEventListener('click', function() {
//                 toggleLegend(containerId);
//             });
//         }
//     }
    
//     // Fungsi untuk toggle legend
//     function toggleLegend(containerId) {
//         const legendContent = document.getElementById(`${containerId}-legendContent`);
//         const toggleBtn = document.getElementById(`${containerId}-legendToggleBtn`);
//         const icon = toggleBtn?.querySelector('i');
        
//         if (legendContent && toggleBtn) {
//             isLegendExpanded = !isLegendExpanded;
            
//             if (isLegendExpanded) {
//                 legendContent.classList.remove('collapsed');
//                 legendContent.classList.add('expanded');
//                 toggleBtn.innerHTML = '<i class="fas fa-chevron-up"></i> Sembunyikan';
//             } else {
//                 legendContent.classList.remove('expanded');
//                 legendContent.classList.add('collapsed');
//                 toggleBtn.innerHTML = '<i class="fas fa-chevron-down"></i> Tampilkan';
//             }
//         }
//     }
    
//     // Fungsi untuk setup tombol filter tahun
//     function setupYearFilterButtons(containerId) {
//         const yearButtons = document.querySelectorAll(`[data-chart-id="${containerId}"] .year-btn`);
        
//         yearButtons.forEach(button => {
//             button.addEventListener('click', function() {
//                 // Hapus kelas active dari semua tombol
//                 yearButtons.forEach(btn => {
//                     btn.classList.remove('active');
//                     btn.style.transform = '';
//                 });
                
//                 // Tambahkan kelas active ke tombol yang diklik
//                 this.classList.add('active');
                
//                 // Ambil tahun dari data attribute
//                 const selectedYear = this.getAttribute('data-year');
                
//                 // Tambahkan efek loading
//                 const canvas = document.getElementById('productTrendsMonthChart');
//                 canvas.classList.add('loading');
                
//                 // Update chart dengan delay untuk animasi
//                 setTimeout(() => {
//                     createProductTrendsMonthChart(selectedYear);
//                     canvas.classList.remove('loading');
//                 }, 300);
//             });
//         });
//     }
    
//     // Fungsi untuk inisialisasi
//     function initializeChart() {
//         // Setup tombol filter tahun
//         setupYearFilterButtons(uniqueId);
        
//         // Buat chart pertama kali
//         createProductTrendsMonthChart('all');
        
//         // Setup event untuk resize
//         window.addEventListener('resize', function() {
//             if (productTrendsMonthChart) {
//                 productTrendsMonthChart.resize();
//             }
//         });
//     }
    
//     // Jalankan inisialisasi
//     initializeChart();
// });