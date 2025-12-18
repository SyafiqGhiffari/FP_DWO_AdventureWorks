<?php
// api/product/get_products_by_year.php
require_once '../../koneksi.php'; // Sesuaikan path

header('Content-Type: application/json');

// Cek parameter tahun
$year = isset($_GET['year']) ? intval($_GET['year']) : date('Y');

try {
    // Query untuk mendapatkan produk terlaris per tahun dengan kolom yang benar
    $sql = "SELECT 
                pd.ProductID,
                pd.Name as product_name,
                SUM(sod.OrderQty) as total_quantity_sold,
                ROUND(SUM(sod.LineTotal), 2) as total_revenue,
                COUNT(DISTINCT sod.SalesOrderID) as order_count,
                ROUND(AVG(pd.ListPrice), 2) as average_price,
                ROUND((SUM(sod.OrderQty) * 100.0 / (
                    SELECT SUM(sod2.OrderQty) 
                    FROM salesorder_detail sod2
                    JOIN salesorder_header soh2 ON sod2.SalesOrderID = soh2.SalesOrderID
                    WHERE YEAR(soh2.OrderDate) = ?
                )), 2) as percentage
            FROM salesorder_detail sod
            JOIN salesorder_header soh ON sod.SalesOrderID = soh.SalesOrderID
            JOIN product_dimension pd ON sod.ProductID = pd.ProductID
            WHERE YEAR(soh.OrderDate) = ?
                AND pd.Name IS NOT NULL
                AND pd.Name != ''
            GROUP BY pd.ProductID, pd.Name
            ORDER BY total_quantity_sold DESC
            LIMIT 15";

    $stmt = $mysqli->prepare($sql);
    $stmt->bind_param("ii", $year, $year);
    $stmt->execute();
    $result = $stmt->get_result();

    $products = [];
    $total_quantity = 0;
    $total_revenue = 0;
    
    while ($row = $result->fetch_assoc()) {
        $products[] = [
            'name' => htmlspecialchars($row['product_name'], ENT_QUOTES),
            'quantity' => (int)$row['total_quantity_sold'],
            'revenue' => (float)$row['total_revenue'],
            'order_count' => (int)$row['order_count'],
            'average_price' => (float)$row['average_price'],
            'percentage' => (float)$row['percentage']
        ];
        
        $total_quantity += (int)$row['total_quantity_sold'];
        $total_revenue += (float)$row['total_revenue'];
    }

    // Hitung statistik
    $total_products = count($products);
    $avg_product_revenue = $total_products > 0 ? round($total_revenue / $total_products, 2) : 0;
    $avg_quantity_per_product = $total_products > 0 ? round($total_quantity / $total_products, 1) : 0;
    
    // Temukan produk terlaris
    $top_product = null;
    $top_product_quantity = 0;
    $top_product_revenue = 0;
    $top_product_percentage = 0;
    
    foreach ($products as $product) {
        if ($product['quantity'] > $top_product_quantity) {
            $top_product = $product['name'];
            $top_product_quantity = $product['quantity'];
            $top_product_revenue = $product['revenue'];
            $top_product_percentage = $product['percentage'];
        }
    }

    // Hitung total untuk semua produk tahun ini
    $sql_total_year = "SELECT 
                        SUM(sod.OrderQty) as total_year_quantity,
                        ROUND(SUM(sod.LineTotal), 2) as total_year_revenue
                    FROM salesorder_detail sod
                    JOIN salesorder_header soh ON sod.SalesOrderID = soh.SalesOrderID
                    WHERE YEAR(soh.OrderDate) = ?";
    
    $stmt_total = $mysqli->prepare($sql_total_year);
    $stmt_total->bind_param("i", $year);
    $stmt_total->execute();
    $result_total = $stmt_total->get_result();
    $total_data = $result_total->fetch_assoc();
    
    $total_year_quantity = $total_data['total_year_quantity'] ?? 0;
    $total_year_revenue = $total_data['total_year_revenue'] ?? 0;

    // Siapkan data untuk chart
    $labels = array_column($products, 'name');
    $quantities = array_column($products, 'quantity');
    $revenues = array_column($products, 'revenue');
    $percentages = array_column($products, 'percentage');
    
    $response = [
        'success' => true,
        'data' => [
            'labels' => $labels,
            'data' => $quantities,
            'revenues' => $revenues,
            'percentages' => $percentages,
            'productDetails' => $products,
            'stats' => [
                'totalProducts' => $total_products,
                'totalQuantity' => $total_quantity,
                'totalRevenue' => $total_revenue,
                'avgProductRevenue' => $avg_product_revenue,
                'avgQuantityPerProduct' => $avg_quantity_per_product,
                'topProduct' => $top_product,
                'topProductQuantity' => $top_product_quantity,
                'topProductRevenue' => $top_product_revenue,
                'topProductPercentage' => $top_product_percentage,
                'year' => $year,
                'totalYearQuantity' => (int)$total_year_quantity,
                'totalYearRevenue' => (float)$total_year_revenue,
                'coveragePercentage' => $total_year_quantity > 0 ? 
                    round(($total_quantity / $total_year_quantity * 100), 1) : 0
            ]
        ]
    ];

} catch (Exception $e) {
    $response = [
        'success' => false,
        'message' => 'Error: ' . $e->getMessage(),
        'data' => null
    ];
}

echo json_encode($response);
?>