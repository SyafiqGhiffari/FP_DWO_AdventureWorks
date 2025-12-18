<?php
// api/customer/get_years_by_customer.php
require_once __DIR__ . '/../config.php';

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$customerId = isset($_GET['customer_id']) ? intval($_GET['customer_id']) : 0;

if ($customerId <= 0) {
    echo json_encode(['success' => false, 'error' => 'Invalid customer ID']);
    exit;
}

// Get purchase trend by year for specific customer (jumlah pesanan per tahun)
$sql = "SELECT 
            t.year,
            COUNT(DISTINCT sf.SalesOrderID) as order_count
        FROM sales_fact sf
        JOIN timedimension t ON sf.dateid = t.dateid
        WHERE sf.CustomerID = ?
        GROUP BY t.year
        ORDER BY t.year";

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
    'data' => []
];

while ($row = $result->fetch_assoc()) {
    $data['labels'][] = (string)$row['year'];
    $data['data'][] = (int)$row['order_count'];
}

$stmt->close();

echo json_encode($data);
?>