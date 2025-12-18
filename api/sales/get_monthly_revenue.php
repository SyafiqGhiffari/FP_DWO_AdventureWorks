<?php
require_once '../../koneksi.php'; // Sesuaikan path sesuai struktur folder

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

$year = isset($_GET['year']) ? intval($_GET['year']) : date('Y');

try {
    // Query untuk mendapatkan data pendapatan per bulan pada tahun tertentu
    $sql = "SELECT 
                MONTH(OrderDate) as month,
                COUNT(DISTINCT SalesOrderID) as total_orders,
                ROUND(SUM(TotalDue), 2) as total_revenue,
                ROUND(AVG(TotalDue), 2) as avg_order_value,
                ROUND((SUM(TotalDue) * 100.0 / 
                    (SELECT SUM(TotalDue) 
                     FROM salesorder_header 
                     WHERE YEAR(OrderDate) = ?)), 2) as percentage
            FROM salesorder_header 
            WHERE YEAR(OrderDate) = ?
            GROUP BY MONTH(OrderDate)
            ORDER BY month";

    $stmt = $mysqli->prepare($sql);
    $stmt->bind_param("ii", $year, $year);
    $stmt->execute();
    $result = $stmt->get_result();

    $response = [
        'success' => true,
        'data' => [
            'labels' => [],
            'data' => [],        // Jumlah pesanan
            'totals' => [],      // Total pendapatan
            'avgValues' => [],   // Nilai rata-rata pesanan
            'percentages' => [], // Persentase kontribusi
            'monthDetails' => [],
            'stats' => [
                'totalMonthlyRevenue' => 0,
                'averageMonthlyRevenue' => 0,
                'peakMonth' => '',
                'peakMonthRevenue' => 0,
                'peakMonthPercentage' => 0,
                'lowestMonth' => '',
                'lowestMonthRevenue' => 0,
                'totalMonths' => 0,
                'year' => $year
            ]
        ]
    ];

    // Array nama bulan
    $monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

    // Inisialisasi semua bulan dengan 0
    $monthlyData = [];
    for ($i = 1; $i <= 12; $i++) {
        $monthlyData[$i] = [
            'month' => $i,
            'monthName' => $monthNames[$i-1],
            'orders' => 0,
            'revenue' => 0,
            'avg_order_value' => 0,
            'percentage' => 0
        ];
    }

    // Isi data yang ada
    $totalMonthlyRevenue = 0;
    $totalMonthsWithData = 0;
    $peakMonth = '';
    $peakMonthRevenue = 0;
    $lowestMonth = '';
    $lowestMonthRevenue = PHP_FLOAT_MAX;

    while ($row = $result->fetch_assoc()) {
        $month = intval($row['month']);
        if ($month >= 1 && $month <= 12) {
            $monthlyData[$month]['orders'] = (int)$row['total_orders'];
            $monthlyData[$month]['revenue'] = (float)$row['total_revenue'];
            $monthlyData[$month]['avg_order_value'] = (float)$row['avg_order_value'];
            $monthlyData[$month]['percentage'] = (float)$row['percentage'];
            
            $totalMonthlyRevenue += (float)$row['total_revenue'];
            $totalMonthsWithData++;
            
            // Cari bulan dengan pendapatan tertinggi
            if ((float)$row['total_revenue'] > $peakMonthRevenue) {
                $peakMonthRevenue = (float)$row['total_revenue'];
                $peakMonth = $monthNames[$month-1];
            }
            
            // Cari bulan dengan pendapatan terendah
            if ((float)$row['total_revenue'] < $lowestMonthRevenue && (float)$row['total_revenue'] > 0) {
                $lowestMonthRevenue = (float)$row['total_revenue'];
                $lowestMonth = $monthNames[$month-1];
            }
        }
    }

    // Format data untuk response
    foreach ($monthlyData as $monthData) {
        $response['data']['labels'][] = $monthData['monthName'];
        $response['data']['data'][] = $monthData['orders'];
        $response['data']['totals'][] = $monthData['revenue'];
        $response['data']['avgValues'][] = $monthData['avg_order_value'];
        $response['data']['percentages'][] = $monthData['percentage'];
        $response['data']['monthDetails'][] = $monthData;
    }

    // Hitung statistik
    $response['data']['stats']['totalMonthlyRevenue'] = round($totalMonthlyRevenue, 2);
    $response['data']['stats']['averageMonthlyRevenue'] = $totalMonthsWithData > 0 ? 
        round($totalMonthlyRevenue / $totalMonthsWithData, 2) : 0;
    $response['data']['stats']['peakMonth'] = $peakMonth ?: 'N/A';
    $response['data']['stats']['peakMonthRevenue'] = round($peakMonthRevenue, 2);
    
    // Hitung persentase bulan puncak
    if ($totalMonthlyRevenue > 0 && $peakMonthRevenue > 0) {
        $response['data']['stats']['peakMonthPercentage'] = 
            round(($peakMonthRevenue / $totalMonthlyRevenue * 100), 2);
    }
    
    $response['data']['stats']['lowestMonth'] = $lowestMonth ?: 'N/A';
    $response['data']['stats']['lowestMonthRevenue'] = round($lowestMonthRevenue, 2);
    $response['data']['stats']['totalMonths'] = $totalMonthsWithData;

    // TAMBAHAN: Data untuk tabel cross-filtering
    $response['tableData'] = [
        'year' => $year,
        'months' => array_values($monthlyData),
        'summary' => [
            'total_revenue' => $totalMonthlyRevenue,
            'total_orders' => array_sum(array_column($monthlyData, 'orders')),
            'average_revenue' => $totalMonthsWithData > 0 ? 
                round($totalMonthlyRevenue / $totalMonthsWithData, 2) : 0,
            'peak_month' => $peakMonth,
            'peak_revenue' => $peakMonthRevenue
        ]
    ];

    echo json_encode($response);

} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'error' => 'Database error: ' . $e->getMessage(),
        'data' => null,
        'tableData' => null
    ]);
}
?>