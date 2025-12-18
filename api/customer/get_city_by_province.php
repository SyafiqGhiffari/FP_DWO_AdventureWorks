<?php
// api/customer/get_city_by_province.php
require_once __DIR__ . '/../config.php';

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$provinceId = isset($_GET['province_id']) ? intval($_GET['province_id']) : 0;
$year = isset($_GET['year']) ? intval($_GET['year']) : 0;
$customerId = isset($_GET['customer_id']) ? intval($_GET['customer_id']) : 0;

// Build query based on filters
$whereClause = "WHERE a.StateProvinceID = ?";
$params = [$provinceId];
$paramTypes = "i";

if ($year > 0) {
    $whereClause .= " AND EXISTS (
        SELECT 1 FROM sales_fact sf 
        JOIN timedimension t ON sf.dateid = t.dateid
        WHERE sf.AddressID = a.AddressID AND t.year = ?
    )";
    $params[] = $year;
    $paramTypes .= "i";
}

if ($customerId > 0) {
    $whereClause .= " AND EXISTS (
        SELECT 1 FROM sales_fact sf 
        WHERE sf.AddressID = a.AddressID AND sf.CustomerID = ?
    )";
    $params[] = $customerId;
    $paramTypes .= "i";
}

$sql = "SELECT 
            a.City,
            COUNT(DISTINCT a.AddressID) as address_count,
            COUNT(DISTINCT sf.CustomerID) as customer_count
        FROM address_dimension a
        LEFT JOIN sales_fact sf ON a.AddressID = sf.AddressID
        $whereClause
        GROUP BY a.City
        ORDER BY customer_count DESC, address_count DESC
        LIMIT 15";

$stmt = $mysqli->prepare($sql);
if (!$stmt) {
    echo json_encode(['error' => 'Database error: ' . $mysqli->error]);
    exit;
}

$stmt->bind_param($paramTypes, ...$params);
$stmt->execute();
$result = $stmt->get_result();

$data = [
    'success' => true,
    'province_id' => $provinceId,
    'year' => $year,
    'customer_id' => $customerId,
    'labels' => [],
    'data' => []
];

while ($row = $result->fetch_assoc()) {
    $data['labels'][] = $row['City'];
    $data['data'][] = (int)$row['customer_count'];
}

$stmt->close();

echo json_encode($data);
?>