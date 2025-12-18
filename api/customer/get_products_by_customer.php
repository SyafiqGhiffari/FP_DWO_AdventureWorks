<?php
// api/customer/get_products_by_customer.php
require_once __DIR__ . '/../config.php';

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

$customerId = isset($_GET['customer_id']) ? intval($_GET['customer_id']) : 0;
$year = isset($_GET['year']) ? intval($_GET['year']) : 0;
$provinceId = isset($_GET['province_id']) ? intval($_GET['province_id']) : 0;

if ($customerId <= 0) {
    echo json_encode([
        'success' => false,
        'error' => 'Invalid customer ID'
    ]);
    exit;
}

// Build WHERE clause based on filters
$whereClause = "WHERE sf.CustomerID = ?";
$params = [$customerId];
$paramTypes = "i";

if ($year > 0) {
    $whereClause .= " AND EXISTS (
        SELECT 1 FROM timedimension t 
        WHERE t.dateid = sf.dateid AND t.year = ?
    )";
    $params[] = $year;
    $paramTypes .= "i";
}

if ($provinceId > 0) {
    $whereClause .= " AND EXISTS (
        SELECT 1 FROM address_dimension a 
        WHERE a.AddressID = sf.AddressID AND a.StateProvinceID = ?
    )";
    $params[] = $provinceId;
    $paramTypes .= "i";
}

// Query untuk mendapatkan data produk yang dibeli oleh customer
// Menggunakan kolom 'name' dari product_dimension
$sql = "SELECT 
            p.ProductID,
            p.name as product_name,
            COUNT(DISTINCT sf.SalesOrderID) as purchase_count,
            SUM(sf.OrderQty) as total_quantity
        FROM sales_fact sf
        INNER JOIN product_dimension p ON sf.ProductID = p.ProductID
        $whereClause
        GROUP BY p.ProductID, p.name
        ORDER BY purchase_count DESC, total_quantity DESC
        LIMIT 15";

$stmt = $mysqli->prepare($sql);
if (!$stmt) {
    echo json_encode([
        'success' => false,
        'error' => 'Database error: ' . $mysqli->error
    ]);
    exit;
}

$stmt->bind_param($paramTypes, ...$params);
$stmt->execute();
$result = $stmt->get_result();

$data = [
    'success' => true,
    'customer_id' => $customerId,
    'year' => $year,
    'province_id' => $provinceId,
    'labels' => [],
    'data' => [],
    'product_details' => []
];

while ($row = $result->fetch_assoc()) {
    // Untuk chart labels (nama produk dari kolom 'name')
    $label = $row['product_name'];
    if (strlen($label) > 30) {
        $label = substr($label, 0, 27) . '...';
    }
    
    $data['labels'][] = $label;
    $data['data'][] = (int)$row['purchase_count'];
    
    // Simpan detail produk
    $data['product_details'][] = [
        'product_id' => (int)$row['ProductID'],
        'product_name' => $row['product_name'],
        'purchase_count' => (int)$row['purchase_count'],
        'total_quantity' => (int)$row['total_quantity']
    ];
}

$stmt->close();

// Jika tidak ada data
if (empty($data['labels'])) {
    $data['message'] = 'No products found for this customer with the applied filters';
}

echo json_encode($data);
?>