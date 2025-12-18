<?php
require_once '../../koneksi.php';

// Cek jika request adalah AJAX
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $provinceId = isset($_GET['province_id']) ? intval($_GET['province_id']) : 0;
    $provinceName = isset($_GET['province_name']) ? $_GET['province_name'] : 'Unknown';
    
    // Query untuk mendapatkan data kota berdasarkan provinsi
    $sql = "SELECT 
                ad.City,
                COUNT(soh.SalesOrderID) as total_shipments,
                ROUND(SUM(soh.Freight), 2) as total_freight,
                ROUND(AVG(soh.Freight), 2) as avg_freight,
                MIN(soh.Freight) as min_freight,
                MAX(soh.Freight) as max_freight,
                COUNT(DISTINCT soh.CustomerID) as unique_customers
            FROM salesorder_header soh
            JOIN address_dimension ad ON soh.ShipToAddressID = ad.AddressID
            WHERE soh.ShipDate IS NOT NULL 
                AND ad.StateProvinceID = ?
            GROUP BY ad.City
            ORDER BY total_shipments DESC
            LIMIT 10";
    
    $stmt = $mysqli->prepare($sql);
    $stmt->bind_param("i", $provinceId);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $cities = [];
    $cityLabels = [];
    $cityData = [];
    
    $totalShipments = 0;
    $totalFreight = 0;
    $cityCount = 0;
    
    while ($row = $result->fetch_assoc()) {
        $cities[] = [
            'name' => $row['City'],
            'shipments' => (int)$row['total_shipments'],
            'total_freight' => (float)$row['total_freight'],
            'avg_freight' => (float)$row['avg_freight'],
            'min_freight' => (float)$row['min_freight'],
            'max_freight' => (float)$row['max_freight'],
            'unique_customers' => (int)$row['unique_customers']
        ];
        
        $cityLabels[] = $row['City'];
        $cityData[] = (int)$row['total_shipments'];
        
        $totalShipments += (int)$row['total_shipments'];
        $totalFreight += (float)$row['total_freight'];
        $cityCount++;
    }
    
    // Hitung statistik tambahan
    $avgFreight = $cityCount > 0 ? $totalFreight / $cityCount : 0;
    
    // Temukan kota dengan shipment terbanyak
    $topCity = null;
    $maxShipments = 0;
    foreach ($cities as $city) {
        if ($city['shipments'] > $maxShipments) {
            $maxShipments = $city['shipments'];
            $topCity = $city['name'];
        }
    }
    
    $response = [
        'success' => true,
        'province_id' => $provinceId,
        'province_name' => $provinceName,
        'labels' => $cityLabels,
        'data' => $cityData,
        'cities' => $cities,
        'statistics' => [
            'totalShipments' => $totalShipments,
            'totalFreight' => round($totalFreight, 2),
            'avgFreight' => round($avgFreight, 2),
            'cityCount' => $cityCount,
            'topCity' => $topCity,
            'maxShipments' => $maxShipments,
            'avgShipmentsPerCity' => $cityCount > 0 ? round($totalShipments / $cityCount, 1) : 0,
            'freightRange' => [
                'min' => count($cities) > 0 ? min(array_column($cities, 'min_freight')) : 0,
                'max' => count($cities) > 0 ? max(array_column($cities, 'max_freight')) : 0
            ]
        ]
    ];
    
    header('Content-Type: application/json');
    echo json_encode($response);
    
    $stmt->close();
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}

$mysqli->close();
?>