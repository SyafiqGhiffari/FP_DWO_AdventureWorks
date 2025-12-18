<?php
// api/sales/get_monthly_sales.php

// Enable CORS jika diperlukan
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Include database connection
require_once '../../koneksi.php'; // Sesuaikan path dengan struktur folder

// Cek jika request adalah OPTIONS (preflight)
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Set header untuk JSON
header('Content-Type: application/json');

// Get year parameter
$year = isset($_GET['year']) ? intval($_GET['year']) : date('Y');

// Validasi tahun
if ($year < 2000 || $year > 2025) {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid year parameter',
        'year' => $year
    ]);
    exit();
}

// Query untuk mendapatkan data penjualan bulanan
$sql = "SELECT 
            MONTH(OrderDate) as month,
            COUNT(*) as total_orders,
            ROUND(SUM(TotalDue), 2) as total_revenue
        FROM salesorder_header 
        WHERE YEAR(OrderDate) = ?
        AND OrderDate IS NOT NULL
        GROUP BY MONTH(OrderDate)
        ORDER BY month";

$stmt = $mysqli->prepare($sql);
$stmt->bind_param("i", $year);
$stmt->execute();
$result = $stmt->get_result();

// Inisialisasi response
$response = [
    'success' => true,
    'year' => $year,
    'labels' => [],
    'data' => [],
    'revenues' => [],
    'stats' => []
];

// Array nama bulan
$monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Inisialisasi semua bulan dengan 0
for ($i = 1; $i <= 12; $i++) {
    $response['labels'][] = $monthNames[$i-1];
    $response['data'][] = 0;
    $response['revenues'][] = 0;
}

// Isi data yang ada
$monthly_orders = [];
$monthly_revenues = [];

while ($row = $result->fetch_assoc()) {
    $monthIndex = intval($row['month']) - 1;
    if ($monthIndex >= 0 && $monthIndex < 12) {
        $response['data'][$monthIndex] = (int)$row['total_orders'];
        $response['revenues'][$monthIndex] = (float)$row['total_revenue'];
        $monthly_orders[] = (int)$row['total_orders'];
        $monthly_revenues[] = (float)$row['total_revenue'];
    }
}

// Hitung statistik
$total_monthly_orders = array_sum($response['data']);
$avg_monthly_orders = count($monthly_orders) > 0 ? round($total_monthly_orders / count($monthly_orders), 0) : 0;

// Cari bulan dengan penjualan tertinggi
$peak_month_index = array_search(max($response['data']), $response['data']);
$peak_month = $peak_month_index !== false ? $response['labels'][$peak_month_index] : 'N/A';
$peak_month_orders = $peak_month_index !== false ? $response['data'][$peak_month_index] : 0;

// Cari bulan dengan pendapatan tertinggi
$peak_revenue_month_index = array_search(max($response['revenues']), $response['revenues']);
$peak_revenue_month = $peak_revenue_month_index !== false ? $response['labels'][$peak_revenue_month_index] : 'N/A';
$peak_revenue_month_amount = $peak_revenue_month_index !== false ? $response['revenues'][$peak_revenue_month_index] : 0;

$response['stats'] = [
    'totalMonthlyOrders' => $total_monthly_orders,
    'avgMonthlyOrders' => $avg_monthly_orders,
    'peakMonth' => $peak_month,
    'peakMonthOrders' => $peak_month_orders,
    'peakRevenueMonth' => $peak_revenue_month,
    'peakRevenueMonthAmount' => $peak_revenue_month_amount,
    'year' => $year
];

// Tambahkan timestamp untuk debugging
$response['timestamp'] = date('Y-m-d H:i:s');
$response['query_executed'] = true;

echo json_encode($response);

// Tutup koneksi
$stmt->close();
?>