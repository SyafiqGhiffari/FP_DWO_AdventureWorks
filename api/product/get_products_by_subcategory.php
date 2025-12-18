<?php
// api/product/get_products_by_subcategory.php
require_once '../../koneksi.php'; // Sesuaikan path

header('Content-Type: application/json');

// Cek parameter
$subcategory_id = isset($_GET['subcategory_id']) ? intval($_GET['subcategory_id']) : 0;
$subcategory_name = isset($_GET['subcategory_name']) ? $_GET['subcategory_name'] : '';

try {
    // Query utama untuk mendapatkan produk dalam subkategori tertentu
    // Query yang diperbaiki dengan join yang benar
    $sql = "SELECT 
                pd.ProductID,
                pd.Name as product_name,
                pd.ListPrice,
                SUM(sod.OrderQty) as total_quantity_sold,
                ROUND(SUM(sod.LineTotal), 2) as total_revenue,
                COUNT(DISTINCT sod.SalesOrderID) as order_count
            FROM salesorder_detail sod
            JOIN product_dimension pd ON sod.ProductID = pd.ProductID
            WHERE pd.ProductSubcategoryID = ?
            GROUP BY pd.ProductID, pd.Name, pd.ListPrice
            ORDER BY total_quantity_sold DESC
            LIMIT 15";

    $stmt = $mysqli->prepare($sql);
    $stmt->bind_param("i", $subcategory_id);
    $stmt->execute();
    $result = $stmt->get_result();

    $products = [];
    $total_quantity = 0;
    $total_revenue = 0;
    
    while ($row = $result->fetch_assoc()) {
        $products[] = [
            'id' => (int)$row['ProductID'],
            'name' => htmlspecialchars($row['product_name'], ENT_QUOTES),
            'quantity' => (int)$row['total_quantity_sold'],
            'revenue' => (float)$row['total_revenue'],
            'price' => (float)$row['ListPrice'],
            'order_count' => (int)$row['order_count']
        ];
        
        $total_quantity += (int)$row['total_quantity_sold'];
        $total_revenue += (float)$row['total_revenue'];
    }

    // Hitung persentase untuk setiap produk
    foreach ($products as &$product) {
        $product['percentage'] = $total_quantity > 0 ? 
            round(($product['quantity'] / $total_quantity) * 100, 2) : 0;
    }

    // Hitung statistik
    $total_products = count($products);
    $avg_product_revenue = $total_products > 0 ? round($total_revenue / $total_products, 2) : 0;
    
    // Temukan produk terlaris
    $top_product = null;
    $top_product_quantity = 0;
    $top_product_revenue = 0;
    $top_product_id = 0;
    
    foreach ($products as $product) {
        if ($product['quantity'] > $top_product_quantity) {
            $top_product = $product['name'];
            $top_product_quantity = $product['quantity'];
            $top_product_revenue = $product['revenue'];
            $top_product_id = $product['id'];
        }
    }

    // Siapkan data untuk chart
    $labels = array_column($products, 'name');
    $quantities = array_column($products, 'quantity');
    $revenues = array_column($products, 'revenue');
    $percentages = array_column($products, 'percentage');
    
    // Query tambahan untuk mendapatkan info subkategori
    $sql_subcategory = "SELECT 
                            psc.Name as subcategory_name,
                            psc.ProductSubcategoryID
                        FROM productsubcategory_dimension psc
                        WHERE psc.ProductSubcategoryID = ?
                        LIMIT 1";
    
    $stmt2 = $mysqli->prepare($sql_subcategory);
    $stmt2->bind_param("i", $subcategory_id);
    $stmt2->execute();
    $result2 = $stmt2->get_result();
    $subcategory_info = $result2->fetch_assoc();
    
    $actual_subcategory_name = $subcategory_info ? 
        htmlspecialchars($subcategory_info['subcategory_name'], ENT_QUOTES) : 
        $subcategory_name;
    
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
                'topProduct' => $top_product,
                'topProductId' => $top_product_id,
                'topProductQuantity' => $top_product_quantity,
                'topProductRevenue' => $top_product_revenue,
                'subcategoryId' => $subcategory_id,
                'subcategoryName' => $actual_subcategory_name,
                'totalOrders' => array_sum(array_column($products, 'order_count'))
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