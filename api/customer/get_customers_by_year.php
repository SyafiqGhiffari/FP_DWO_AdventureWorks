<?php
// api/customer/get_customers_by_year.php
require_once __DIR__ . '/../config.php';

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$year = isset($_GET['year']) ? intval($_GET['year']) : 0;

if ($year <= 0) {
    echo json_encode(['success' => false, 'error' => 'Invalid year']);
    exit;
}

// Get top customers for specific year (berdasarkan jumlah pesanan)
$sql = "SELECT 
            cd.CustomerID,
            CONCAT(cd.FirstName, ' ', cd.LastName) as customer_name,
            COUNT(DISTINCT sf.SalesOrderID) as order_count
        FROM sales_fact sf
        JOIN timedimension t ON sf.dateid = t.dateid
        JOIN customer_dimension cd ON sf.CustomerID = cd.CustomerID
        WHERE t.year = ?
        GROUP BY cd.CustomerID, cd.FirstName, cd.LastName
        ORDER BY order_count DESC
        LIMIT 10";

$stmt = $mysqli->prepare($sql);
if (!$stmt) {
    echo json_encode(['success' => false, 'error' => 'Database error: ' . $mysqli->error]);
    exit;
}

$stmt->bind_param("i", $year);
$stmt->execute();
$result = $stmt->get_result();

$data = [
    'success' => true,
    'year' => $year,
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