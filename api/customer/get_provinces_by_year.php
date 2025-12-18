<?php
// api/customer/get_provinces_by_year.php
require_once __DIR__ . '/../config.php';

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$year = isset($_GET['year']) ? intval($_GET['year']) : 0;

if ($year <= 0) {
    echo json_encode(['success' => false, 'error' => 'Invalid year']);
    exit;
}

// Get top provinces for specific year (berdasarkan jumlah customer unik)
$sql = "SELECT 
            s.StateProvinceID,
            s.StateProvinceName,
            COUNT(DISTINCT sf.CustomerID) as customer_count
        FROM sales_fact sf
        JOIN timedimension t ON sf.dateid = t.dateid
        JOIN address_dimension a ON sf.AddressID = a.AddressID
        JOIN state_dimension s ON a.StateProvinceID = s.StateProvinceID
        WHERE t.year = ?
        GROUP BY s.StateProvinceID, s.StateProvinceName
        ORDER BY customer_count DESC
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
    'province_details' => []
];

while ($row = $result->fetch_assoc()) {
    $data['labels'][] = $row['StateProvinceName'];
    $data['data'][] = (int)$row['customer_count'];
    $data['province_details'][] = [
        'id' => (int)$row['StateProvinceID'],
        'name' => $row['StateProvinceName'],
        'count' => (int)$row['customer_count']
    ];
}

$stmt->close();

echo json_encode($data);
?>