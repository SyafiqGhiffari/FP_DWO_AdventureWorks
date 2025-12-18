<?php
// api/customer/get_years_by_province.php
require_once __DIR__ . '/../config.php';

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$provinceId = isset($_GET['province_id']) ? intval($_GET['province_id']) : 0;

if ($provinceId <= 0) {
    echo json_encode(['success' => false, 'error' => 'Invalid province ID']);
    exit;
}

// Get customer growth by year for specific province
$sql = "SELECT 
            t.year,
            COUNT(DISTINCT sf.CustomerID) as customer_count
        FROM sales_fact sf
        JOIN timedimension t ON sf.dateid = t.dateid
        JOIN address_dimension a ON sf.AddressID = a.AddressID
        WHERE a.StateProvinceID = ?
        GROUP BY t.year
        ORDER BY t.year";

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
    'data' => []
];

while ($row = $result->fetch_assoc()) {
    $data['labels'][] = (string)$row['year'];
    $data['data'][] = (int)$row['customer_count'];
}

$stmt->close();

echo json_encode($data);
?>