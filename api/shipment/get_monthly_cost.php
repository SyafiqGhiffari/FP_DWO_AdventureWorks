<?php
// api/shipment/get_monthly_cost.php
require_once '../../koneksi.php'; // Sesuaikan dengan path ke file koneksi.php Anda

// Cek parameter year
$year = isset($_GET['year']) ? intval($_GET['year']) : date('Y');

// Query untuk mendapatkan data biaya pengiriman per bulan
$sql = "SELECT 
            MONTH(OrderDate) as month_number,
            DATE_FORMAT(OrderDate, '%M') as month_name,
            ROUND(SUM(Freight), 2) as total_cost,
            COUNT(SalesOrderID) as total_shipments,
            ROUND(AVG(Freight), 2) as avg_cost,
            ROUND(MIN(Freight), 2) as min_cost,
            ROUND(MAX(Freight), 2) as max_cost
        FROM salesorder_header
        WHERE YEAR(OrderDate) = ? 
            AND OrderDate IS NOT NULL 
            AND Freight > 0
        GROUP BY MONTH(OrderDate), DATE_FORMAT(OrderDate, '%M')
        ORDER BY month_number ASC";

$stmt = $mysqli->prepare($sql);
$stmt->bind_param("i", $year);
$stmt->execute();
$result = $stmt->get_result();

$month_names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Inisialisasi array untuk semua bulan
$monthly_data = array_fill(0, 12, 0);
$shipment_counts = array_fill(0, 12, 0);
$avg_costs = array_fill(0, 12, 0);
$min_costs = array_fill(0, 12, 0);
$max_costs = array_fill(0, 12, 0);

// Isi data yang ada
while ($row = $result->fetch_assoc()) {
    $month_index = intval($row['month_number']) - 1;
    if ($month_index >= 0 && $month_index < 12) {
        $monthly_data[$month_index] = (float)$row['total_cost'];
        $shipment_counts[$month_index] = (int)$row['total_shipments'];
        $avg_costs[$month_index] = (float)$row['avg_cost'];
        $min_costs[$month_index] = (float)$row['min_cost'];
        $max_costs[$month_index] = (float)$row['max_cost'];
    }
}

// Hitung statistik total
$total_cost = array_sum($monthly_data);
$total_shipments = array_sum($shipment_counts);
$avg_monthly_cost = $total_cost > 0 ? $total_cost / count(array_filter($monthly_data)) : 0;
$max_monthly_cost = max($monthly_data);
$min_monthly_cost = min(array_filter($monthly_data, function($val) { return $val > 0; })) ?: 0;

// Siapkan response
$response = [
    'labels' => $month_names,
    'data' => $monthly_data,
    'statistics' => [
        'totalCost' => $total_cost,
        'avgCost' => $avg_monthly_cost,
        'maxCost' => $max_monthly_cost,
        'minCost' => $min_monthly_cost,
        'totalShipments' => $total_shipments,
        'shipmentCounts' => $shipment_counts,
        'avgCosts' => $avg_costs,
        'minCosts' => $min_costs,
        'maxCosts' => $max_costs
    ],
    'year' => $year
];

// Set header JSON
header('Content-Type: application/json');
echo json_encode($response);
?>
