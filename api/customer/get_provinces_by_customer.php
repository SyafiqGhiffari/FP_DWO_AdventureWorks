<?php
// api/customer/get_provinces_by_customer.php
require_once __DIR__ . '/../config.php';

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$customerId = isset($_GET['customer_id']) ? intval($_GET['customer_id']) : 0;

if ($customerId <= 0) {
    echo json_encode(['success' => false, 'error' => 'Invalid customer ID']);
    exit;
}

// Get provinces where customer has made purchases
$sql = "SELECT 
            s.StateProvinceID,
            s.StateProvinceName,
            COUNT(DISTINCT sf.SalesOrderID) as order_count,
            COUNT(DISTINCT a.City) as city_count
        FROM sales_fact sf
        JOIN address_dimension a ON sf.AddressID = a.AddressID
        JOIN state_dimension s ON a.StateProvinceID = s.StateProvinceID
        WHERE sf.CustomerID = ?
        GROUP BY s.StateProvinceID, s.StateProvinceName
        ORDER BY order_count DESC";

$stmt = $mysqli->prepare($sql);
if (!$stmt) {
    echo json_encode(['success' => false, 'error' => 'Database error: ' . $mysqli->error]);
    exit;
}

$stmt->bind_param("i", $customerId);
$stmt->execute();
$result = $stmt->get_result();

$data = [
    'success' => true,
    'customer_id' => $customerId,
    'labels' => [],
    'data' => [],
    'province_details' => []
];

while ($row = $result->fetch_assoc()) {
    $data['labels'][] = $row['StateProvinceName'];
    $data['data'][] = (int)$row['order_count'];
    $data['province_details'][] = [
        'id' => (int)$row['StateProvinceID'],
        'name' => $row['StateProvinceName'],
        'order_count' => (int)$row['order_count'],
        'city_count' => (int)$row['city_count']
    ];
}

$stmt->close();

echo json_encode($data);
?>