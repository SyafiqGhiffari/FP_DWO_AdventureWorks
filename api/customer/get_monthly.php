<?php
// api/customer/get_monthly.php
require_once __DIR__ . '/../config.php';

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$year = isset($_GET['year']) ? intval($_GET['year']) : date('Y');
$provinceId = isset($_GET['province_id']) ? intval($_GET['province_id']) : 0;
$customerId = isset($_GET['customer_id']) ? intval($_GET['customer_id']) : 0;

// Build query based on filters
$whereClause = "WHERE t.year = ?";
$params = [$year];
$paramTypes = "i";

if ($provinceId > 0) {
    $whereClause .= " AND a.StateProvinceID = ?";
    $params[] = $provinceId;
    $paramTypes .= "i";
}

if ($customerId > 0) {
    $whereClause .= " AND sf.CustomerID = ?";
    $params[] = $customerId;
    $paramTypes .= "i";
}

$sql = "SELECT 
            t.month,
            COUNT(DISTINCT sf.CustomerID) as customer_count
        FROM sales_fact sf 
        JOIN timedimension t ON sf.dateid = t.dateid 
        JOIN address_dimension a ON sf.AddressID = a.AddressID
        $whereClause
        GROUP BY t.month 
        ORDER BY t.month";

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
    'year' => $year,
    'province_id' => $provinceId,
    'customer_id' => $customerId,
    'labels' => [],
    'data' => []
];

// Array nama bulan
$monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Inisialisasi semua bulan dengan 0
for ($i = 1; $i <= 12; $i++) {
    $data['labels'][] = $monthNames[$i-1];
    $data['data'][] = 0;
}

// Isi data yang ada
while ($row = $result->fetch_assoc()) {
    $monthIndex = intval($row['month']) - 1;
    if ($monthIndex >= 0 && $monthIndex < 12) {
        $data['data'][$monthIndex] = (int)$row['customer_count'];
    }
}

$stmt->close();

echo json_encode($data);
?>