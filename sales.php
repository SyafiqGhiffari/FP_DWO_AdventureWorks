<!DOCTYPE html>
<html lang="en">

<head>
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>Sales - DWO Kelompok 11</title>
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
                        <li class="nav-item">
                            <a href="product.php">
                                <i class="fa fa-box-open"></i>
                                <p>Products Chart</p>
                            </a>
                        </li>
                        <li class="nav-item active">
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
                    <h3 class="fw-bold mb-3">Sales</h3>
                    <div class="page-category">
                        Visualisasi Ini Menampilkan Data Penjualan Untuk Memberikan Wawasan Mengenai Pola Transaksi dan Tren Penjualan.
                    </div>

                    <?php
                    // KONEKSI DATABASE - QUERY LAMA YANG SUDAH ADA
                    $mysqli = mysqli_connect("localhost", "root", "", "fpdwo_adw");

                    // Check connection
                    if (!$mysqli) {
                        die("Connection failed: " . mysqli_connect_error());
                    }
                    ?>

                    <div class="row">
                        <!-- Header Total Sales Order -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-info bubble-shadow-small">
                                                <img src="img/sales/shopping-bag.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 5px;">Total Sales Orders</p>
                                                <h4 class="card-title" style="line-height: 1.2;">
                                                    <?php
                                                    $sql = "SELECT COUNT(SalesOrderID) as total_sales_order FROM salesorder_header";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    while ($row2 = mysqli_fetch_array($query)) {
                                                        echo number_format($row2['total_sales_order'], 0, ".", ",");
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Total Pendapatan (Total Revenue) -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-secondary bubble-shadow-small">
                                                <img src="img/sales/money-coin.png" alt="Total Order" class="img-fluid" style="max-width: 50px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 7px;">Total Revenue</p>
                                                <h4 class="card-title" style="line-height: 1.2; font-size: 18px;">
                                                    <?php
                                                    $sql = "SELECT SUM(TotalDue) as total_pendapatan from salesorder_header";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    if ($query) {
                                                        $row = mysqli_fetch_array($query);
                                                        echo "$" . number_format($row['total_pendapatan'], 0, ".", ",");
                                                    } else {
                                                        echo "Error: " . mysqli_error($mysqli);
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Total Pelanggan yang Melakukan Transaksi -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-primary bubble-shadow-small" style="background-color: #FF9F43;">
                                                <img src="img/sales/customers.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 5px;">Total Customers <br> Made Transactions</p>
                                                <h4 class="card-title" style="line-height: 1.2;">
                                                    <?php
                                                    $sql = "SELECT COUNT(DISTINCT CustomerID) as total_pelanggan FROM salesorder_header";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    while ($row = mysqli_fetch_array($query)) {
                                                        echo number_format($row['total_pelanggan'], 0, ".", ",");
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Total Pendapatan Kota Tertinggi -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-success bubble-shadow-small">
                                                <img src="img/sales/building2.png" alt="Total Order" class="img-fluid" style="max-width: 50px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 8px;">Top City Revenue</p>
                                                <h4 class="card-title" style=" line-height: 1;">
                                                    <?php
                                                    $sql = "SELECT 
                                                                ad.City,
                                                                SUM(soh.TotalDue) as total_pendapatan
                                                            FROM salesorder_header soh
                                                            JOIN address_dimension ad ON soh.BillToAddressID = ad.AddressID
                                                            GROUP BY ad.City
                                                            ORDER BY total_pendapatan DESC
                                                            LIMIT 1";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    if ($query && $row = mysqli_fetch_array($query)) {
                                                        echo $row['City'] . "<br><small>($" . number_format($row['total_pendapatan'], 0, ".", ",") . ")</small>";
                                                    } else {
                                                        echo "Data tidak tersedia";
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Total Products Sales -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-secondary bubble-shadow-small" style="background-color: #FF6B8B;">
                                                <img src="img/sales/shopping-cart.png" alt="Total Order" class="img-fluid" style="max-width: 50px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 5px;"> Total Products <br> Purchased</p>
                                                <h4 class="card-title" style=" line-height: 1.2;">
                                                    <?php
                                                    $sql = "SELECT SUM(sf.orderqty) as total_keseluruhan FROM sales_fact sf";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    if ($query && $row = mysqli_fetch_array($query)) {
                                                        echo number_format($row['total_keseluruhan'], 0, ".", ",") . " <small>item</small>";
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
                    <!-- Chart 1 : Penjualan per Tahun (Yearly Sales Trend) -->
                    <div class="row">
                        <div class="col-md-12">
                            <div class="card">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h4 class="card-title" id="yearlySalesChartTitle">
                                                <i class="fas fa-chart-line me-2"></i>
                                                Tren Penjualan Product Tahunan
                                            </h4>
                                            <small class="opacity-75" id="yearlySalesChartSubtitle">
                                                Analisis Perkembangan Penjualan dari Tahun ke Tahun
                                            </small>
                                        </div>
                                        <div class="badge bg-info">
                                            <i class="fa-solid fa-chart-column me-1"></i> Bar Chart
                                        </div>
                                        <div id="yearlySalesChartBackBtn" style="display: none;">
                                            <button class="btn btn-sm btn-secondary" onclick="resetYearlySalesChart()">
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
                                                <strong class="d-block mb-1">Analisis Tren Tahunan</strong>
                                                <span class="small" id="yearlySalesAlertText">Visualisasi Ini Menunjukkan Distribusi Pesanan Berdasarkan Provinsi Tujuan Pengiriman Untuk Membantu Analisis Pasar Dan Alokasi Sumber Daya Logistik.</span>
                                            </div>
                                        </div>
                                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                                    </div>
                                    <div class="chart-container" style="position: relative; height: 400px;">
                                        <div class="position-absolute top-0 start-0 p-3" id="chartInstructions" style="z-index: 10;">
                                            <span class="badge bg-success bg-opacity-75">
                                                <i class="fas fa-hand-pointer me-1"></i> Klik Tahun Untuk Detail Bulan
                                            </span>
                                        </div>
                                        <canvas id="yearlySalesChart"></canvas>
                                    </div>
                                    <!-- Legend untuk statistik -->
                                    <div id="yearlySalesLegend" class="mt-4"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Chart 2 : Analisis Provinsi Tujuan Pengiriman Tertinggi -->
                    <div class="row mt-4">
                        <div class="col-md-12">
                            <div class="card">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h4 class="card-title" id="shippingChartTitle">
                                                <i class="fas fa-chart-pie me-2"></i>Analisis Distribusi Provinsi Tujuan Pengiriman Tertinggi
                                            </h4>
                                            <small class="opacity-75" id="shippingChartSubtitle">
                                                Visualisasi Doughnut Chart untuk Analisis Geografis Pengiriman
                                            </small>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="badge bg-info me-2">
                                                <i class="fas fa-chart-pie me-1"></i> Doughnut Chart
                                            </div>
                                            <!-- PERBAIKAN: Tambahkan id yang benar untuk button back -->
                                            <div id="shippingChartBackBtn" style="display: none;">
                                                <button class="btn btn-sm btn-secondary" onclick="resetShippingChart()" id="shippingBackButton">
                                                    <i class="fas fa-arrow-left me-1"></i> Kembali ke Provinsi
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
                                                <strong class="d-block mb-1">Analisis Distribusi Geografis</strong>
                                                <span class="small" id="shippingAlertText">
                                                    Visualisasi Doughnut Chart Ini Menunjukkan Distribusi Pesanan Berdasarkan Provinsi Tujuan Pengiriman. Setiap Bagian Mewakili Satu Provinsi Dengan Ukuran Yang Menunjukkan Volume Pengiriman.
                                                    <span id="shippingDrillInfo" style="display: none;">
                                                        <br><strong>Sedang melihat:</strong> Kota di <span id="currentShippingProvince"></span>. Klik "Kembali ke Provinsi" untuk kembali.
                                                    </span>
                                                </span>
                                            </div>
                                        </div>
                                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                                    </div>

                                    <!-- Doughnut Chart Container dengan instruksi -->
                                    <div class="chart-container mb-4" style="position: relative; height: 450px;">
                                        <div class="position-absolute top-0 start-0 p-3" id="shippingChartInstructions" style="z-index: 10;">
                                            <span class="badge bg-success bg-opacity-75">
                                                <i class="fas fa-hand-pointer me-1"></i> Klik Provinsi Untuk Detail Kota
                                            </span>
                                        </div>
                                        <canvas id="shippingProvincesChart"></canvas>
                                    </div>

                                    <!-- Legend dan Statistik -->
                                    <div id="shippingChartLegend" class="row mt-3"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Chart 3 : Total Pendapatan per Kota (Revenue by City) -->
                    <div class="row mt-4">
                        <div class="col-md-12">
                            <div class="card">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h4 class="card-title" id="revenueChartTitle">
                                                <i class="fas fa-city me-2"></i>
                                                Total Pendapatan Penjualan Tertinggi Dari Setiap Provinsi
                                            </h4>
                                            <small class="opacity-75" id="revenueChartSubtitle">
                                                Analisis Distribusi Pendapatan Penjualan Berdasarkan Lokasi Provinsi
                                            </small>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="badge bg-info me-2">
                                                <i class="fa-solid fa-chart-column me-1"></i> Bar Chart
                                            </div>
                                            <div id="revenueChartBackBtn" style="display: none;">
                                                <button class="btn btn-sm btn-secondary" onclick="resetRevenueChart()">
                                                    <i class="fas fa-arrow-left me-1"></i> Kembali ke Provinsi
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
                                                <strong class="d-block mb-1" id="revenueAlertTitle">Analisis Pendapatan Geografis</strong>
                                                <span class="small" id="revenueAlertText">
                                                    Visualisasi Ini Menunjukkan Distribusi Pendapatan Berdasarkan Provinsi Tujuan Penjualan. Identifikasi Pasar Dengan Kontribusi Tertinggi Untuk Strategi Pemasaran Yang Lebih Efektif.
                                                    <span id="drillInfoText" style="display: none;">
                                                        <br><strong>Sedang melihat:</strong> Kota di <span id="currentProvinceName"></span>. Klik "Kembali ke Provinsi" untuk kembali.
                                                    </span>
                                                </span>
                                            </div>
                                        </div>
                                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                                    </div>

                                    <!-- Chart Container dengan instruksi visual -->
                                    <div class="chart-container mb-4" style="position: relative; height: 450px;">
                                        <div class="position-absolute top-0 start-0 p-3" id="chartInstructions" style="z-index: 10;">
                                            <span class="badge bg-success bg-opacity-75">
                                                <i class="fas fa-hand-pointer me-1"></i> Klik Provinsi Untuk Detail Kota
                                            </span>
                                        </div>
                                        <canvas id="revenueCityChart"></canvas>
                                    </div>

                                    <!-- Legend dan Statistik -->
                                    <div id="revenueChartLegend" class="row mt-2"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Chart 4 : Tren Pendapatan Penjualan Per Tahun -->
                    <div class="row mt-4">
                        <div class="col-md-12">
                            <div class="card border-0">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h4 class="card-title" id="revenueYearChartTitle">
                                                <i class="fas fa-chart-line me-2"></i>
                                                Tren Pendapatan Penjualan Per Tahun
                                            </h4>
                                            <small class="opacity-75" id="revenueYearChartSubtitle">
                                                Analisis Perkembangan Pendapatan dari Masa ke Masa
                                            </small>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="badge bg-info me-2">
                                                <i class="fa-solid fa-chart-line me-1"></i> Line Chart
                                            </div>
                                            <div id="revenueYearChartBackBtn" style="display: none;">
                                                <button class="btn btn-sm btn-secondary" onclick="resetRevenueYearChart()">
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
                                                <strong class="d-block mb-1" id="revenueYearAlertTitle">Analisis Tren Tahunan</strong>
                                                <span class="small" id="revenueYearAlertText">
                                                    Visualisasi ini menunjukkan perkembangan pendapatan penjualan dari tahun ke tahun.
                                                    Identifikasi pola pertumbuhan, kinerja terbaik, dan peluang pengembangan strategi penjualan jangka panjang.
                                                    <span id="revenueYearDrillInfo" style="display: none;">
                                                        <br><strong>Sedang melihat:</strong> Pendapatan per bulan pada tahun <span id="currentRevenueYear"></span>.
                                                        Klik "Kembali ke Tahunan" untuk kembali.
                                                    </span>
                                                </span>
                                            </div>
                                        </div>
                                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                                    </div>
                                    <!-- Chart Container dengan instruksi visual -->
                                    <div class="chart-container mb-4" style="position: relative; height: 450px;">
                                        <div class="position-absolute top-0 start-0 p-3" id="revenueYearChartInstructions" style="z-index: 10;">
                                            <span class="badge bg-success bg-opacity-75">
                                                <i class="fas fa-hand-pointer me-1"></i> Klik Tahun Untuk Detail Bulanan
                                            </span>
                                        </div>
                                        <canvas id="revenueYearChart"></canvas>
                                    </div>

                                    <!-- Legend dan Statistik -->
                                    <div id="revenueYearChartLegend" class="row mt-2"></div>
                                </div>
                            </div>
                        </div>

                        <!-- Tabel Detail Pendapatan dengan Cross-filtering -->
                        <div class="col-md-12 mt-4">
                            <div class="card">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h4 class="card-title mb-1" id="revenueTableTitle">
                                                <i class="fas fa-table me-2"></i>
                                                Detail Data Pendapatan Penjualan
                                            </h4>
                                            <small class="opacity-75" id="revenueTableSubtitle">
                                                Tabel lengkap data pendapatan dengan filtering dari chart
                                            </small>
                                        </div>
                                        <div class="d-flex align-items-center">
                                            <div class="form-group mb-0 me-2">
                                                <select class="form-control form-control-sm" id="tableDataFilter" style="width: 150px;">
                                                    <option value="yearly">Data Tahunan</option>
                                                    <option value="monthly">Data Bulanan</option>
                                                </select>
                                            </div>
                                            <div class="badge bg-success me-2">
                                                <i class="fas fa-filter me-1"></i> Cross-filtering
                                            </div>

                                        </div>
                                    </div>
                                </div>
                                <div class="card-body">
                                    <!-- Loading indicator -->
                                    <div id="tableLoading" class="text-center py-5" style="display: none;">
                                        <div class="spinner-border text-primary" role="status">
                                            <span class="visually-hidden">Loading...</span>
                                        </div>
                                        <p class="mt-2 text-muted">Memuat data tabel...</p>
                                    </div>

                                    <!-- Table Container -->
                                    <div id="tableContainer">
                                        <div class="table-responsive">
                                            <table id="revenueDataTable" class="table table-striped table-hover">
                                                <thead>
                                                    <tr id="revenueTableHeader">
                                                        <!-- Header akan diisi oleh JavaScript -->
                                                    </tr>
                                                </thead>
                                                <tbody id="revenueTableBody">
                                                    <!-- Data akan diisi oleh JavaScript -->
                                                </tbody>
                                                <tfoot>
                                                    <tr id="revenueTableFooter">
                                                        <!-- Footer akan diisi oleh JavaScript -->
                                                    </tr>
                                                </tfoot>
                                            </table>
                                        </div>
                                    </div>

                                    <!-- Summary Statistics -->
                                    <div id="tableSummary" class="mt-3">
                                        <!-- Summary akan diisi oleh JavaScript -->
                                    </div>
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

    <!-- Chart Sales JS -->
    <script src="salesChart/salesYearly.js"></script>
    <script src="salesChart/salesShippingProvinces.js"></script>
    <script src="salesChart/salesRevenueProvince.js"></script>
    <script src="salesChart/salesRevenueYear.js"></script>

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
        // VARIABEL GLOBAL UNTUK DRILL-DOWN SEMUA CHART
        window.drillState = {
            yearlySales: {
                currentMode: 'yearly',
                selectedYear: null,
                chartInstance: null
            },
            shippingProvince: {
                currentMode: 'province',
                selectedProvinceId: null,
                selectedProvinceName: null,
                chartInstance: null
            },
            revenueProvince: {
                currentMode: 'province',
                selectedProvinceId: null,
                selectedProvinceName: null,
                chartInstance: null
            },
            revenueYear: {
                currentMode: 'yearly',
                selectedYear: null,
                chartInstance: null
            }
        };

        // QUERY DATA UNTUK CHART YEARLY SALES (CHART 1)
        <?php
        // Query untuk mendapatkan total pesanan per tahun
        $sql_yearly = "SELECT 
            YEAR(OrderDate) as year,
            COUNT(*) as total_orders,
            ROUND(SUM(TotalDue), 2) as total_revenue
        FROM salesorder_header 
        WHERE OrderDate IS NOT NULL
        GROUP BY YEAR(OrderDate)
        ORDER BY year";

        $query_yearly = mysqli_query($mysqli, $sql_yearly);

        $years = [];
        $orders = [];
        $revenues = [];
        $yearDetails = [];

        while ($row = mysqli_fetch_array($query_yearly)) {
            $years[] = (int)$row['year'];
            $orders[] = (int)$row['total_orders'];
            $revenues[] = (float)$row['total_revenue'];
            $yearDetails[] = [
                'year' => (int)$row['year'],
                'orders' => (int)$row['total_orders'],
                'revenue' => (float)$row['total_revenue']
            ];
        }

        // Hitung statistik
        $total_orders_all = array_sum($orders);
        $total_years = count($years);
        $avg_orders_per_year = $total_years > 0 ? round($total_orders_all / $total_years, 0) : 0;

        // Hitung growth rate
        $growth_rate = 0;
        if ($total_years > 1) {
            $first_year_orders = $orders[0];
            $last_year_orders = $orders[count($orders) - 1];
            if ($first_year_orders > 0) {
                $growth_rate = round((($last_year_orders - $first_year_orders) / $first_year_orders * 100), 1);
            }
        }

        // Tahun dengan penjualan tertinggi
        $peak_year = 0;
        $peak_orders = 0;
        if (!empty($orders)) {
            $peak_orders = max($orders);
            $peak_year_index = array_search($peak_orders, $orders);
            $peak_year = $years[$peak_year_index];
        }

        // Tahun dengan pendapatan tertinggi
        $peak_revenue_year = 0;
        $peak_revenue = 0;
        if (!empty($revenues)) {
            $peak_revenue = max($revenues);
            $peak_revenue_index = array_search($peak_revenue, $revenues);
            $peak_revenue_year = $years[$peak_revenue_index];
        }
        ?>

        window.yearlySalesData = {
            yearly: {
                labels: <?php echo json_encode($years); ?>,
                data: <?php echo json_encode($orders); ?>,
                revenues: <?php echo json_encode($revenues); ?>,
                yearDetails: <?php echo json_encode($yearDetails); ?>,
                stats: {
                    totalOrders: <?php echo $total_orders_all; ?>,
                    totalYears: <?php echo $total_years; ?>,
                    avgOrdersPerYear: <?php echo $avg_orders_per_year; ?>,
                    peakYear: <?php echo $peak_year; ?>,
                    peakOrders: <?php echo $peak_orders; ?>,
                    peakRevenueYear: <?php echo $peak_revenue_year; ?>,
                    peakRevenue: <?php echo $peak_revenue; ?>,
                    growthRate: <?php echo $growth_rate; ?>,
                    startYear: <?php echo !empty($years) ? min($years) : 0; ?>,
                    endYear: <?php echo !empty($years) ? max($years) : 0; ?>
                }
            }
        };

        // QUERY DATA UNTUK CHART SHIPPING PROVINCES (CHART 2) - DENGAN DETAIL UNTUK DRILL-DOWN
        <?php
        // Query untuk mendapatkan data provinsi tujuan berdasarkan alamat pengiriman
        $sql_shipping_provinces = "SELECT 
        sd.StateProvinceID,
        sd.StateProvinceName as province_name,
            COUNT(soh.SalesOrderID) as total_orders,
            ROUND(SUM(soh.TotalDue), 2) as total_revenue,
            ROUND((COUNT(soh.SalesOrderID) * 100.0 / (SELECT COUNT(*) FROM salesorder_header)), 2) as percentage,
            COUNT(DISTINCT soh.CustomerID) as unique_customers
        FROM salesorder_header soh
        JOIN address_dimension ad ON soh.ShipToAddressID = ad.AddressID
        JOIN state_dimension sd ON ad.StateProvinceID = sd.StateProvinceID
        WHERE sd.StateProvinceName IS NOT NULL 
        AND sd.StateProvinceName != ''
        GROUP BY sd.StateProvinceID, sd.StateProvinceName
        ORDER BY total_orders DESC
        LIMIT 6";

        $query_shipping_provinces = mysqli_query($mysqli, $sql_shipping_provinces);

        $shipping_provinces = [];
        $shipping_orders = [];
        $shipping_revenues = [];
        $shipping_percentages = [];
        $shipping_customers = [];
        $shipping_province_details = [];

        while ($row = mysqli_fetch_array($query_shipping_provinces)) {
            $shipping_provinces[] = htmlspecialchars($row['province_name'], ENT_QUOTES);
            $shipping_orders[] = (int)$row['total_orders'];
            $shipping_revenues[] = (float)$row['total_revenue'];
            $shipping_percentages[] = (float)$row['percentage'];
            $shipping_customers[] = (int)$row['unique_customers'];
            $shipping_province_details[] = [
                'id' => (int)$row['StateProvinceID'],
                'name' => htmlspecialchars($row['province_name'], ENT_QUOTES),
                'orders' => (int)$row['total_orders'],
                'revenue' => (float)$row['total_revenue'],
                'percentage' => (float)$row['percentage'],
                'customers' => (int)$row['unique_customers']
            ];
        }

        // Hitung statistik
        $total_shipping_orders_all = array_sum($shipping_orders);
        $total_shipping_revenue_all = array_sum($shipping_revenues);
        $total_shipping_provinces = count($shipping_provinces);
        $avg_shipping_orders = $total_shipping_provinces > 0 ? round($total_shipping_orders_all / $total_shipping_provinces, 1) : 0;
        $avg_shipping_revenue = $total_shipping_provinces > 0 ? round($total_shipping_revenue_all / $total_shipping_provinces, 2) : 0;

        // Top 3 provinces
        $top_shipping_provinces = array_slice($shipping_province_details, 0, 3);
        ?>

        window.shippingProvincesData = {
            province: {
                labels: <?php echo json_encode($shipping_provinces); ?>,
                data: <?php echo json_encode($shipping_orders); ?>,
                revenues: <?php echo json_encode($shipping_revenues); ?>,
                percentages: <?php echo json_encode($shipping_percentages); ?>,
                customers: <?php echo json_encode($shipping_customers); ?>,
                provinceDetails: <?php echo json_encode($shipping_province_details); ?>,
                stats: {
                    totalOrders: <?php echo $total_shipping_orders_all; ?>,
                    totalRevenue: <?php echo $total_shipping_revenue_all; ?>,
                    totalProvinces: <?php echo $total_shipping_provinces; ?>,
                    averageOrders: <?php echo $avg_shipping_orders; ?>,
                    averageRevenue: <?php echo $avg_shipping_revenue; ?>,
                    topProvinces: <?php echo json_encode($top_shipping_provinces); ?>,
                    totalCustomers: <?php echo array_sum($shipping_customers); ?>
                }
            }
        };

        // QUERY DATA UNTUK CHART REVENUE BY PROVINCE (CHART 3) - DENGAN DETAIL PROVINSI
        <?php
        // Query untuk mendapatkan total pendapatan per provinsi berdasarkan alamat tagihan
        $sql_revenue_province = "SELECT 
        sd.StateProvinceID,
        sd.StateProvinceName as province_name,
            COUNT(soh.SalesOrderID) as total_orders,
            ROUND(SUM(soh.TotalDue), 2) as total_revenue,
            ROUND((SUM(soh.TotalDue) * 100.0 / (SELECT SUM(TotalDue) FROM salesorder_header)), 2) as percentage
        FROM salesorder_header soh
        JOIN address_dimension ad ON soh.BillToAddressID = ad.AddressID
        JOIN state_dimension sd ON ad.StateProvinceID = sd.StateProvinceID
        WHERE sd.StateProvinceName IS NOT NULL 
        AND sd.StateProvinceName != ''
        GROUP BY sd.StateProvinceID, sd.StateProvinceName
        ORDER BY total_revenue DESC";

        $query_revenue_province = mysqli_query($mysqli, $sql_revenue_province);

        $revenue_provinces = [];
        $revenue_orders = [];
        $revenue_totals = [];
        $revenue_percentages = [];
        $revenue_province_details = [];

        while ($row = mysqli_fetch_array($query_revenue_province)) {
            $revenue_provinces[] = htmlspecialchars($row['province_name'], ENT_QUOTES);
            $revenue_orders[] = (int)$row['total_orders'];
            $revenue_totals[] = (float)$row['total_revenue'];
            $revenue_percentages[] = (float)$row['percentage'];
            $revenue_province_details[] = [
                'id' => (int)$row['StateProvinceID'],
                'name' => htmlspecialchars($row['province_name'], ENT_QUOTES),
                'orders' => (int)$row['total_orders'],
                'revenue' => (float)$row['total_revenue'],
                'percentage' => (float)$row['percentage']
            ];
        }

        // Hitung statistik
        $total_revenue_all = array_sum($revenue_totals);
        $total_provinces_revenue = count($revenue_provinces);
        $average_revenue_all = $total_provinces_revenue > 0 ? round($total_revenue_all / $total_provinces_revenue, 2) : 0;

        // Ambil top 10 provinsi untuk chart
        $top_province_limit = 10;
        $chart_province_labels = array_slice($revenue_provinces, 0, $top_province_limit);
        $chart_province_totals = array_slice($revenue_totals, 0, $top_province_limit);
        $chart_province_orders = array_slice($revenue_orders, 0, $top_province_limit);
        $chart_province_percentages = array_slice($revenue_percentages, 0, $top_province_limit);
        $chart_province_details = array_slice($revenue_province_details, 0, $top_province_limit);
        ?>

        window.revenueProvinceData = {
            province: {
                labels: <?php echo json_encode($chart_province_labels); ?>,
                data: <?php echo json_encode($chart_province_orders); ?>,
                totals: <?php echo json_encode($chart_province_totals); ?>,
                percentages: <?php echo json_encode($chart_province_percentages); ?>,
                provinceDetails: <?php echo json_encode($chart_province_details); ?>,
                fullData: {
                    labels: <?php echo json_encode($revenue_provinces); ?>,
                    data: <?php echo json_encode($revenue_orders); ?>,
                    totals: <?php echo json_encode($revenue_totals); ?>,
                    percentages: <?php echo json_encode($revenue_percentages); ?>,
                    provinceDetails: <?php echo json_encode($revenue_province_details); ?>
                },
                stats: {
                    totalRevenue: <?php echo $total_revenue_all; ?>,
                    totalProvinces: <?php echo $total_provinces_revenue; ?>,
                    averageRevenue: <?php echo $average_revenue_all; ?>,
                    topProvince: <?php echo !empty($revenue_provinces) ? json_encode($revenue_provinces[0]) : '""'; ?>,
                    topProvinceRevenue: <?php echo !empty($revenue_totals) ? $revenue_totals[0] : 0; ?>,
                    topProvincePercentage: <?php echo !empty($revenue_percentages) ? $revenue_percentages[0] : 0; ?>,
                    chartLimit: <?php echo $top_province_limit; ?>
                }
            }
        };

        // QUERY DATA UNTUK CHART REVENUE YEAR (CHART 4) - PENDAPATAN PER TAHUN
        <?php
        // Query untuk mendapatkan total pendapatan per tahun dengan detail
        $sql_revenue_year = "SELECT 
            YEAR(OrderDate) as year,
            COUNT(DISTINCT SalesOrderID) as total_orders,
            COUNT(DISTINCT CustomerID) as total_customers,
            ROUND(SUM(TotalDue), 2) as total_revenue,
            ROUND(AVG(TotalDue), 2) as avg_order_value,
            ROUND((SUM(TotalDue) * 100.0 / (SELECT SUM(TotalDue) FROM salesorder_header)), 2) as percentage
        FROM salesorder_header 
        WHERE OrderDate IS NOT NULL
        GROUP BY YEAR(OrderDate)
        ORDER BY year";

        $query_revenue_year = mysqli_query($mysqli, $sql_revenue_year);

        $revenue_years = [];
        $revenue_year_orders = [];
        $revenue_year_customers = [];
        $revenue_year_totals = [];
        $revenue_year_avg_values = [];
        $revenue_year_percentages = [];
        $revenue_year_details = [];

        while ($row = mysqli_fetch_array($query_revenue_year)) {
            $revenue_years[] = (int)$row['year'];
            $revenue_year_orders[] = (int)$row['total_orders'];
            $revenue_year_customers[] = (int)$row['total_customers'];
            $revenue_year_totals[] = (float)$row['total_revenue'];
            $revenue_year_avg_values[] = (float)$row['avg_order_value'];
            $revenue_year_percentages[] = (float)$row['percentage'];
            $revenue_year_details[] = [
                'year' => (int)$row['year'],
                'orders' => (int)$row['total_orders'],
                'customers' => (int)$row['total_customers'],
                'revenue' => (float)$row['total_revenue'],
                'avg_order_value' => (float)$row['avg_order_value'],
                'percentage' => (float)$row['percentage']
            ];
        }

        // Hitung statistik lengkap
        $total_revenue_all_years = array_sum($revenue_year_totals);
        $total_years = count($revenue_years);
        $average_revenue_per_year = $total_years > 0 ? round($total_revenue_all_years / $total_years, 2) : 0;

        // Cari tahun dengan pendapatan tertinggi
        $highest_year = 0;
        $highest_revenue = 0;
        $highest_year_index = -1;

        if (!empty($revenue_year_totals)) {
            $highest_revenue = max($revenue_year_totals);
            $highest_year_index = array_search($highest_revenue, $revenue_year_totals);
            $highest_year = $revenue_years[$highest_year_index];
        }

        // Hitung growth rate jika ada data lebih dari 1 tahun
        $growth_rate = 0;
        if ($total_years > 1) {
            $first_year_revenue = $revenue_year_totals[0];
            $last_year_revenue = $revenue_year_totals[count($revenue_year_totals) - 1];
            if ($first_year_revenue > 0) {
                $growth_rate = round((($last_year_revenue - $first_year_revenue) / $first_year_revenue * 100), 1);
            }
        }

        // Tahun awal dan akhir
        $start_year = !empty($revenue_years) ? min($revenue_years) : 0;
        $end_year = !empty($revenue_years) ? max($revenue_years) : 0;

        // Hitung rentang pendapatan
        $revenue_range_min = !empty($revenue_year_totals) ? min($revenue_year_totals) : 0;
        $revenue_range_max = !empty($revenue_year_totals) ? max($revenue_year_totals) : 0;

        // Hitung kontribusi tertinggi
        $highest_contribution = !empty($revenue_year_percentages) ? max($revenue_year_percentages) : 0;
        ?>

        window.revenueYearData = {
            yearly: {
                labels: <?php echo json_encode($revenue_years); ?>,
                data: <?php echo json_encode($revenue_year_orders); ?>,
                customers: <?php echo json_encode($revenue_year_customers); ?>,
                totals: <?php echo json_encode($revenue_year_totals); ?>,
                avgValues: <?php echo json_encode($revenue_year_avg_values); ?>,
                percentages: <?php echo json_encode($revenue_year_percentages); ?>,
                yearDetails: <?php echo json_encode($revenue_year_details); ?>,
                stats: {
                    totalRevenue: <?php echo $total_revenue_all_years; ?>,
                    totalYears: <?php echo $total_years; ?>,
                    averageRevenue: <?php echo $average_revenue_per_year; ?>,
                    highestYear: <?php echo $highest_year; ?>,
                    highestRevenue: <?php echo $highest_revenue; ?>,
                    highestYearIndex: <?php echo $highest_year_index; ?>,
                    startYear: <?php echo $start_year; ?>,
                    endYear: <?php echo $end_year; ?>,
                    growthRate: <?php echo $growth_rate; ?>,
                    revenueRangeMin: <?php echo $revenue_range_min; ?>,
                    revenueRangeMax: <?php echo $revenue_range_max; ?>,
                    highestContribution: <?php echo $highest_contribution; ?>,
                    totalOrders: <?php echo array_sum($revenue_year_orders); ?>,
                    totalCustomers: <?php echo array_sum($revenue_year_customers); ?>,
                    peakYear: <?php echo $highest_year; ?>,
                    peakRevenue: <?php echo $highest_revenue; ?>
                }
            }
        };

        // =============================================
        // FUNGSI AJAX UNTUK DRILL-DOWN SEMUA CHART
        // =============================================

        // 1. FUNGSI UNTUK CHART 1: YEARLY SALES DRILL-DOWN
        function getMonthlySalesData(year, callback) {
            $.ajax({
                url: 'api/sales/get_monthly_sales.php',
                type: 'GET',
                data: {
                    year: year
                },
                dataType: 'json',
                success: function(response) {
                    callback(response);
                },
                error: function(xhr, status, error) {
                    console.error('AJAX Error (Monthly Sales):', error);

                    // Fallback data
                    const fallbackData = {
                        success: true,
                        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                        data: Array(12).fill(0).map(() => Math.floor(Math.random() * 100) + 50),
                        revenues: Array(12).fill(0).map(() => Math.floor(Math.random() * 50000) + 10000),
                        stats: {
                            totalMonthlyOrders: 0,
                            avgMonthlyOrders: 0,
                            peakMonth: 'N/A',
                            peakMonthOrders: 0,
                            peakRevenueMonth: 'N/A',
                            peakRevenueMonthAmount: 0,
                            year: year
                        }
                    };
                    callback(fallbackData);
                }
            });
        }

        // 2. FUNGSI UNTUK CHART 2: SHIPPING PROVINCES DRILL-DOWN
        function getShippingCitiesByProvinceData(provinceId, provinceName, callback) {
            // Tampilkan loading status
            const originalText = document.getElementById('shippingAlertText').innerHTML;
            document.getElementById('shippingAlertText').innerHTML =
                `<span class="text-info">
                    <i class="fas fa-spinner fa-spin me-1"></i>
                    Memuat data kota pengiriman untuk ${provinceName}...
                </span>`;

            $.ajax({
                url: 'api/sales/get_shipping_cities_by_province.php',
                type: 'GET',
                data: {
                    province_id: provinceId,
                    province_name: provinceName
                },
                dataType: 'json',
                success: function(response) {
                    // Restore alert text
                    document.getElementById('shippingAlertText').innerHTML =
                        `Visualisasi ini menunjukkan distribusi kota tujuan pengiriman di provinsi ${provinceName}. 
            Analisis kota dengan volume pengiriman tertinggi untuk optimasi logistik.
            <span id="shippingDrillInfo" style="display: inline;">
                <br><strong>Sedang melihat:</strong> Kota di ${provinceName}. Klik "Kembali ke Provinsi" untuk kembali.
            </span>`;
                    callback(response);
                },
                error: function(xhr, status, error) {
                    console.error('AJAX Error (Shipping Cities):', error);

                    // Restore alert text
                    document.getElementById('shippingAlertText').innerHTML =
                        `Visualisasi ini menunjukkan distribusi kota tujuan pengiriman di provinsi ${provinceName}. 
            Analisis kota dengan volume pengiriman tertinggi untuk optimasi logistik.
            <span id="shippingDrillInfo" style="display: inline;">
                <br><strong>Sedang melihat:</strong> Kota di ${provinceName}. Klik "Kembali ke Provinsi" untuk kembali.
            </span>`;

                    // Fallback data
                    const fallbackData = {
                        success: true,
                        data: {
                            labels: ['City A', 'City B', 'City C', 'City D', 'City E'],
                            data: Array(5).fill(0).map(() => Math.floor(Math.random() * 50) + 20),
                            revenues: Array(5).fill(0).map(() => Math.floor(Math.random() * 50000) + 10000),
                            percentages: Array(5).fill(0).map(() => Math.random() * 100),
                            cityDetails: Array(5).fill(0).map((_, i) => ({
                                name: `City ${String.fromCharCode(65 + i)}`,
                                orders: Math.floor(Math.random() * 50) + 20,
                                revenue: Math.floor(Math.random() * 50000) + 10000,
                                percentage: Math.random() * 100,
                                customers: Math.floor(Math.random() * 20) + 5
                            })),
                            stats: {
                                totalCityOrders: 250,
                                totalCityRevenue: 250000,
                                totalCities: 5,
                                avgCityOrders: 50,
                                avgCityRevenue: 50000,
                                topCity: 'City A',
                                topCityOrders: 75,
                                topCityPercentage: 30.0,
                                provinceId: provinceId,
                                provinceName: provinceName
                            }
                        }
                    };
                    callback(fallbackData);
                }
            });
        }

        // 3. FUNGSI UNTUK CHART 3: REVENUE PROVINCE DRILL-DOWN
        function getCitiesByProvinceData(provinceId, provinceName, callback) {
            // Tampilkan loading status
            const originalText = document.getElementById('revenueAlertText').textContent;
            document.getElementById('revenueAlertText').innerHTML =
                `<span class="text-info">
                    <i class="fas fa-spinner fa-spin me-1"></i>
                    Memuat data kota untuk ${provinceName}...
                </span>`;

            $.ajax({
                url: 'api/sales/get_cities_by_province.php',
                type: 'GET',
                data: {
                    province_id: provinceId,
                    province_name: provinceName
                },
                dataType: 'json',
                success: function(response) {
                    // Restore alert text
                    document.getElementById('revenueAlertText').innerHTML =
                        `Visualisasi ini menunjukkan distribusi pendapatan berdasarkan kota di provinsi ${provinceName}. 
                        Identifikasi kota dengan kontribusi tertinggi untuk strategi pemasaran yang lebih terfokus.
                        <span id="drillInfoText" style="display: inline;">
                            <br><strong>Sedang melihat:</strong> Kota di ${provinceName}. Klik "Kembali ke Provinsi" untuk kembali.
                        </span>`;
                    callback(response);
                },
                error: function(xhr, status, error) {
                    console.error('AJAX Error (Revenue Cities):', error);

                    // Restore alert text
                    document.getElementById('revenueAlertText').innerHTML =
                        `Visualisasi ini menunjukkan distribusi pendapatan berdasarkan kota di provinsi ${provinceName}. 
                        Identifikasi kota dengan kontribusi tertinggi untuk strategi pemasaran yang lebih terfokus.
                        <span id="drillInfoText" style="display: inline;">
                            <br><strong>Sedang melihat:</strong> Kota di ${provinceName}. Klik "Kembali ke Provinsi" untuk kembali.
                        </span>`;

                    // Fallback data
                    const fallbackData = {
                        success: true,
                        data: {
                            labels: ['City A', 'City B', 'City C', 'City D', 'City E'],
                            data: Array(5).fill(0).map(() => Math.floor(Math.random() * 50) + 20),
                            totals: Array(5).fill(0).map(() => Math.floor(Math.random() * 50000) + 10000),
                            percentages: Array(5).fill(0).map(() => Math.random() * 100),
                            cityDetails: Array(5).fill(0).map((_, i) => ({
                                name: `City ${String.fromCharCode(65 + i)}`,
                                orders: Math.floor(Math.random() * 50) + 20,
                                revenue: Math.floor(Math.random() * 50000) + 10000,
                                percentage: Math.random() * 100
                            })),
                            stats: {
                                totalCityRevenue: 250000,
                                totalCities: 5,
                                avgCityRevenue: 50000,
                                topCity: 'City A',
                                topCityRevenue: 75000,
                                topCityPercentage: 30.0,
                                provinceId: provinceId,
                                provinceName: provinceName
                            }
                        }
                    };
                    callback(fallbackData);
                }
            });
        }

        // 4. FUNGSI AJAX UNTUK CHART 4: REVENUE YEAR DRILL-DOWN (BULANAN)
        function getMonthlyRevenueData(year, callback) {
            // Tampilkan loading status
            const originalText = document.getElementById('revenueYearAlertText').innerHTML;
            document.getElementById('revenueYearAlertText').innerHTML =
                `<span class="text-info">
                <i class="fas fa-spinner fa-spin me-1"></i>
                Memuat data bulanan untuk tahun ${year}...
            </span>`;

            $.ajax({
                url: 'api/sales/get_monthly_revenue.php',
                type: 'GET',
                data: {
                    year: year
                },
                dataType: 'json',
                success: function(response) {
                    // Restore alert text
                    document.getElementById('revenueYearAlertText').innerHTML =
                        `Visualisasi ini menunjukkan perkembangan pendapatan penjualan per bulan pada tahun ${year}. 
                    Identifikasi pola musiman dan bulan-bulan kinerja terbaik untuk strategi penjualan yang lebih efektif.
                    <span id="revenueYearDrillInfo" style="display: inline;">
                        <br><strong>Sedang melihat:</strong> Pendapatan per bulan pada tahun ${year}. 
                        Klik "Kembali ke Tahunan" untuk kembali.
                    </span>`;
                    callback(response);
                },
                error: function(xhr, status, error) {
                    console.error('AJAX Error (Monthly Revenue):', error);

                    // Restore alert text
                    document.getElementById('revenueYearAlertText').innerHTML =
                        `Visualisasi ini menunjukkan perkembangan pendapatan penjualan per bulan pada tahun ${year}. 
                    Identifikasi pola musiman dan bulan-bulan kinerja terbaik untuk strategi penjualan yang lebih efektif.
                    <span id="revenueYearDrillInfo" style="display: inline;">
                        <br><strong>Sedang melihat:</strong> Pendapatan per bulan pada tahun ${year}. 
                        Klik "Kembali ke Tahunan" untuk kembali.
                    </span>`;

                    // Fallback data dengan 12 bulan
                    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
                    const fallbackData = {
                        success: true,
                        data: {
                            labels: monthNames,
                            data: monthNames.map(() => Math.floor(Math.random() * 30) + 10), // Jumlah pesanan
                            totals: monthNames.map(() => Math.floor(Math.random() * 50000) + 10000), // Pendapatan
                            avgValues: monthNames.map(() => Math.floor(Math.random() * 500) + 200), // Nilai rata-rata pesanan
                            percentages: monthNames.map(() => (Math.random() * 15) + 5), // Persentase kontribusi
                            monthDetails: monthNames.map((month, index) => ({
                                month: month,
                                monthNumber: index + 1,
                                orders: Math.floor(Math.random() * 30) + 10,
                                revenue: Math.floor(Math.random() * 50000) + 10000,
                                avg_order_value: Math.floor(Math.random() * 500) + 200,
                                percentage: (Math.random() * 15) + 5
                            })),
                            stats: {
                                totalMonthlyRevenue: 350000,
                                averageMonthlyRevenue: 29166.67,
                                peakMonth: 'Des',
                                peakMonthRevenue: 58000,
                                peakMonthPercentage: 16.6,
                                lowestMonth: 'Jan',
                                lowestMonthRevenue: 12000,
                                totalMonths: 12,
                                year: year
                            }
                        }
                    };
                    callback(fallbackData);
                }
            });
        }

        // =============================================
        // FUNGSI RESET UNTUK SEMUA CHART
        // =============================================

        // 1. Reset Chart 1: Yearly Sales
        function resetYearlySalesChart() {
            window.drillState.yearlySales.currentMode = 'yearly';
            window.drillState.yearlySales.selectedYear = null;

            // Update UI
            document.getElementById('yearlySalesChartTitle').innerHTML =
                `<i class="fas fa-chart-line me-2"></i>Tren Penjualan Product Tahunan`;
            document.getElementById('yearlySalesChartSubtitle').textContent =
                'Analisis Perkembangan Penjualan dari Tahun ke Tahun';
            document.getElementById('yearlySalesChartBackBtn').style.display = 'none';

            // Reload chart
            if (window.initYearlySalesChart) {
                window.initYearlySalesChart();
            }
        }

        // 2. Reset Chart 2: Shipping Provinces
        function resetShippingChart() {
            console.log('resetShippingChart called'); // Debug log

            window.drillState.shippingProvince.currentMode = 'province';
            window.drillState.shippingProvince.selectedProvinceId = null;
            window.drillState.shippingProvince.selectedProvinceName = null;

            // Update UI
            document.getElementById('shippingChartTitle').innerHTML =
                `<i class="fas fa-chart-pie me-2"></i>Analisis Distribusi Provinsi Tujuan Pengiriman Tertinggi`;
            document.getElementById('shippingChartSubtitle').textContent =
                'Visualisasi Doughnut Chart untuk Analisis Geografis Pengiriman';

            // PERBAIKAN: Update alert text dengan benar
            const shippingAlertText = document.getElementById('shippingAlertText');
            if (shippingAlertText) {
                shippingAlertText.innerHTML =
                    'Visualisasi Doughnut Chart Ini Menunjukkan Distribusi Pesanan Berdasarkan Provinsi Tujuan Pengiriman. Setiap Bagian Mewakili Satu Provinsi Dengan Ukuran Yang Menunjukkan Volume Pengiriman.';
            }

            // PERBAIKAN: Sembunyikan drill info
            const shippingDrillInfo = document.getElementById('shippingDrillInfo');
            if (shippingDrillInfo) {
                shippingDrillInfo.style.display = 'none';
            }

            // PERBAIKAN: Sembunyikan tombol kembali
            const shippingChartBackBtn = document.getElementById('shippingChartBackBtn');
            if (shippingChartBackBtn) {
                shippingChartBackBtn.style.display = 'none';
            }

            // PERBAIKAN: Tampilkan instruksi klik
            const shippingChartInstructions = document.getElementById('shippingChartInstructions');
            if (shippingChartInstructions) {
                shippingChartInstructions.style.display = 'block';
            }

            // Reload chart
            if (window.initShippingProvincesChart) {
                console.log('Calling initShippingProvincesChart'); // Debug log
                window.initShippingProvincesChart();
            } else {
                console.error('initShippingProvincesChart function not found!');
            }
        }

        // 3. Reset Chart 3: Revenue Province
        function resetRevenueChart() {
            window.drillState.revenueProvince.currentMode = 'province';
            window.drillState.revenueProvince.selectedProvinceId = null;
            window.drillState.revenueProvince.selectedProvinceName = null;

            // Update UI
            document.getElementById('revenueChartTitle').innerHTML =
                `<i class="fas fa-city me-2"></i>Total Pendapatan Penjualan Tertinggi Dari Setiap Provinsi`;
            document.getElementById('revenueChartSubtitle').textContent =
                'Analisis Distribusi Pendapatan Penjualan Berdasarkan Lokasi Provinsi';
            document.getElementById('revenueAlertTitle').textContent =
                'Analisis Pendapatan Geografis';
            document.getElementById('revenueAlertText').textContent =
                'Visualisasi Ini Menunjukkan Distribusi Pendapatan Berdasarkan Provinsi Tujuan Penjualan. Identifikasi Pasar Dengan Kontribusi Tertinggi Untuk Strategi Pemasaran Yang Lebih Efektif.';
            document.getElementById('revenueChartBackBtn').style.display = 'none';

            // Reload chart
            if (window.initRevenueProvinceChart) {
                window.initRevenueProvinceChart();
            }
        }

        // 4. Reset Chart 4: Revenue Year dengan update tabel
        function resetRevenueYearChart() {
            window.drillState.revenueYear.currentMode = 'yearly';
            window.drillState.revenueYear.selectedYear = null;

            // Update UI
            document.getElementById('revenueYearChartTitle').innerHTML =
                `<i class="fas fa-chart-line me-2"></i>Tren Pendapatan Penjualan Per Tahun`;
            document.getElementById('revenueYearChartSubtitle').textContent =
                'Analisis Perkembangan Pendapatan dari Masa ke Masa';
            document.getElementById('revenueYearAlertTitle').textContent =
                'Analisis Tren Tahunan';
            document.getElementById('revenueYearAlertText').textContent =
                'Visualisasi ini menunjukkan perkembangan pendapatan penjualan dari tahun ke tahun. Identifikasi pola pertumbuhan, kinerja terbaik, dan peluang pengembangan strategi penjualan jangka panjang.';

            // Sembunyikan drill info
            const drillInfo = document.getElementById('revenueYearDrillInfo');
            if (drillInfo) {
                drillInfo.style.display = 'none';
            }

            // Sembunyikan tombol kembali
            document.getElementById('revenueYearChartBackBtn').style.display = 'none';

            // Tampilkan instruksi
            const instructions = document.getElementById('revenueYearChartInstructions');
            if (instructions) {
                instructions.style.display = 'block';
            }

            // Update filter dropdown
            document.getElementById('tableDataFilter').value = 'yearly';

            // Reload chart dan tabel
            if (window.initRevenueYearChart) {
                window.initRevenueYearChart();
            }

            // Load tabel data tahunan
            setTimeout(() => {
                if (window.loadYearlyTableData) {
                    window.loadYearlyTableData();
                }
            }, 300);
        }

        // =============================================
        // FUNGSI DRILL-DOWN UNTUK SEMUA CHART
        // =============================================

        // 1. Drill Chart 2: Shipping Province List
        function drillToShippingProvince(provinceId, provinceName) {
            console.log('drillToShippingProvince called with:', provinceId, provinceName); // Debug log

            // Update drill state
            window.drillState.shippingProvince.currentMode = 'city';
            window.drillState.shippingProvince.selectedProvinceId = provinceId;
            window.drillState.shippingProvince.selectedProvinceName = provinceName;

            // Update UI
            document.getElementById('shippingChartTitle').innerHTML =
                `<i class="fas fa-chart-pie me-2"></i>Analisis Distribusi Kota Tujuan Pengiriman di ${provinceName}`;
            document.getElementById('shippingChartSubtitle').textContent =
                `Visualisasi Doughnut Chart untuk Analisis Kota Pengiriman di Provinsi ${provinceName}`;

            // PERBAIKAN: Update alert text dengan benar
            const shippingAlertText = document.getElementById('shippingAlertText');
            if (shippingAlertText) {
                shippingAlertText.innerHTML =
                    `Visualisasi ini menunjukkan distribusi kota tujuan pengiriman di provinsi ${provinceName}. 
            Analisis kota dengan volume pengiriman tertinggi untuk optimasi logistik.
            <span id="shippingDrillInfo" style="display: inline;">
                <br><strong>Sedang melihat:</strong> Kota di ${provinceName}. Klik "Kembali ke Provinsi" untuk kembali.
            </span>`;
            }

            // PERBAIKAN: Tampilkan drill info
            const shippingDrillInfo = document.getElementById('shippingDrillInfo');
            if (shippingDrillInfo) {
                shippingDrillInfo.style.display = 'inline';
            }

            // PERBAIKAN: Tampilkan current province
            const currentShippingProvince = document.getElementById('currentShippingProvince');
            if (currentShippingProvince) {
                currentShippingProvince.textContent = provinceName;
            }

            // PERBAIKAN: Tampilkan tombol kembali
            const shippingChartBackBtn = document.getElementById('shippingChartBackBtn');
            if (shippingChartBackBtn) {
                shippingChartBackBtn.style.display = 'block';
            }

            // PERBAIKAN: Sembunyikan instruksi klik
            const shippingChartInstructions = document.getElementById('shippingChartInstructions');
            if (shippingChartInstructions) {
                shippingChartInstructions.style.display = 'none';
            }

            // Reload chart
            if (window.initShippingProvincesChart) {
                console.log('Calling initShippingProvincesChart from drill'); // Debug log
                window.initShippingProvincesChart();
            } else {
                console.error('initShippingProvincesChart function not found!');
            }
        }

        // 2. Drill Chart 3: Revenue Province List
        function drillToProvince(provinceId, provinceName) {
            // Update drill state
            window.drillState.revenueProvince.currentMode = 'city';
            window.drillState.revenueProvince.selectedProvinceId = provinceId;
            window.drillState.revenueProvince.selectedProvinceName = provinceName;

            // Update UI
            document.getElementById('revenueChartTitle').innerHTML =
                `<i class="fas fa-city me-2"></i>Total Pendapatan Penjualan Kota di ${provinceName}`;
            document.getElementById('revenueChartSubtitle').textContent =
                `Analisis Distribusi Pendapatan Penjualan Berdasarkan Kota di Provinsi ${provinceName}`;
            document.getElementById('revenueAlertTitle').textContent =
                `Analisis Pendapatan Kota di ${provinceName}`;
            document.getElementById('revenueAlertText').textContent =
                `Visualisasi ini menunjukkan distribusi pendapatan berdasarkan kota di provinsi ${provinceName}. 
                Identifikasi kota dengan kontribusi tertinggi untuk strategi pemasaran yang lebih terfokus.`;
            document.getElementById('revenueChartBackBtn').style.display = 'block';

            // Reload chart
            if (window.initRevenueProvinceChart) {
                window.initRevenueProvinceChart();
            }
        }

        // 3. Drill Chart 4: Revenue Year List
        function drillToRevenueYear(year) {
            // Update drill state
            window.drillState.revenueYear.currentMode = 'monthly';
            window.drillState.revenueYear.selectedYear = year;

            // Update UI
            document.getElementById('revenueYearChartTitle').innerHTML =
                `<i class="fas fa-chart-line me-2"></i>Tren Pendapatan Penjualan Bulanan (${year})`;
            document.getElementById('revenueYearChartSubtitle').textContent =
                `Analisis Perkembangan Pendapatan Bulanan pada Tahun ${year}`;
            document.getElementById('revenueYearAlertTitle').textContent =
                `Analisis Tren Bulanan ${year}`;

            // Update drill info
            const drillInfo = document.getElementById('revenueYearDrillInfo');
            if (drillInfo) {
                drillInfo.style.display = 'inline';
            }

            // Update tahun saat ini
            const currentYearSpan = document.getElementById('currentRevenueYear');
            if (currentYearSpan) {
                currentYearSpan.textContent = year;
            }

            // Tampilkan tombol kembali
            document.getElementById('revenueYearChartBackBtn').style.display = 'block';

            // Sembunyikan instruksi
            const instructions = document.getElementById('revenueYearChartInstructions');
            if (instructions) {
                instructions.style.display = 'none';
            }

            // Reload chart
            if (window.initRevenueYearChart) {
                window.initRevenueYearChart();
            }
        }

        // =============================================
        // FUNGSI UTILITY UNTUK DATA PROCESSING
        // =============================================

        // Fungsi untuk format angka dengan separator
        function formatNumber(num) {
            return num.toLocaleString('id-ID');
        }

        // Fungsi untuk format mata uang
        function formatCurrency(amount) {
            return '$' + amount.toLocaleString('id-ID', {
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
            });
        }

        // Fungsi untuk format persentase
        function formatPercentage(value) {
            return value.toFixed(1) + '%';
        }

        // Fungsi untuk membuat warna acak (untuk chart)
        function generateChartColors(count, alpha = 0.9) {
            const baseColors = [
                '104, 97, 207', // Ungu utama
                '86, 207, 225', // Cyan
                '86, 207, 150', // Hijau muda
                '255, 152, 0', // Oranye
                '207, 86, 150', // Merah muda
                '150, 86, 207', // Ungu muda
                '86, 207, 207', // Cyan tua
                '244, 67, 54', // Merah
                '76, 175, 80', // Hijau
                '33, 150, 243' // Biru
            ];

            const colors = [];
            for (let i = 0; i < count; i++) {
                const colorIndex = i % baseColors.length;
                colors.push(`rgba(${baseColors[colorIndex]}, ${alpha})`);
            }
            return colors;
        }
    </script>
</body>

</html>