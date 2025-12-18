<!DOCTYPE html>
<html lang="en">

<head>
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>Products - DWO Kelompok 11</title>
    <meta
        content="width=device-width, initial-scale=1.0, shrink-to-fit=no"
        name="viewport" />
    <link
        rel="icon"
        href="img/db_removebg.png"
        type="image/x-icon" />

    <!-- Fonts and icons -->
    <script src="vendor/assets/js/plugin/webfont/webfont.min.js"></script>
    <script>
        WebFont.load({
            google: {
                families: ["Public Sans:300,400,500,600,700"]
            },
            custom: {
                families: [
                    "Font Awesome 5 Solid",
                    "Font Awesome 5 Regular",
                    "Font Awesome 5 Brands",
                    "simple-line-icons",
                ],
                urls: ["vendor/assets/css/fonts.min.css"],
            },
            active: function() {
                sessionStorage.fonts = true;
            },
        });
    </script>

    <!-- CSS Files -->
    <link rel="stylesheet" href="vendor/assets/css/bootstrap.min.css" />
    <link rel="stylesheet" href="vendor/assets/css/plugins.min.css" />
    <link rel="stylesheet" href="vendor/assets/css/kaiadmin.min.css" />

    <!-- CSS Just for demo purpose, don't include it in your project -->
    <link rel="stylesheet" href="vendor/assets/css/demo.css" />

    <!-- Font Awesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />

    <!-- SweetAlert2 JS  -->
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11/dist/sweetalert2.min.js"></script>
</head>

