<?php
// api/customer/get_customers_by_province.php
require_once __DIR__ . '/../config.php';

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$provinceId = isset($_GET['province_id']) ? intval($_GET['province_id']) : 0;

if ($provinceId <= 0) {
    echo json_encode(['success' => false, 'error' => 'Invalid province ID']);
    exit;
}

// Get top customers for specific province
$sql = "SELECT 
            cd.CustomerID,
            CONCAT(cd.FirstName, ' ', cd.LastName) as customer_name,
            COUNT(DISTINCT sf.SalesOrderID) as order_count
        FROM sales_fact sf
        JOIN customer_dimension cd ON sf.CustomerID = cd.CustomerID
        JOIN address_dimension a ON sf.AddressID = a.AddressID
        WHERE a.StateProvinceID = ?
        GROUP BY cd.CustomerID, cd.FirstName, cd.LastName
        ORDER BY order_count DESC
        LIMIT 10";

$stmt = $mysqli->prepare($sql);
if (!$stmt) {
    echo json_encode(['success' => false, 'error' => 'Database error: ' . $mysqli->error]);
    exit;
}

$stmt->bind_param("i", $provinceId);
$stmt->execute();
$result = $stmt->get_result();

$data = [
    'success' => true,
    'province_id' => $provinceId,
    'labels' => [],
    'data' => [],
    'customer_details' => []
];

while ($row = $result->fetch_assoc()) {
    $data['labels'][] = $row['customer_name'];
    $data['data'][] = (int)$row['order_count'];
    $data['customer_details'][] = [
        'id' => (int)$row['CustomerID'],
        'name' => $row['customer_name'],
        'order_count' => (int)$row['order_count']
    ];
}

$stmt->close();

echo json_encode($data);
?>