<?php
require_once '../../koneksi.php';

// Set header untuk JSON
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Ambil parameter
$province_id = isset($_GET['province_id']) ? intval($_GET['province_id']) : 0;
$province_name = isset($_GET['province_name']) ? $_GET['province_name'] : '';

// Validasi parameter
if ($province_id <= 0) {
    echo json_encode([
        'success' => false,
        'error' => 'Province ID tidak valid',
        'data' => null
    ]);
    exit;
}

try {
    // Query untuk mendapatkan data kota berdasarkan provinsi
    $sql = "SELECT 
                a.City as city_name,
                COUNT(DISTINCT soh.SalesOrderID) as total_orders,
                ROUND(SUM(soh.TotalDue), 2) as total_revenue,
                ROUND((SUM(soh.TotalDue) * 100.0 / (
                    SELECT SUM(TotalDue) 
                    FROM salesorder_header soh2
                    JOIN address_dimension a2 ON soh2.BillToAddressID = a2.AddressID
                    WHERE a2.StateProvinceID = ?
                )), 2) as percentage
            FROM salesorder_header soh
            JOIN address_dimension a ON soh.BillToAddressID = a.AddressID
            WHERE a.StateProvinceID = ?
            AND a.City IS NOT NULL
            AND a.City != ''
            GROUP BY a.City
            ORDER BY total_revenue DESC
            LIMIT 10"; // Ambil top 15 kota

    $stmt = $mysqli->prepare($sql);
    $stmt->bind_param("ii", $province_id, $province_id);
    $stmt->execute();
    $result = $stmt->get_result();

    $cities = [];
    $orders = [];
    $revenues = [];
    $percentages = [];
    $city_details = [];

    while ($row = $result->fetch_assoc()) {
        $city_name = htmlspecialchars($row['city_name'], ENT_QUOTES);
        $cities[] = $city_name;
        $orders[] = (int)$row['total_orders'];
        $revenues[] = (float)$row['total_revenue'];
        $percentages[] = (float)$row['percentage'];
        
        $city_details[] = [
            'name' => $city_name,
            'orders' => (int)$row['total_orders'],
            'revenue' => (float)$row['total_revenue'],
            'percentage' => (float)$row['percentage']
        ];
    }

    // Hitung statistik
    $total_city_revenue = array_sum($revenues);
    $total_cities = count($cities);
    $avg_city_revenue = $total_cities > 0 ? round($total_city_revenue / $total_cities, 2) : 0;
    
    // Kota dengan pendapatan tertinggi
    $top_city = !empty($cities) ? $cities[0] : 'N/A';
    $top_city_revenue = !empty($revenues) ? $revenues[0] : 0;
    $top_city_percentage = !empty($percentages) ? $percentages[0] : 0;

    $response = [
        'success' => true,
        'data' => [
            'labels' => $cities,
            'data' => $orders,
            'totals' => $revenues,
            'percentages' => $percentages,
            'cityDetails' => $city_details,
            'stats' => [
                'totalCityRevenue' => $total_city_revenue,
                'totalCities' => $total_cities,
                'avgCityRevenue' => $avg_city_revenue,
                'topCity' => $top_city,
                'topCityRevenue' => $top_city_revenue,
                'topCityPercentage' => $top_city_percentage,
                'provinceId' => $province_id,
                'provinceName' => htmlspecialchars($province_name, ENT_QUOTES)
            ]
        ]
    ];

    echo json_encode($response);

} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'error' => 'Terjadi kesalahan: ' . $e->getMessage(),
        'data' => null
    ]);
}
?>