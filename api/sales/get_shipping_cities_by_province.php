<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Koneksi database
require_once '../../koneksi.php'; // Sesuaikan dengan path yang benar

// Ambil parameter
$province_id = isset($_GET['province_id']) ? intval($_GET['province_id']) : 0;
$province_name = isset($_GET['province_name']) ? $_GET['province_name'] : '';

// Validasi input
if ($province_id <= 0) {
    echo json_encode([
        'success' => false,
        'message' => 'Province ID tidak valid',
        'data' => null
    ]);
    exit;
}

// Query untuk mendapatkan data kota berdasarkan provinsi tujuan pengiriman
$sql = "SELECT 
            ad.City as city_name,
            COUNT(soh.SalesOrderID) as total_orders,
            ROUND(SUM(soh.TotalDue), 2) as total_revenue,
            COUNT(DISTINCT soh.CustomerID) as unique_customers,
            ROUND((COUNT(soh.SalesOrderID) * 100.0 / (
                SELECT COUNT(*) 
                FROM salesorder_header soh2
                JOIN address_dimension ad2 ON soh2.ShipToAddressID = ad2.AddressID
                WHERE ad2.StateProvinceID = ?
            )), 2) as percentage
        FROM salesorder_header soh
        JOIN address_dimension ad ON soh.ShipToAddressID = ad.AddressID
        WHERE ad.StateProvinceID = ?
        AND ad.City IS NOT NULL
        AND ad.City != ''
        GROUP BY ad.City
        ORDER BY total_orders DESC
        LIMIT 7";

$stmt = $mysqli->prepare($sql);
if (!$stmt) {
    echo json_encode([
        'success' => false,
        'message' => 'Error preparing statement: ' . $mysqli->error,
        'data' => null
    ]);
    exit;
}

$stmt->bind_param("ii", $province_id, $province_id);
$stmt->execute();
$result = $stmt->get_result();

$data = [
    'labels' => [],
    'data' => [],
    'revenues' => [],
    'percentages' => [],
    'customers' => [],
    'cityDetails' => [],
    'stats' => [
        'totalCityOrders' => 0,
        'totalCityRevenue' => 0,
        'totalCities' => 0,
        'avgCityOrders' => 0,
        'avgCityRevenue' => 0,
        'topCity' => '',
        'topCityOrders' => 0,
        'topCityRevenue' => 0,
        'topCityPercentage' => 0,
        'provinceId' => $province_id,
        'provinceName' => $province_name
    ]
];

while ($row = $result->fetch_assoc()) {
    $data['labels'][] = htmlspecialchars($row['city_name'], ENT_QUOTES);
    $data['data'][] = (int)$row['total_orders'];
    $data['revenues'][] = (float)$row['total_revenue'];
    $data['percentages'][] = (float)$row['percentage'];
    $data['customers'][] = (int)$row['unique_customers'];

    $data['cityDetails'][] = [
        'name' => htmlspecialchars($row['city_name'], ENT_QUOTES),
        'orders' => (int)$row['total_orders'],
        'revenue' => (float)$row['total_revenue'],
        'percentage' => (float)$row['percentage'],
        'customers' => (int)$row['unique_customers']
    ];
}

// Hitung statistik
if (!empty($data['data'])) {
    $data['stats']['totalCityOrders'] = array_sum($data['data']);
    $data['stats']['totalCityRevenue'] = array_sum($data['revenues']);
    $data['stats']['totalCities'] = count($data['labels']);
    $data['stats']['avgCityOrders'] = $data['stats']['totalCities'] > 0 ?
        round($data['stats']['totalCityOrders'] / $data['stats']['totalCities'], 1) : 0;
    $data['stats']['avgCityRevenue'] = $data['stats']['totalCities'] > 0 ?
        round($data['stats']['totalCityRevenue'] / $data['stats']['totalCities'], 2) : 0;

    // Cari kota dengan pesanan tertinggi
    $maxOrders = max($data['data']);
    $maxIndex = array_search($maxOrders, $data['data']);

    if ($maxIndex !== false) {
        $data['stats']['topCity'] = $data['labels'][$maxIndex];
        $data['stats']['topCityOrders'] = $maxOrders;
        $data['stats']['topCityRevenue'] = $data['revenues'][$maxIndex];
        $data['stats']['topCityPercentage'] = $data['percentages'][$maxIndex];
    }
}

$stmt->close();

echo json_encode([
    'success' => true,
    'message' => 'Data retrieved successfully',
    'data' => $data
]);
