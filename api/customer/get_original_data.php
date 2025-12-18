<?php
// api/customer/get_original_data.php
require_once __DIR__ . '/../config.php';

header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

// Data asli untuk Chart 1: Tahun
$sql_years = "SELECT 
                t.year,
                COUNT(DISTINCT sf.CustomerID) as customer_count
                FROM sales_fact sf 
                JOIN timedimension t ON sf.dateid = t.dateid 
                GROUP BY t.year 
                ORDER BY t.year";
$result_years = $mysqli->query($sql_years);

$yearly_data = ['labels' => [], 'data' => []];
while ($row = $result_years->fetch_assoc()) {
    $yearly_data['labels'][] = (string)$row['year'];
    $yearly_data['data'][] = (int)$row['customer_count'];
}

// Data asli untuk Chart 2: Provinsi
$sql_provinces = "SELECT 
                    s.StateProvinceID,
                    s.StateProvinceName,
                    COUNT(DISTINCT a.AddressID) as jumlah_cus 
                    FROM address_dimension a
                    JOIN state_dimension s ON a.StateProvinceID = s.StateProvinceID
                    GROUP BY s.StateProvinceID, s.StateProvinceName
                    ORDER BY jumlah_cus DESC 
                    LIMIT 10";
$result_provinces = $mysqli->query($sql_provinces);

$province_data = ['labels' => [], 'data' => [], 'province_details' => []];
while ($row = $result_provinces->fetch_assoc()) {
    $province_data['labels'][] = $row['StateProvinceName'];
    $province_data['data'][] = (int)$row['jumlah_cus'];
    $province_data['province_details'][] = [
        'id' => (int)$row['StateProvinceID'],
        'name' => $row['StateProvinceName'],
        'count' => (int)$row['jumlah_cus']
    ];
}

// Data asli untuk Chart 3: Customer
$sql_customers = "SELECT 
                    cd.CustomerID,
                    CONCAT(cd.FirstName, ' ', cd.LastName) as customer_name,
                    COUNT(DISTINCT sf.SalesOrderID) as order_count
                    FROM customer_dimension cd
                    JOIN sales_fact sf ON cd.CustomerID = sf.CustomerID
                    GROUP BY cd.CustomerID, cd.FirstName, cd.LastName
                    ORDER BY order_count DESC
                    LIMIT 10";
$result_customers = $mysqli->query($sql_customers);

$customer_data = ['labels' => [], 'data' => [], 'customer_details' => []];
while ($row = $result_customers->fetch_assoc()) {
    $customer_data['labels'][] = $row['customer_name'];
    $customer_data['data'][] = (int)$row['order_count'];
    $customer_data['customer_details'][] = [
        'id' => (int)$row['CustomerID'],
        'name' => $row['customer_name'],
        'order_count' => (int)$row['order_count']
    ];
}

$response = [
    'success' => true,
    'yearly_data' => $yearly_data,
    'province_data' => $province_data,
    'customer_data' => $customer_data
];

echo json_encode($response);
?>