<body>
    <div class="wrapper">
        <!-- Sidebar -->
        <div class="sidebar" data-background-color="dark">
            <div class="sidebar-logo">
                <!-- Logo Header -->
                <div class="logo-header" data-background-color="dark">
                    <a href="index.php" class="logo d-flex align-items-center text-decoration-none">
                        <img
                            src="img/icon.png"
                            alt="navbar brand"
                            class="navbar-brand rounded-circle me-3"
                            style="width: 60px; height: 60px; object-fit: cover; margin-top: 18px; margin-left: -10px;" />
                        <div class="navbar-brand">
                            <span class="fw-bold text-white" style="font-size: 1.2rem;">DWO Analytics</span>
                            <small class="d-block text-white" style="font-size: 0.8rem; line-height: 0.5;">Kelompok 11</small>
                        </div>
                    </a>
                    <div class="nav-toggle">
                        <button class="btn btn-toggle toggle-sidebar">
                            <i class="gg-menu-right"></i>
                        </button>
                        <button class="btn btn-toggle sidenav-toggler">
                            <i class="gg-menu-left"></i>
                        </button>
                    </div>
                    <button class="topbar-toggler more">
                        <i class="gg-more-vertical-alt"></i>
                    </button>
                </div>
                <!-- End Logo Header -->
            </div>
            <div class="sidebar-wrapper scrollbar scrollbar-inner">
                <div class="sidebar-content">
                    <ul class="nav nav-secondary">
                        <li class="nav-item">
                            <a href="index.php" class="nav-link active">
                                <i class="fas fa-home"></i>
                                <p>Dashboard</p>
                            </a>
                        </li>
                        <li class="nav-section">
                            <span class="sidebar-mini-icon">
                                <i class="fa-solid fa-ellipsis"></i>
                            </span>
                            <h4 class="text-section">Chart Menu</h4>
                        </li>
                        <li class="nav-item">
                            <a href="customer.php">
                                <i class="fa-solid fa-users"></i>
                                <p>Customers Chart</p>
                            </a>
                        </li>
                        <li class="nav-item active">
                            <a href="product.php">
                                <i class="fa fa-box-open"></i>
                                <p>Products Chart</p>
                            </a>
                        </li>
                        <li class="nav-item">
                            <a href="sales.php">
                                <i class="fa-solid fa-sack-dollar"></i>
                                <p>Sales Chart</p>
                            </a>
                        </li>
                        <li class="nav-item">
                            <a href="shipment.php">
                                <i class="fa-solid fa-truck-fast"></i>
                                <p>Shipment Chart</p>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <!-- End Sidebar -->

        <div class="main-panel">
            <div class="main-header">
                <!-- Navbar Header -->
                <nav class="navbar navbar-header navbar-header-transparent navbar-expand-lg border-bottom">
                    <div class="container-fluid">
                        <nav class="navbar navbar-header-left navbar-expand-lg navbar-form nav-search p-0 d-none d-lg-flex">
                            <div class="input-group">
                                <span
                                    class="form-control bg-transparent"
                                    style="font-weight: bold; font-size: medium; border: 2px solid #161b2b;">
                                    FINAL PROJECT | DATA WAREHOUSE & OLAP
                                </span>
                            </div>
                        </nav>

                        <ul class="navbar-nav topbar-nav ms-md-auto align-items-center">
                            <li class="nav-item topbar-icon dropdown hidden-caret">
                                <a
                                    class="nav-link"
                                    data-bs-toggle="dropdown"
                                    href="#"
                                    aria-expanded="false">
                                    <i class="fas fa-layer-group"></i>
                                </a>
                                <div class="dropdown-menu quick-actions animated fadeIn">
                                    <div class="quick-actions-header">
                                        <span class="title mb-1">Quick Actions</span>
                                        <span class="subtitle op-7">Shortcuts</span>
                                    </div>
                                    <div class="quick-actions-scroll scrollbar-outer">
                                        <div class="quick-actions-items">
                                            <div class="row m-0">
                                                <a class="col-6 col-md-4 p-0" href="#">
                                                    <div class="quick-actions-item">
                                                        <div
                                                            class="avatar-item rounded-circle"
                                                            style="background-color: #2b3137">
                                                            <i class="icon-social-github"></i>
                                                        </div>
                                                        <span class="text">Github</span>
                                                    </div>
                                                </a>
                                                <a class="col-6 col-md-4 p-0" href="#">
                                                    <div class="quick-actions-item">
                                                        <div
                                                            class="avatar-item rounded-circle"
                                                            style="background-color: #21a363">
                                                            <i class="fab fa-google-drive"></i>
                                                        </div>
                                                        <span
                                                            class="text"
                                                            style="line-height: 1.2; white-space: nowrap; font-size: 14px;">Google Drive</span>
                                                    </div>
                                                </a>
                                                <a class="col-6 col-md-4 p-0" href="#">
                                                    <div class="quick-actions-item">
                                                        <div
                                                            class="avatar-item rounded-circle"
                                                            style="background-color: #ff0000">
                                                            <i class="icon-social-youtube"></i>
                                                        </div>
                                                        <span class="text">Youtube</span>
                                                    </div>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li class="nav-item topbar-user dropdown hidden-caret">
                                <a
                                    class="dropdown-toggle profile-pic"
                                    data-bs-toggle="dropdown"
                                    href="#"
                                    aria-expanded="false">
                                    <div class="avatar-sm">
                                        <img
                                            src="img/user_image.png"
                                            alt="..."
                                            class="avatar-img rounded-circle" />
                                    </div>
                                    <span class="profile-username">
                                        <span class="op-7">Hi,</span>
                                        <span class="fw-bold">Admin</span>
                                    </span>
                                </a>
                                <ul class="dropdown-menu dropdown-user animated fadeIn" style="background-color: #6861cf;">
                                    <div class="dropdown-user-scroll scrollbar-outer">
                                        <li>
                                            <div class="user-box">
                                                <div class="avatar-lg">
                                                    <img
                                                        src="img/user_image.png"
                                                        alt="image profile"
                                                        class="avatar-img rounded" />
                                                </div>
                                                <div class="u-text">
                                                    <h4 style="color: white;">Admin</h4>
                                                    <button
                                                        onclick="confirmLogout()"
                                                        class="btn btn-sm logout-button-pulse"
                                                        style="background-color: #fff; color: #6861cf; border: none; padding: 5px 15px; font-size: 13px; margin-top: 3px; cursor: pointer; border-radius: 5px; transition: all 0.3s ease;">
                                                        <i class="fas fa-sign-out-alt me-1" style="font-size: 13px;"></i> Logout
                                                    </button>
                                                </div>
                                            </div>
                                        </li>
                                    </div>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </nav>
                <!-- End Navbar -->
            </div>

            <div class="container">
                <div class="page-inner">
                    <h3 class="fw-bold mb-3">Products</h3>
                    <div class="page-category">
                        Visualisasi Ini Menampilkan Data Produk Untuk Memberikan Wawasan Mengenai Kinerja Produk dan Tren Penjualan.
                    </div>

                    <?php
                    // KONEKSI DATABASE
                    $mysqli = mysqli_connect("localhost", "root", "", "fpdwo_adw");

                    // Check connection
                    if (!$mysqli) {
                        die("Connection failed: " . mysqli_connect_error());
                    }
                    ?>

                    <div class="row">
                        <!-- Header Total Products -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-info bubble-shadow-small">
                                                <img src="img/product/product.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 5px;">Total Products</p>
                                                <h4 class="card-title" style="line-height: 1.2;">
                                                    <?php
                                                    $sql = "SELECT COUNT(ProductID) as jumlah_produk from product_dimension";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    while ($row2 = mysqli_fetch_array($query)) {
                                                        echo number_format($row2['jumlah_produk'], 0, ".", ",");
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Total Discontinued Products -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-secondary bubble-shadow-small">
                                                <img src="img/product/out-of-stock.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 5px;">Total Discontinued <br> Products</p>
                                                <h4 class="card-title" style="line-height: 1.2;">
                                                    <?php
                                                    $sql = "SELECT COUNT(ProductID) as jumlah_produk_aktif 
                                                        FROM product_dimension 
                                                        WHERE SellEndDate IS NOT NULL";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    while ($row2 = mysqli_fetch_array($query)) {
                                                        echo number_format($row2['jumlah_produk_aktif'], 0, ".", ",");
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Total Product Subcategories -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-primary bubble-shadow-small" style="background-color: #FF9F43;">
                                                <img src="img/product/subcategory.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 5px;">Total Products <br> Subcategories</p>
                                                <h4 class="card-title" style="line-height: 1.2;">
                                                    <?php
                                                    $sql = "SELECT COUNT(DISTINCT ProductSubcategoryID) as jumlah_subkategori 
                                                        FROM product_dimension 
                                                        WHERE ProductSubcategoryID IS NOT NULL";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    if ($row2 = mysqli_fetch_array($query)) {
                                                        echo number_format($row2['jumlah_subkategori'], 0, ".", ",");
                                                    } else {
                                                        echo "0";
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Total Products Sold -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-success bubble-shadow-small">
                                                <img src="img/product/sold3.png" alt="Total Order" class="img-fluid" style="max-width: 50px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 5px;">Total Products <br> Sold</p>
                                                <h4 class="card-title" style=" line-height: 1.2;">
                                                    <?php
                                                    $sql = "SELECT SUM(OrderQty) as total_terjual FROM salesorder_detail";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    if ($row = mysqli_fetch_array($query)) {
                                                        echo number_format($row['total_terjual'], 0, ".", ",");
                                                    } else {
                                                        echo "0";
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Average Products Price -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-secondary bubble-shadow-small" style="background-color: #FF6B8B;">
                                                <img src="img/product/average-price.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 5px;"> Average Products <br> Price</p>
                                                <h4 class="card-title" style=" line-height: 1.2;">
                                                    <?php
                                                    $sql = "SELECT AVG(ListPrice) as rata_harga FROM product_dimension";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    while ($row2 = mysqli_fetch_array($query)) {
                                                        echo "$" . number_format($row2['rata_harga'], 2, ".", ",");
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <style>
                        .col-md-15 {
                            flex: 0 0 20%;
                            max-width: 20%;
                            padding: 0 8px;
                            margin-bottom: 15px;
                        }

                        .card-stats .card-body {
                            padding: 15px 10px;
                        }

                        .card-category {
                            font-weight: 500;
                        }

                        .card-title {
                            font-weight: 600;
                            margin-bottom: 0;
                        }

                        .numbers {
                            min-height: 60px;
                            display: flex;
                            flex-direction: column;
                            justify-content: center;
                        }

                        .icon-big {
                            padding: 12px;
                        }

                        .bubble-shadow-small {
                            width: 60px;
                            height: 60px;
                        }
                    </style>

                    <!-- Chart 1 : Penjualan Produk Berdasarkan Jumlah Terjual Per Tahun -->
                    <div class="row">
                        <div class="col-md-12">
                            <div class="card">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h4 class="card-title" id="productYearlySalesChartTitle">
                                                <i class="fas fa-chart-line me-2"></i>
                                                Penjualan Produk Berdasarkan Jumlah Terjual Per Tahun
                                            </h4>
                                            <small class="opacity-75" id="productYearlySalesChartSubtitle">
                                                Analisis Perkembangan Penjualan Produk dari Tahun ke Tahun
                                            </small>
                                        </div>
                                        <div class="badge bg-info">
                                            <i class="fa-solid fa-chart-column me-1"></i> Bar Chart
                                        </div>
                                        <div id="productYearlySalesChartBackBtn" style="display: none;">
                                            <button class="btn btn-sm btn-secondary" onclick="resetProductYearlySalesChart()">
                                                <i class="fas fa-arrow-left me-1"></i> Kembali ke Tahunan
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div class="card-body">
                                    <div class="alert alert-primary alert-dismissible fade show mb-4" role="alert">
                                        <div class="d-flex align-items-center">
                                            <i class="fas fa-info-circle me-2 fa-lg"></i>
                                            <div>
                                                <strong class="d-block mb-1">Analisis Tren Penjualan Tahunan</strong>
                                                <span class="small" id="productYearlySalesAlertText">Visualisasi ini menunjukkan perkembangan jumlah produk yang terjual dari tahun ke tahun. Analisis tren penjualan untuk identifikasi pola pertumbuhan dan kinerja produk.</span>
                                            </div>
                                        </div>
                                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                                    </div>
                                    <div class="chart-container" style="position: relative; height: 400px;">
                                        <div class="position-absolute top-0 start-0 p-3" id="productYearlySalesChartInstructions" style="z-index: 10;">
                                            <span class="badge bg-success bg-opacity-75" style="margin-top: -50px;">
                                                <i class="fas fa-hand-pointer me-1"></i> Klik Tahun Untuk Detail Produk
                                            </span>
                                        </div>
                                        <canvas id="productYearlySalesChart"></canvas>
                                    </div>
                                    <!-- Legend untuk statistik -->
                                    <div id="productYearlySalesLegend" class="mt-4"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Chart 2 : Penjualan Produk Berdasarkan Subkategori -->
                    <div class="row mt-4">
                        <div class="col-md-12">
                            <div class="card">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h4 class="card-title" id="productSubcategoryChartTitle">
                                                <i class="fas fa-chart-pie me-2"></i>Penjualan Produk Berdasarkan Subkategori
                                            </h4>
                                            <small class="opacity-75" id="productSubcategoryChartSubtitle">
                                                Visualisasi Distribusi Penjualan Berdasarkan Subkategori Produk
                                            </small>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="badge bg-info me-2">
                                                <i class="fas fa-chart-pie me-1"></i> Doughnut Chart
                                            </div>
                                            <div id="productSubcategoryChartBackBtn" style="display: none;">
                                                <button class="btn btn-sm btn-secondary" onclick="resetProductSubcategoryChart()">
                                                    <i class="fas fa-arrow-left me-1"></i> Kembali ke Subkategori
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="card-body">
                                    <div class="alert alert-info alert-dismissible fade show mb-4" role="alert">
                                        <div class="d-flex align-items-center">
                                            <i class="fas fa-info-circle me-3 fa-lg"></i>
                                            <div>
                                                <strong class="d-block mb-1">Analisis Distribusi Subkategori</strong>
                                                <span class="small" id="productSubcategoryAlertText">
                                                    Visualisasi ini menunjukkan distribusi penjualan berdasarkan subkategori produk. Setiap bagian mewakili satu subkategori dengan ukuran yang menunjukkan volume penjualan.
                                                </span>
                                            </div>
                                        </div>
                                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                                    </div>

                                    <!-- Doughnut Chart Container -->
                                    <div class="chart-container mb-4" style="position: relative; height: 450px;">
                                        <div class="position-absolute top-0 start-0 p-3" id="productSubcategoryChartInstructions" style="z-index: 10;">
                                            <span class="badge bg-success bg-opacity-75" style="margin-top: 20px;">
                                                <i class="fas fa-hand-pointer me-1"></i> Klik Subkategori Untuk Detail Produk
                                            </span>
                                        </div>
                                        <canvas id="productSubcategoryChart"></canvas>
                                    </div>

                                    <!-- Legend dan Statistik -->
                                    <div id="productSubcategoryChartLegend" class="row mt-3"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Chart 3 : Pendapatan per Tahun Berdasarkan Penjualan Produk -->
                    <div class="row mt-4">
                        <div class="col-md-12">
                            <div class="card border-0">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h4 class="card-title" id="productRevenueYearChartTitle">
                                                <i class="fas fa-chart-line me-2"></i>
                                                Pendapatan per Tahun Berdasarkan Penjualan Produk
                                            </h4>
                                            <small class="opacity-75" id="productRevenueYearChartSubtitle">
                                                Analisis Perkembangan Pendapatan dari Penjualan Produk dari Masa ke Masa
                                            </small>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="badge bg-info me-2">
                                                <i class="fa-solid fa-chart-line me-1"></i> Line Chart
                                            </div>
                                            <div id="productRevenueYearChartBackBtn" style="display: none;">
                                                <button class="btn btn-sm btn-secondary" onclick="resetProductRevenueYearChart()">
                                                    <i class="fas fa-arrow-left me-1"></i> Kembali ke Tahunan
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="card-body">
                                    <div class="alert alert-primary alert-dismissible fade show mb-4" role="alert">
                                        <div class="d-flex align-items-center">
                                            <i class="fas fa-info-circle me-3 fa-lg"></i>
                                            <div>
                                                <strong class="d-block mb-1" id="productRevenueYearAlertTitle">Analisis Pendapatan Tahunan</strong>
                                                <span class="small" id="productRevenueYearAlertText">
                                                    Visualisasi ini menunjukkan perkembangan pendapatan dari penjualan produk dari tahun ke tahun.
                                                    Identifikasi pola pertumbuhan pendapatan, tahun kinerja terbaik, dan peluang pengembangan.
                                                </span>
                                            </div>
                                        </div>
                                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                                    </div>

                                    <!-- Chart Container -->
                                    <div class="chart-container mb-4" style="position: relative; height: 450px;">
                                        <div class="position-absolute top-0 start-0 p-3" id="productRevenueYearChartInstructions" style="z-index: 10;">
                                            <span class="badge bg-success bg-opacity-75">
                                                <i class="fas fa-hand-pointer me-1"></i> Klik Tahun Untuk Detail Bulanan
                                            </span>
                                        </div>
                                        <canvas id="productRevenueYearChart"></canvas>
                                    </div>

                                    <!-- Legend dan Statistik -->
                                    <div id="productRevenueYearChartLegend" class="row mt-2"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <footer class="footer">
                <div class="container-fluid d-flex justify-content-end">
                    <div>
                        © <span style="color: #8B0000;">2025</span> Adventure Works
                        <span style="color: #00008B;">Database</span> Dashboard — Kelompok
                        <span style="color: #8B0000;">11</span>.
                        <span style="color: #00008B;">All</span> Rights Reserved.
                    </div>
                </div>
            </footer>
        </div>

        <!-- Custom template -->
        <div class="custom-template">
            <div class="title">Settings</div>
            <div class="custom-content">
                <div class="switcher">
                    <div class="switch-block">
                        <h4>Logo Header</h4>
                        <div class="btnSwitch">
                            <button
                                type="button"
                                class="selected changeLogoHeaderColor"
                                data-color="dark"></button>
                            <button
                                type="button"
                                class="selected changeLogoHeaderColor"
                                data-color="blue"></button>
                            <button
                                type="button"
                                class="changeLogoHeaderColor"
                                data-color="purple"></button>
                            <button
                                type="button"
                                class="changeLogoHeaderColor"
                                data-color="light-blue"></button>
                            <button
                                type="button"
                                class="changeLogoHeaderColor"
                                data-color="green"></button>
                            <button
                                type="button"
                                class="changeLogoHeaderColor"
                                data-color="orange"></button>
                            <button
                                type="button"
                                class="changeLogoHeaderColor"
                                data-color="red"></button>
                            <button
                                type="button"
                                class="changeLogoHeaderColor"
                                data-color="white"></button>
                            <br />
                            <button
                                type="button"
                                class="changeLogoHeaderColor"
                                data-color="dark2"></button>
                            <button
                                type="button"
                                class="changeLogoHeaderColor"
                                data-color="blue2"></button>
                            <button
                                type="button"
                                class="changeLogoHeaderColor"
                                data-color="purple2"></button>
                            <button
                                type="button"
                                class="changeLogoHeaderColor"
                                data-color="light-blue2"></button>
                            <button
                                type="button"
                                class="changeLogoHeaderColor"
                                data-color="green2"></button>
                            <button
                                type="button"
                                class="changeLogoHeaderColor"
                                data-color="orange2"></button>
                            <button
                                type="button"
                                class="changeLogoHeaderColor"
                                data-color="red2"></button>
                        </div>
                    </div>
                    <div class="switch-block">
                        <h4>Navbar Header</h4>
                        <div class="btnSwitch">
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="dark"></button>
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="blue"></button>
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="purple"></button>
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="light-blue"></button>
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="green"></button>
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="orange"></button>
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="red"></button>
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="white"></button>
                            <br />
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="dark2"></button>
                            <button
                                type="button"
                                class="selected changeTopBarColor"
                                data-color="blue2"></button>
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="purple2"></button>
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="light-blue2"></button>
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="green2"></button>
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="orange2"></button>
                            <button
                                type="button"
                                class="changeTopBarColor"
                                data-color="red2"></button>
                        </div>
                    </div>
                    <div class="switch-block">
                        <h4>Sidebar</h4>
                        <div class="btnSwitch">
                            <button
                                type="button"
                                class="selected changeSideBarColor"
                                data-color="white"></button>
                            <button
                                type="button"
                                class="changeSideBarColor"
                                data-color="dark"></button>
                            <button
                                type="button"
                                class="changeSideBarColor"
                                data-color="dark2"></button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="custom-toggle">
                <i class="icon-settings"></i>
            </div>
        </div>
        <!-- End Custom template -->
    </div>
    <!-- Custom Logout JS -->
    <script src="js/logout.js"></script>

    <!-- Chart Products JS -->
    <script src="productChart/productYearlySales.js"></script>
    <script src="productChart/productSubcategory.js"></script>
    <script src="productChart/productRevenueYear.js"></script>

    <!--   Core JS Files   -->
    <script src="vendor/assets/js/core/jquery-3.7.1.min.js"></script>
    <script src="vendor/assets/js/core/popper.min.js"></script>
    <script src="vendor/assets/js/core/bootstrap.min.js"></script>
    <!-- Chart JS -->
    <script src="vendor/assets/js/plugin/chart.js/chart.min.js"></script>
    <!-- jQuery Scrollbar -->
    <script src="vendor/assets/js/plugin/jquery-scrollbar/jquery.scrollbar.min.js"></script>
    <!-- Kaiadmin JS -->
    <script src="vendor/assets/js/kaiadmin.min.js"></script>
    <!-- Kaiadmin DEMO methods, don't include it in your project! -->
    <script src="vendor/assets/js/setting-demo2.js"></script>

    <script>
        // VARIABEL GLOBAL UNTUK DRILL-DOWN PRODUCT CHART
        window.productDrillState = {
            yearlySales: {
                currentMode: 'yearly',
                selectedYear: null,
                chartInstance: null
            },
            subcategory: {
                currentMode: 'subcategory',
                selectedSubcategoryId: null,
                selectedSubcategoryName: null,
                chartInstance: null
            },
            revenueYear: {
                currentMode: 'yearly',
                selectedYear: null,
                chartInstance: null
            }
        };

        // QUERY DATA UNTUK CHART 1: Penjualan Produk Berdasarkan Jumlah Terjual Per Tahun
        <?php
        // Query untuk mendapatkan total produk terjual per tahun dengan nama produk yang benar
        $sql_product_yearly = "SELECT 
            YEAR(soh.OrderDate) as year,
            pd.Name as product_name,
            SUM(sod.OrderQty) as total_quantity_sold,
            ROUND(SUM(sod.LineTotal), 2) as total_revenue,
            COUNT(DISTINCT sod.SalesOrderID) as total_orders,
            COUNT(DISTINCT pd.ProductID) as unique_products
        FROM salesorder_detail sod
        JOIN salesorder_header soh ON sod.SalesOrderID = soh.SalesOrderID
        JOIN product_dimension pd ON sod.ProductID = pd.ProductID
        WHERE soh.OrderDate IS NOT NULL
            AND pd.Name IS NOT NULL
            AND pd.Name != ''
        GROUP BY YEAR(soh.OrderDate), pd.ProductID, pd.Name
        ORDER BY year, total_quantity_sold DESC";

        $query_product_yearly = mysqli_query($mysqli, $sql_product_yearly);

        // Struktur data untuk tahunan
        $yearly_data = [];
        $product_years = [];
        $product_quantities = [];
        $product_revenues = [];

        // Struktur data untuk detail per tahun
        $year_product_details = [];

        while ($row = mysqli_fetch_array($query_product_yearly)) {
            $year = (int)$row['year'];
            $product_name = htmlspecialchars($row['product_name'], ENT_QUOTES);
            $quantity = (int)$row['total_quantity_sold'];
            $revenue = (float)$row['total_revenue'];

            // Simpan data tahunan
            if (!isset($yearly_data[$year])) {
                $yearly_data[$year] = [
                    'total_quantity' => 0,
                    'total_revenue' => 0,
                    'total_orders' => 0,
                    'unique_products' => 0,
                    'products' => []
                ];
            }

            $yearly_data[$year]['total_quantity'] += $quantity;
            $yearly_data[$year]['total_revenue'] += $revenue;
            $yearly_data[$year]['total_orders'] += (int)$row['total_orders'];
            $yearly_data[$year]['unique_products']++;

            // Simpan detail produk per tahun (maksimal 15 produk teratas per tahun)
            if (!isset($year_product_details[$year])) {
                $year_product_details[$year] = [];
            }

            // Batasi 15 produk teratas per tahun
            if (count($year_product_details[$year]) < 15) {
                $year_product_details[$year][] = [
                    'name' => $product_name,
                    'quantity' => $quantity,
                    'revenue' => $revenue,
                    'orders' => (int)$row['total_orders']
                ];
            }
        }

        // Persiapkan data untuk chart tahunan
        $product_years = array_keys($yearly_data);
        sort($product_years); // Urutkan tahun

        foreach ($product_years as $year) {
            $product_quantities[] = $yearly_data[$year]['total_quantity'];
            $product_revenues[] = $yearly_data[$year]['total_revenue'];
        }

        // Siapkan array year_details untuk chart
        $product_year_details = [];
        foreach ($product_years as $index => $year) {
            $product_year_details[] = [
                'year' => $year,
                'quantity' => $product_quantities[$index],
                'revenue' => $product_revenues[$index],
                'unique_products' => $yearly_data[$year]['unique_products'],
                'orders' => $yearly_data[$year]['total_orders'],
                'product_list' => $year_product_details[$year] // Simpan daftar produk untuk tahun ini
            ];
        }

        // Hitung statistik
        $total_quantity_all = array_sum($product_quantities);
        $total_revenue_all = array_sum($product_revenues);
        $total_years_product = count($product_years);
        $avg_quantity_per_year = $total_years_product > 0 ? round($total_quantity_all / $total_years_product, 0) : 0;
        $avg_revenue_per_year = $total_years_product > 0 ? round($total_revenue_all / $total_years_product, 2) : 0;

        // Cari tahun dengan penjualan tertinggi
        $peak_product_year = 0;
        $peak_quantity = 0;
        $peak_revenue_year = 0;
        $peak_revenue_amount = 0;

        if (!empty($product_quantities)) {
            $peak_quantity = max($product_quantities);
            $peak_quantity_index = array_search($peak_quantity, $product_quantities);
            $peak_product_year = $product_years[$peak_quantity_index];
        }

        if (!empty($product_revenues)) {
            $peak_revenue_amount = max($product_revenues);
            $peak_revenue_index = array_search($peak_revenue_amount, $product_revenues);
            $peak_revenue_year = $product_years[$peak_revenue_index];
        }

        // Hitung growth rate
        $product_growth_rate = 0;
        if ($total_years_product > 1) {
            $first_year_quantity = $product_quantities[0];
            $last_year_quantity = $product_quantities[count($product_quantities) - 1];
            if ($first_year_quantity > 0) {
                $product_growth_rate = round((($last_year_quantity - $first_year_quantity) / $first_year_quantity * 100), 1);
            }
        }
        ?>

        window.productYearlySalesData = {
            yearly: {
                labels: <?php echo json_encode($product_years); ?>,
                data: <?php echo json_encode($product_quantities); ?>,
                revenues: <?php echo json_encode($product_revenues); ?>,
                uniqueProducts: <?php echo json_encode(array_column($product_year_details, 'unique_products')); ?>,
                orders: <?php echo json_encode(array_column($product_year_details, 'orders')); ?>,
                yearDetails: <?php echo json_encode($product_year_details); ?>,
                // Tambahkan data produk per tahun untuk drill-down
                yearProducts: <?php echo json_encode($year_product_details); ?>,
                stats: {
                    totalQuantity: <?php echo $total_quantity_all; ?>,
                    totalRevenue: <?php echo $total_revenue_all; ?>,
                    totalYears: <?php echo $total_years_product; ?>,
                    avgQuantityPerYear: <?php echo $avg_quantity_per_year; ?>,
                    avgRevenuePerYear: <?php echo $avg_revenue_per_year; ?>,
                    peakYear: <?php echo $peak_product_year; ?>,
                    peakQuantity: <?php echo $peak_quantity; ?>,
                    peakRevenueYear: <?php echo $peak_revenue_year; ?>,
                    peakRevenue: <?php echo $peak_revenue_amount; ?>,
                    growthRate: <?php echo $product_growth_rate; ?>,
                    startYear: <?php echo !empty($product_years) ? min($product_years) : 0; ?>,
                    endYear: <?php echo !empty($product_years) ? max($product_years) : 0; ?>,
                    totalUniqueProducts: <?php echo array_sum(array_column($product_year_details, 'unique_products')); ?>,
                    totalOrders: <?php echo array_sum(array_column($product_year_details, 'orders')); ?>
                }
            }
        };

        // QUERY DATA UNTUK CHART 2: Penjualan Produk Berdasarkan Subkategori
        <?php
        // Query yang diperbaiki untuk subkategori
        $sql_subcategory_sales = "SELECT 
            psc.ProductSubcategoryID,
            psc.Name as subcategory_name,
            COUNT(DISTINCT pd.ProductID) as total_products,
            SUM(sod.OrderQty) as total_quantity_sold,
            COUNT(DISTINCT sod.SalesOrderID) as total_orders,
            ROUND(SUM(sod.LineTotal), 2) as total_revenue
        FROM salesorder_detail sod
        JOIN product_dimension pd ON sod.ProductID = pd.ProductID
        JOIN productsubcategory_dimension psc ON pd.ProductSubcategoryID = psc.ProductSubcategoryID
        WHERE psc.Name IS NOT NULL 
            AND psc.Name != ''
        GROUP BY psc.ProductSubcategoryID, psc.Name
        ORDER BY total_quantity_sold DESC
        LIMIT 8";

        $query_subcategory_sales = mysqli_query($mysqli, $sql_subcategory_sales);

        $subcategory_names = [];
        $subcategory_quantities = [];
        $subcategory_revenues = [];
        $subcategory_products = [];
        $subcategory_orders = [];
        $subcategory_details = [];

        while ($row = mysqli_fetch_array($query_subcategory_sales)) {
            $subcategory_names[] = htmlspecialchars($row['subcategory_name'], ENT_QUOTES);
            $subcategory_quantities[] = (int)$row['total_quantity_sold'];
            $subcategory_revenues[] = (float)$row['total_revenue'];
            $subcategory_products[] = (int)$row['total_products'];
            $subcategory_orders[] = (int)$row['total_orders'];
            $subcategory_details[] = [
                'id' => (int)$row['ProductSubcategoryID'],
                'name' => htmlspecialchars($row['subcategory_name'], ENT_QUOTES),
                'quantity' => (int)$row['total_quantity_sold'],
                'revenue' => (float)$row['total_revenue'],
                'products' => (int)$row['total_products'],
                'orders' => (int)$row['total_orders']
            ];
        }

        // Hitung total untuk persentase
        $total_subcategory_quantity = array_sum($subcategory_quantities);
        $total_subcategories = count($subcategory_names);

        // Hitung persentase untuk setiap subkategori
        $subcategory_percentages = [];
        foreach ($subcategory_quantities as $quantity) {
            $percentage = $total_subcategory_quantity > 0 ? round(($quantity / $total_subcategory_quantity) * 100, 2) : 0;
            $subcategory_percentages[] = $percentage;
        }

        // Update subcategory details dengan persentase
        foreach ($subcategory_details as &$detail) {
            $detail['percentage'] = $total_subcategory_quantity > 0 ?
                round(($detail['quantity'] / $total_subcategory_quantity) * 100, 2) : 0;
        }

        // Hitung statistik
        $total_subcategory_revenue = array_sum($subcategory_revenues);
        $avg_subcategory_quantity = $total_subcategories > 0 ? round($total_subcategory_quantity / $total_subcategories, 1) : 0;
        $avg_subcategory_revenue = $total_subcategories > 0 ? round($total_subcategory_revenue / $total_subcategories, 2) : 0;

        // Top 3 subcategories
        $top_subcategories = array_slice($subcategory_details, 0, 3);
        ?>

        window.productSubcategoryData = {
            subcategory: {
                labels: <?php echo json_encode($subcategory_names); ?>,
                data: <?php echo json_encode($subcategory_quantities); ?>,
                revenues: <?php echo json_encode($subcategory_revenues); ?>,
                percentages: <?php echo json_encode($subcategory_percentages); ?>,
                products: <?php echo json_encode($subcategory_products); ?>,
                orders: <?php echo json_encode($subcategory_orders); ?>,
                subcategoryDetails: <?php echo json_encode($subcategory_details); ?>,
                stats: {
                    totalQuantity: <?php echo $total_subcategory_quantity; ?>,
                    totalRevenue: <?php echo $total_subcategory_revenue; ?>,
                    totalSubcategories: <?php echo $total_subcategories; ?>,
                    averageQuantity: <?php echo $avg_subcategory_quantity; ?>,
                    averageRevenue: <?php echo $avg_subcategory_revenue; ?>,
                    topSubcategories: <?php echo json_encode($top_subcategories); ?>,
                    totalProducts: <?php echo array_sum($subcategory_products); ?>,
                    totalOrders: <?php echo array_sum($subcategory_orders); ?>
                }
            }
        };

        // QUERY DATA UNTUK CHART 3: Pendapatan per Tahun Berdasarkan Penjualan Produk
        <?php
        // Query untuk mendapatkan total pendapatan per tahun dari produk
        $sql_product_revenue_year = "SELECT 
            YEAR(soh.OrderDate) as year,
            COUNT(DISTINCT sod.ProductID) as unique_products,
            COUNT(DISTINCT sod.SalesOrderID) as total_orders,
            ROUND(SUM(sod.LineTotal), 2) as total_revenue,
            ROUND(AVG(sod.LineTotal), 2) as avg_order_value,
            ROUND((SUM(sod.LineTotal) * 100.0 / (SELECT SUM(LineTotal) FROM salesorder_detail)), 2) as percentage,
            ROUND(SUM(sod.OrderQty), 0) as total_quantity
        FROM salesorder_detail sod
        JOIN salesorder_header soh ON sod.SalesOrderID = soh.SalesOrderID
        WHERE soh.OrderDate IS NOT NULL
        GROUP BY YEAR(soh.OrderDate)
        ORDER BY year";

        $query_product_revenue_year = mysqli_query($mysqli, $sql_product_revenue_year);

        $product_revenue_years = [];
        $product_revenue_totals = [];
        $product_revenue_quantities = [];
        $product_revenue_orders = [];
        $product_revenue_avg_values = [];
        $product_revenue_percentages = [];
        $product_revenue_unique_products = [];
        $product_revenue_year_details = [];

        while ($row = mysqli_fetch_array($query_product_revenue_year)) {
            $product_revenue_years[] = (int)$row['year'];
            $product_revenue_totals[] = (float)$row['total_revenue'];
            $product_revenue_quantities[] = (int)$row['total_quantity'];
            $product_revenue_orders[] = (int)$row['total_orders'];
            $product_revenue_avg_values[] = (float)$row['avg_order_value'];
            $product_revenue_percentages[] = (float)$row['percentage'];
            $product_revenue_unique_products[] = (int)$row['unique_products'];
            $product_revenue_year_details[] = [
                'year' => (int)$row['year'],
                'revenue' => (float)$row['total_revenue'],
                'quantity' => (int)$row['total_quantity'],
                'orders' => (int)$row['total_orders'],
                'avg_order_value' => (float)$row['avg_order_value'],
                'percentage' => (float)$row['percentage'],
                'unique_products' => (int)$row['unique_products']
            ];
        }

        // Hitung statistik lengkap
        $total_product_revenue_all = array_sum($product_revenue_totals);
        $total_product_revenue_years = count($product_revenue_years);
        $average_product_revenue_per_year = $total_product_revenue_years > 0 ? round($total_product_revenue_all / $total_product_revenue_years, 2) : 0;

        // Cari tahun dengan pendapatan tertinggi
        $highest_product_revenue_year = 0;
        $highest_product_revenue = 0;
        $highest_product_revenue_index = -1;

        if (!empty($product_revenue_totals)) {
            $highest_product_revenue = max($product_revenue_totals);
            $highest_product_revenue_index = array_search($highest_product_revenue, $product_revenue_totals);
            $highest_product_revenue_year = $product_revenue_years[$highest_product_revenue_index];
        }

        // Hitung growth rate jika ada data lebih dari 1 tahun
        $product_revenue_growth_rate = 0;
        if ($total_product_revenue_years > 1) {
            $first_year_product_revenue = $product_revenue_totals[0];
            $last_year_product_revenue = $product_revenue_totals[count($product_revenue_totals) - 1];
            if ($first_year_product_revenue > 0) {
                $product_revenue_growth_rate = round((($last_year_product_revenue - $first_year_product_revenue) / $first_year_product_revenue * 100), 1);
            }
        }

        // Tahun awal dan akhir
        $product_revenue_start_year = !empty($product_revenue_years) ? min($product_revenue_years) : 0;
        $product_revenue_end_year = !empty($product_revenue_years) ? max($product_revenue_years) : 0;

        // Hitung kontribusi tertinggi
        $highest_product_contribution = !empty($product_revenue_percentages) ? max($product_revenue_percentages) : 0;

        // Total keseluruhan
        $total_product_quantity_all = array_sum($product_revenue_quantities);
        $total_product_orders_all = array_sum($product_revenue_orders);
        $total_product_unique_all = array_sum($product_revenue_unique_products);
        ?>

        window.productRevenueYearData = {
            yearly: {
                labels: <?php echo json_encode($product_revenue_years); ?>,
                data: <?php echo json_encode($product_revenue_totals); ?>,
                quantities: <?php echo json_encode($product_revenue_quantities); ?>,
                orders: <?php echo json_encode($product_revenue_orders); ?>,
                avgValues: <?php echo json_encode($product_revenue_avg_values); ?>,
                percentages: <?php echo json_encode($product_revenue_percentages); ?>,
                uniqueProducts: <?php echo json_encode($product_revenue_unique_products); ?>,
                yearDetails: <?php echo json_encode($product_revenue_year_details); ?>,
                stats: {
                    totalRevenue: <?php echo $total_product_revenue_all; ?>,
                    totalYears: <?php echo $total_product_revenue_years; ?>,
                    averageRevenue: <?php echo $average_product_revenue_per_year; ?>,
                    highestYear: <?php echo $highest_product_revenue_year; ?>,
                    highestRevenue: <?php echo $highest_product_revenue; ?>,
                    highestYearIndex: <?php echo $highest_product_revenue_index; ?>,
                    startYear: <?php echo $product_revenue_start_year; ?>,
                    endYear: <?php echo $product_revenue_end_year; ?>,
                    growthRate: <?php echo $product_revenue_growth_rate; ?>,
                    highestContribution: <?php echo $highest_product_contribution; ?>,
                    totalQuantity: <?php echo $total_product_quantity_all; ?>,
                    totalOrders: <?php echo $total_product_orders_all; ?>,
                    totalUniqueProducts: <?php echo $total_product_unique_all; ?>,
                    avgQuantityPerYear: <?php echo $total_product_revenue_years > 0 ? round($total_product_quantity_all / $total_product_revenue_years, 0) : 0; ?>,
                    avgOrdersPerYear: <?php echo $total_product_revenue_years > 0 ? round($total_product_orders_all / $total_product_revenue_years, 0) : 0; ?>,
                    peakYear: <?php echo $highest_product_revenue_year; ?>,
                    peakRevenue: <?php echo $highest_product_revenue; ?>
                }
            }
        };

        // =============================================
        // FUNGSI AJAX UNTUK DRILL-DOWN PRODUCT CHART
        // =============================================

        // 1. FUNGSI UNTUK CHART 1: DRILL-DOWN KE PRODUK PER TAHUN
        function getProductsByYearData(year, callback) {
            $.ajax({
                url: 'api/product/get_products_by_year.php',
                type: 'GET',
                data: {
                    year: year
                },
                dataType: 'json',
                success: function(response) {
                    callback(response);
                },
                error: function(xhr, status, error) {
                    console.error('AJAX Error (Products by Year):', error);

                    // Fallback data
                    const fallbackData = {
                        success: true,
                        data: {
                            labels: ['Product A', 'Product B', 'Product C', 'Product D', 'Product E', 'Product F', 'Product G', 'Product H'],
                            data: Array(8).fill(0).map(() => Math.floor(Math.random() * 500) + 100),
                            revenues: Array(8).fill(0).map(() => Math.floor(Math.random() * 50000) + 10000),
                            percentages: Array(8).fill(0).map(() => Math.random() * 100),
                            productDetails: Array(8).fill(0).map((_, i) => ({
                                name: `Product ${String.fromCharCode(65 + i)}`,
                                quantity: Math.floor(Math.random() * 500) + 100,
                                revenue: Math.floor(Math.random() * 50000) + 10000,
                                percentage: Math.random() * 100,
                                price: Math.floor(Math.random() * 100) + 20
                            })),
                            stats: {
                                totalProducts: 8,
                                totalQuantity: 2500,
                                totalRevenue: 250000,
                                avgProductRevenue: 31250,
                                topProduct: 'Product A',
                                topProductQuantity: 600,
                                topProductRevenue: 75000,
                                year: year
                            }
                        }
                    };
                    callback(fallbackData);
                }
            });
        }

        // 2. FUNGSI UNTUK CHART 2: DRILL-DOWN KE PRODUK PER SUBCATEGORY
        function getProductsBySubcategoryData(subcategoryId, subcategoryName, callback) {
            // Tampilkan loading status
            const originalText = document.getElementById('productSubcategoryAlertText').innerHTML;
            document.getElementById('productSubcategoryAlertText').innerHTML =
                `<span class="text-info">
                    <i class="fas fa-spinner fa-spin me-1"></i>
                    Memuat data produk untuk subkategori ${subcategoryName}...
                </span>`;

            $.ajax({
                url: 'api/product/get_products_by_subcategory.php',
                type: 'GET',
                data: {
                    subcategory_id: subcategoryId,
                    subcategory_name: subcategoryName
                },
                dataType: 'json',
                success: function(response) {
                    // Restore alert text
                    document.getElementById('productSubcategoryAlertText').innerHTML =
                        `Visualisasi ini menunjukkan distribusi penjualan produk dalam subkategori ${subcategoryName}. 
                        Analisis produk dengan penjualan tertinggi untuk strategi inventory dan promosi.
                        <span id="productSubcategoryDrillInfo" style="display: inline;">
                            <br><strong>Sedang melihat:</strong> Produk dalam subkategori ${subcategoryName}. 
                            Klik "Kembali ke Subkategori" untuk kembali.
                        </span>`;
                    callback(response);
                },
                error: function(xhr, status, error) {
                    console.error('AJAX Error (Products by Subcategory):', error);

                    // Restore alert text
                    document.getElementById('productSubcategoryAlertText').innerHTML =
                        `Visualisasi ini menunjukkan distribusi penjualan produk dalam subkategori ${subcategoryName}. 
                        Analisis produk dengan penjualan tertinggi untuk strategi inventory dan promosi.
                        <span id="productSubcategoryDrillInfo" style="display: inline;">
                            <br><strong>Sedang melihat:</strong> Produk dalam subkategori ${subcategoryName}. 
                            Klik "Kembali ke Subkategori" untuk kembali.
                        </span>`;

                    // Fallback data
                    const fallbackData = {
                        success: true,
                        data: {
                            labels: ['Product X1', 'Product X2', 'Product X3', 'Product X4', 'Product X5'],
                            data: Array(5).fill(0).map(() => Math.floor(Math.random() * 300) + 50),
                            revenues: Array(5).fill(0).map(() => Math.floor(Math.random() * 30000) + 5000),
                            percentages: Array(5).fill(0).map(() => Math.random() * 100),
                            productDetails: Array(5).fill(0).map((_, i) => ({
                                name: `Product ${subcategoryName} ${i + 1}`,
                                quantity: Math.floor(Math.random() * 300) + 50,
                                revenue: Math.floor(Math.random() * 30000) + 5000,
                                percentage: Math.random() * 100,
                                price: Math.floor(Math.random() * 80) + 15
                            })),
                            stats: {
                                totalProducts: 5,
                                totalQuantity: 1000,
                                totalRevenue: 125000,
                                avgProductRevenue: 25000,
                                topProduct: `Product ${subcategoryName} 1`,
                                topProductQuantity: 350,
                                topProductRevenue: 45000,
                                subcategoryId: subcategoryId,
                                subcategoryName: subcategoryName
                            }
                        }
                    };
                    callback(fallbackData);
                }
            });
        }

        // 1. FUNGSI UNTUK CHART 3: DRILL-DOWN KE 10 PRODUK DENGAN PENDAPATAN TERTINGGI PER TAHUN
        function getTopProductsByRevenueData(year, callback) {
            // Tampilkan loading status
            const alertText = document.getElementById('productRevenueYearAlertText');
            if (alertText) {
                alertText.innerHTML = `
            <span class="text-info">
                <i class="fas fa-spinner fa-spin me-1"></i>
                Memuat data produk dengan pendapatan tertinggi untuk tahun ${year}...
            </span>`;
            }

            $.ajax({
                url: 'api/product/get_top_products_by_revenue.php',
                type: 'GET',
                data: {
                    year: year
                },
                dataType: 'json',
                success: function(response) {
                    // Restore alert text
                    if (alertText && response.success) {
                        alertText.innerHTML = `
                    Visualisasi ini menunjukkan 10 produk dengan pendapatan tertinggi pada tahun ${year}. 
                    Analisis produk unggulan untuk strategi inventory dan promosi.
                    <span id="productRevenueYearDrillInfo" style="display: inline;">
                        <br><strong>Sedang melihat:</strong> 10 Produk dengan Pendapatan Tertinggi Tahun ${year}. 
                        Klik "Kembali ke Tahunan" untuk kembali.
                    </span>`;
                    }
                    callback(response);
                },
                error: function(xhr, status, error) {
                    console.error('AJAX Error (Top Products by Revenue):', error);

                    // Restore alert text
                    if (alertText) {
                        alertText.innerHTML = `
                    Visualisasi ini menunjukkan 10 produk dengan pendapatan tertinggi pada tahun ${year}. 
                    Analisis produk unggulan untuk strategi inventory dan promosi.
                    <span id="productRevenueYearDrillInfo" style="display: inline;">
                        <br><strong>Sedang melihat:</strong> 10 Produk dengan Pendapatan Tertinggi Tahun ${year}. 
                        Klik "Kembali ke Tahunan" untuk kembali.
                    </span>`;
                    }

                    // Fallback data
                    const fallbackData = {
                        success: true,
                        data: {
                            labels: [
                                'Product Alpha', 'Product Beta', 'Product Gamma', 'Product Delta',
                                'Product Epsilon', 'Product Zeta', 'Product Eta', 'Product Theta',
                                'Product Iota', 'Product Kappa'
                            ],
                            data: [45000, 38000, 32000, 28000, 25000, 22000, 19000, 17000, 15000, 13000],
                            quantities: [450, 380, 320, 280, 250, 220, 190, 170, 150, 130],
                            revenues: [45000, 38000, 32000, 28000, 25000, 22000, 19000, 17000, 15000, 13000],
                            percentages: [22.5, 19.0, 16.0, 14.0, 12.5, 11.0, 9.5, 8.5, 7.5, 6.5],
                            orders: [90, 76, 64, 56, 50, 44, 38, 34, 30, 26],
                            productDetails: Array(10).fill(0).map((_, i) => ({
                                name: `Product ${String.fromCharCode(65 + i)}`,
                                quantity: 450 - (i * 30),
                                revenue: 45000 - (i * 3500),
                                percentage: 22.5 - (i * 2.0),
                                orders: 90 - (i * 6),
                                avg_price: 100 + (i * 5)
                            })),
                            stats: {
                                totalRevenue: 250000,
                                averageRevenue: 25000,
                                topProduct: 'Product Alpha',
                                topProductRevenue: 45000,
                                topProductPercentage: 22.5,
                                totalProducts: 10,
                                totalQuantity: 2500,
                                totalOrders: 500,
                                year: year
                            }
                        }
                    };
                    callback(fallbackData);
                }
            });
        }

        // =============================================
        // FUNGSI RESET UNTUK PRODUCT CHART
        // =============================================

        // 1. Reset Chart 1: Product Yearly Sales
        function resetProductYearlySalesChart() {
            window.productDrillState.yearlySales.currentMode = 'yearly';
            window.productDrillState.yearlySales.selectedYear = null;

            // Update UI
            document.getElementById('productYearlySalesChartTitle').innerHTML =
                `<i class="fas fa-chart-line me-2"></i>Penjualan Produk Berdasarkan Jumlah Terjual Per Tahun`;
            document.getElementById('productYearlySalesChartSubtitle').textContent =
                'Analisis Perkembangan Penjualan Produk dari Tahun ke Tahun';
            document.getElementById('productYearlySalesChartBackBtn').style.display = 'none';

            // Reload chart
            if (window.initProductYearlySalesChart) {
                window.initProductYearlySalesChart();
            }
        }

        // 2. Reset Chart 2: Product Subcategory
        function resetProductSubcategoryChart() {
            window.productDrillState.subcategory.currentMode = 'subcategory';
            window.productDrillState.subcategory.selectedSubcategoryId = null;
            window.productDrillState.subcategory.selectedSubcategoryName = null;

            // Update UI
            document.getElementById('productSubcategoryChartTitle').innerHTML =
                `<i class="fas fa-chart-pie me-2"></i>Penjualan Produk Berdasarkan Subkategori`;
            document.getElementById('productSubcategoryChartSubtitle').textContent =
                'Visualisasi Distribusi Penjualan Berdasarkan Subkategori Produk';

            // Update alert text
            const alertText = document.getElementById('productSubcategoryAlertText');
            if (alertText) {
                alertText.innerHTML =
                    'Visualisasi ini menunjukkan distribusi penjualan berdasarkan subkategori produk. Setiap bagian mewakili satu subkategori dengan ukuran yang menunjukkan volume penjualan.';
            }

            // Sembunyikan drill info
            const drillInfo = document.getElementById('productSubcategoryDrillInfo');
            if (drillInfo) {
                drillInfo.style.display = 'none';
            }

            // Sembunyikan tombol kembali
            const backBtn = document.getElementById('productSubcategoryChartBackBtn');
            if (backBtn) {
                backBtn.style.display = 'none';
            }

            // Tampilkan instruksi klik
            const instructions = document.getElementById('productSubcategoryChartInstructions');
            if (instructions) {
                instructions.style.display = 'block';
            }

            // Reload chart
            if (window.initProductSubcategoryChart) {
                window.initProductSubcategoryChart();
            }
        }

        // 3. Reset Chart 3: Product Revenue Year
        function resetProductRevenueYearChart() {
            window.productDrillState.revenueYear.currentMode = 'yearly';
            window.productDrillState.revenueYear.selectedYear = null;

            // Update UI
            document.getElementById('productRevenueYearChartTitle').innerHTML = `
                <i class="fas fa-chart-line me-2"></i>Pendapatan per Tahun Berdasarkan Penjualan Produk`;
            document.getElementById('productRevenueYearChartSubtitle').textContent =
                'Analisis Perkembangan Pendapatan dari Penjualan Produk dari Masa ke Masa';
            document.getElementById('productRevenueYearAlertTitle').textContent =
                'Analisis Pendapatan Tahunan';
            document.getElementById('productRevenueYearAlertText').textContent =
                'Visualisasi ini menunjukkan perkembangan pendapatan dari penjualan produk dari tahun ke tahun. Identifikasi pola pertumbuhan pendapatan, tahun kinerja terbaik, dan peluang pengembangan.';

            // Sembunyikan drill info
            const drillInfo = document.getElementById('productRevenueYearDrillInfo');
            if (drillInfo) {
                drillInfo.style.display = 'none';
            }

            // Sembunyikan tombol kembali
            document.getElementById('productRevenueYearChartBackBtn').style.display = 'none';

            // Tampilkan instruksi
            const instructions = document.getElementById('productRevenueYearChartInstructions');
            if (instructions) {
                instructions.style.display = 'block';
            }

            // Reload chart
            if (window.initProductRevenueYearChart) {
                window.initProductRevenueYearChart();
            }
        }

        // =============================================
        // FUNGSI DRILL-DOWN UNTUK PRODUCT CHART
        // =============================================

        // 1. Drill Chart 1: Product Yearly Sales
        function drillToProductYear(year) {
            // Update drill state
            window.productDrillState.yearlySales.currentMode = 'products';
            window.productDrillState.yearlySales.selectedYear = year;

            // Update UI
            document.getElementById('productYearlySalesChartTitle').innerHTML =
                `<i class="fas fa-chart-line me-2"></i>Produk Terjual pada Tahun ${year}`;
            document.getElementById('productYearlySalesChartSubtitle').textContent =
                `Analisis Produk dengan Penjualan Tertinggi pada Tahun ${year}`;

            // Tampilkan tombol kembali
            document.getElementById('productYearlySalesChartBackBtn').style.display = 'block';

            // Sembunyikan instruksi
            const instructions = document.getElementById('productYearlySalesChartInstructions');
            if (instructions) {
                instructions.style.display = 'none';
            }

            // Reload chart
            if (window.initProductYearlySalesChart) {
                window.initProductYearlySalesChart();
            }
        }

        // 2. Drill Chart 2: Product Subcategory
        function drillToProductSubcategory(subcategoryId, subcategoryName) {
            // Update drill state
            window.productDrillState.subcategory.currentMode = 'products';
            window.productDrillState.subcategory.selectedSubcategoryId = subcategoryId;
            window.productDrillState.subcategory.selectedSubcategoryName = subcategoryName;

            // Update UI
            document.getElementById('productSubcategoryChartTitle').innerHTML =
                `<i class="fas fa-chart-pie me-2"></i>Produk dalam Subkategori ${subcategoryName}`;
            document.getElementById('productSubcategoryChartSubtitle').textContent =
                `Visualisasi Distribusi Penjualan Produk dalam Subkategori ${subcategoryName}`;

            // Update alert text
            const alertText = document.getElementById('productSubcategoryAlertText');
            if (alertText) {
                alertText.innerHTML =
                    `Visualisasi ini menunjukkan distribusi penjualan produk dalam subkategori ${subcategoryName}. 
                    Analisis produk dengan penjualan tertinggi untuk strategi inventory dan promosi.
                    <span id="productSubcategoryDrillInfo" style="display: inline;">
                        <br><strong>Sedang melihat:</strong> Produk dalam subkategori ${subcategoryName}. 
                        Klik "Kembali ke Subkategori" untuk kembali.
                    </span>`;
            }

            // Tampilkan drill info
            const drillInfo = document.getElementById('productSubcategoryDrillInfo');
            if (drillInfo) {
                drillInfo.style.display = 'inline';
            }

            // Tampilkan tombol kembali
            const backBtn = document.getElementById('productSubcategoryChartBackBtn');
            if (backBtn) {
                backBtn.style.display = 'block';
            }

            // Sembunyikan instruksi
            const instructions = document.getElementById('productSubcategoryChartInstructions');
            if (instructions) {
                instructions.style.display = 'none';
            }

            // Reload chart
            if (window.initProductSubcategoryChart) {
                window.initProductSubcategoryChart();
            }
        }

        // 3. Drill Chart 3: Product Revenue Year
        function drillToProductRevenueYear(year) {
            // Update drill state
            window.productDrillState.revenueYear.currentMode = 'products';
            window.productDrillState.revenueYear.selectedYear = year;

            // Update UI
            document.getElementById('productRevenueYearChartTitle').innerHTML = `
        <i class="fas fa-chart-bar me-2"></i>10 Produk dengan Pendapatan Tertinggi (${year})`;
            document.getElementById('productRevenueYearChartSubtitle').textContent =
                `Analisis Produk Unggulan Berdasarkan Pendapatan pada Tahun ${year}`;
            document.getElementById('productRevenueYearAlertTitle').textContent =
                `Analisis Produk Unggulan ${year}`;

            // Update drill info
            const drillInfo = document.getElementById('productRevenueYearDrillInfo');
            if (drillInfo) {
                drillInfo.innerHTML = `
            <strong>Sedang melihat:</strong> 10 Produk dengan Pendapatan Tertinggi Tahun ${year}. 
            Klik "Kembali ke Tahunan" untuk kembali.`;
                drillInfo.style.display = 'inline';
            }

            // Tampilkan tombol kembali
            document.getElementById('productRevenueYearChartBackBtn').style.display = 'block';

            // Sembunyikan instruksi
            const instructions = document.getElementById('productRevenueYearChartInstructions');
            if (instructions) {
                instructions.style.display = 'none';
            }

            // Reload chart
            if (window.initProductRevenueYearChart) {
                window.initProductRevenueYearChart();
            }
        }

        // =============================================
        // FUNGSI UTILITY UNTUK FORMAT DATA
        // =============================================

        // Fungsi untuk format angka dengan separator
        function formatProductNumber(num) {
            return num.toLocaleString('id-ID');
        }

        // Fungsi untuk format mata uang
        function formatProductCurrency(amount) {
            return '$' + amount.toLocaleString('id-ID', {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
            });
        }

        // Fungsi untuk format persentase
        function formatProductPercentage(value) {
            return value.toFixed(1) + '%';
        }

        // Fungsi untuk membuat warna acak untuk chart produk
        function generateProductChartColors(count, alpha = 0.9) {
            const productColors = [
                '86, 207, 225', // Cyan - untuk tahun
                '104, 97, 207', // Ungu - untuk subkategori
                '255, 152, 0', // Oranye - untuk pendapatan
                '86, 207, 150', // Hijau muda - untuk kuantitas
                '207, 86, 150', // Merah muda - untuk produk
                '150, 86, 207', // Ungu muda - untuk produk lainnya
                '76, 175, 80', // Hijau - untuk pertumbuhan
                '33, 150, 243', // Biru - untuk analisis
                '244, 67, 54', // Merah - untuk peringatan
                '156, 39, 176' // Ungu tua - untuk highlight
            ];

            const colors = [];
            for (let i = 0; i < count; i++) {
                const colorIndex = i % productColors.length;
                colors.push(`rgba(${productColors[colorIndex]}, ${alpha})`);
            }
            return colors;
        }
    </script>
</body>

</html>