<?php
// api/product/get_top_products_by_revenue.php
require_once '../../koneksi.php'; // Sesuaikan path dengan koneksi.php Anda

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Cek parameter tahun
$year = isset($_GET['year']) ? intval($_GET['year']) : date('Y');

try {
    // Query untuk mendapatkan 10 produk dengan pendapatan tertinggi per tahun
    $sql = "SELECT 
                pd.ProductID,
                pd.Name as product_name,
                pd.ProductNumber,
                pd.Color,
                pd.ListPrice as unit_price,
                SUM(sod.OrderQty) as total_quantity,
                ROUND(SUM(sod.LineTotal), 2) as total_revenue,
                COUNT(DISTINCT sod.SalesOrderID) as total_orders,
                ROUND(SUM(sod.LineTotal) / SUM(sod.OrderQty), 2) as avg_selling_price,
                ROUND((SUM(sod.LineTotal) * 100.0 / (
                    SELECT SUM(LineTotal) 
                    FROM salesorder_detail sod2
                    JOIN salesorder_header soh2 ON sod2.SalesOrderID = soh2.SalesOrderID
                    WHERE YEAR(soh2.OrderDate) = ?
                )), 2) as revenue_percentage
            FROM salesorder_detail sod
            JOIN salesorder_header soh ON sod.SalesOrderID = soh.SalesOrderID
            JOIN product_dimension pd ON sod.ProductID = pd.ProductID
            WHERE YEAR(soh.OrderDate) = ?
                AND pd.Name IS NOT NULL
                AND pd.Name != ''
            GROUP BY pd.ProductID, pd.Name, pd.ProductNumber, pd.Color, pd.ListPrice
            ORDER BY total_revenue DESC
            LIMIT 10";

    $stmt = $mysqli->prepare($sql);
    $stmt->bind_param("ii", $year, $year);
    $stmt->execute();
    $result = $stmt->get_result();

    $labels = [];
    $revenues = [];
    $quantities = [];
    $orders = [];
    $percentages = [];
    $product_details = [];
    
    $total_revenue_year = 0;
    $total_quantity_year = 0;
    $total_orders_year = 0;

    while ($row = $result->fetch_assoc()) {
        $product_name = htmlspecialchars($row['product_name'], ENT_QUOTES);
        $color = $row['Color'] ? htmlspecialchars($row['Color'], ENT_QUOTES) : 'N/A';
        $revenue = (float)$row['total_revenue'];
        $quantity = (int)$row['total_quantity'];
        $order_count = (int)$row['total_orders'];
        $percentage = (float)$row['revenue_percentage'];

        // Format label dengan nama produk singkat
        $short_name = strlen($product_name) > 25 ? substr($product_name, 0, 22) . '...' : $product_name;
        $labels[] = $short_name;

        $revenues[] = $revenue;
        $quantities[] = $quantity;
        $orders[] = $order_count;
        $percentages[] = $percentage;

        $total_revenue_year += $revenue;
        $total_quantity_year += $quantity;
        $total_orders_year += $order_count;

        $product_details[] = [
            'id' => (int)$row['ProductID'],
            'name' => $product_name,
            'product_number' => $row['ProductNumber'],
            'color' => $color,
            'unit_price' => (float)$row['unit_price'],
            'quantity' => $quantity,
            'revenue' => $revenue,
            'orders' => $order_count,
            'avg_selling_price' => (float)$row['avg_selling_price'],
            'percentage' => $percentage
        ];
    }

    // Jika tidak ada data, coba query alternatif
    if (empty($product_details)) {
        $sql_alternative = "SELECT 
                pd.ProductID,
                pd.Name as product_name,
                ROUND(SUM(sod.LineTotal), 2) as total_revenue,
                SUM(sod.OrderQty) as total_quantity
            FROM salesorder_detail sod
            JOIN salesorder_header soh ON sod.SalesOrderID = soh.SalesOrderID
            JOIN product_dimension pd ON sod.ProductID = pd.ProductID
            WHERE YEAR(soh.OrderDate) = ?
            GROUP BY pd.ProductID, pd.Name
            ORDER BY total_revenue DESC
            LIMIT 10";

        $stmt2 = $mysqli->prepare($sql_alternative);
        $stmt2->bind_param("i", $year);
        $stmt2->execute();
        $result2 = $stmt2->get_result();

        while ($row = $result2->fetch_assoc()) {
            $product_name = htmlspecialchars($row['product_name'], ENT_QUOTES);
            $revenue = (float)$row['total_revenue'];
            $quantity = (int)$row['total_quantity'];
            
            $short_name = strlen($product_name) > 25 ? substr($product_name, 0, 22) . '...' : $product_name;
            $labels[] = $short_name;
            $revenues[] = $revenue;
            $quantities[] = $quantity;
            $orders[] = 1; // Default order count
            
            $percentage = 100 / 10; // Equal distribution for fallback
            $percentages[] = $percentage;
            
            $product_details[] = [
                'id' => (int)$row['ProductID'],
                'name' => $product_name,
                'product_number' => 'N/A',
                'color' => 'N/A',
                'unit_price' => 0,
                'quantity' => $quantity,
                'revenue' => $revenue,
                'orders' => 1,
                'avg_selling_price' => $revenue / max($quantity, 1),
                'percentage' => $percentage
            ];
        }
    }

    // Hitung statistik
    $stats = [
        'totalRevenue' => $total_revenue_year,
        'averageRevenue' => count($revenues) > 0 ? round($total_revenue_year / count($revenues), 2) : 0,
        'topProduct' => !empty($product_details) ? $product_details[0]['name'] : 'N/A',
        'topProductRevenue' => !empty($revenues) ? max($revenues) : 0,
        'topProductPercentage' => !empty($percentages) ? max($percentages) : 0,
        'totalProducts' => count($product_details),
        'totalQuantity' => $total_quantity_year,
        'totalOrders' => $total_orders_year,
        'year' => $year
    ];

    $response = [
        'success' => true,
        'data' => [
            'labels' => $labels,
            'data' => $revenues, // Data untuk chart (pendapatan)
            'quantities' => $quantities,
            'revenues' => $revenues,
            'percentages' => $percentages,
            'orders' => $orders,
            'productDetails' => $product_details,
            'stats' => $stats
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