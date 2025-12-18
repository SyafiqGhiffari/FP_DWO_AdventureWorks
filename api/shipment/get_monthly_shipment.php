<?php
// get_monthly_shipment.php
require_once '../../koneksi.php'; // Sesuaikan path ke file koneksi Anda

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Get year parameter
$year = isset($_GET['year']) ? intval($_GET['year']) : date('Y');

try {
    // Query untuk mendapatkan data shipment per bulan per metode pengiriman
    $sql = "SELECT 
                MONTH(soh.OrderDate) as order_month,
                sd.Name as ship_method,
                COUNT(soh.SalesOrderID) as total_shipments
            FROM salesorder_header soh
            JOIN shipper_dimension sd ON soh.ShipMethodID = sd.ShipMethodID
            WHERE YEAR(soh.OrderDate) = ?
                AND soh.OrderDate IS NOT NULL
            GROUP BY MONTH(soh.OrderDate), sd.Name
            ORDER BY order_month, total_shipments DESC";
    
    $stmt = $mysqli->prepare($sql);
    $stmt->bind_param("i", $year);
    $stmt->execute();
    $result = $stmt->get_result();
    
    // Array nama bulan
    $monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // Get all shipping methods
    $methodsSql = "SELECT DISTINCT Name FROM shipper_dimension ORDER BY Name";
    $methodsResult = $mysqli->query($methodsSql);
    $allMethods = [];
    while ($row = $methodsResult->fetch_assoc()) {
        $allMethods[] = $row['Name'];
    }
    
    // Initialize data structure
    $monthlyData = [];
    foreach ($allMethods as $method) {
        $monthlyData[$method] = array_fill(0, 12, 0);
    }
    
    // Fill with actual data
    $totalShipments = 0;
    
    while ($row = $result->fetch_assoc()) {
        $method = $row['ship_method'];
        $monthIndex = intval($row['order_month']) - 1;
        $shipments = intval($row['total_shipments']);
        
        if ($monthIndex >= 0 && $monthIndex < 12 && isset($monthlyData[$method])) {
            $monthlyData[$method][$monthIndex] = $shipments;
            $totalShipments += $shipments;
        }
    }
    
    // Prepare response
    $response = [
        'year' => $year,
        'labels' => $monthNames,
        'datasets' => [],
        'summary' => [
            'total_shipments' => $totalShipments,
            'methods' => $allMethods
        ]
    ];
    
    // Format datasets
    foreach ($monthlyData as $method => $data) {
        $response['datasets'][] = [
            'label' => $method,
            'data' => $data,
            'method' => $method
        ];
    }
    
    echo json_encode($response);
    
} catch (Exception $e) {
    // Error handling
    http_response_code(500);
    echo json_encode([
        'error' => true,
        'message' => 'Server error: ' . $e->getMessage(),
        'year' => $year,
        'labels' => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        'datasets' => [],
        'summary' => [
            'total_shipments' => 0,
            'methods' => []
        ]
    ]);
}

if (isset($stmt)) {
    $stmt->close();
}
$mysqli->close();
?>