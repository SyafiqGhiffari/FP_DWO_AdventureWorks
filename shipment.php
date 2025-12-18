<!DOCTYPE html>
<html lang="en">

<head>
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>Shipment - DWO Kelompok 11</title>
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
                        <li class="nav-item">
                            <a href="sales.php">
                                <i class="fa-solid fa-sack-dollar"></i>
                                <p>Sales Chart</p>
                            </a>
                        </li>
                        <li class="nav-item active">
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
                    <h3 class="fw-bold mb-3">Shipment</h3>
                    <div class="page-category">
                        Visualisasi Ini Menyajikan Data Pengiriman (Shipment) Untuk Memberikan Wawasan Mengenai Distribusi, Metode Pengiriman, Dan Tren Pengantaran Barang.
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
                        <!-- Header Total Shipment -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-info bubble-shadow-small">
                                                <img src="img/shipment/package.png" alt="Total Order" class="img-fluid" style="max-width: 50px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 5px;">Total Shipment</p>
                                                <h4 class="card-title" style="line-height: 1.2;">
                                                    <?php
                                                    $sql = "SELECT COUNT(SalesOrderID) as total_shipment 
                                                            FROM salesorder_header 
                                                            WHERE ShipDate IS NOT NULL";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    while ($row2 = mysqli_fetch_array($query)) {
                                                        echo number_format($row2['total_shipment'], 0, ".", ",");
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Total Metode Shipment -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-secondary bubble-shadow-small">
                                                <img src="img/shipment/in-transit.png" alt="Total Order" class="img-fluid" style="max-width: 50px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 7px;">Total Shipping <br>Methods</p>
                                                <h4 class="card-title" style="line-height: 1.2; font-size: 18px;">
                                                    <?php
                                                    $sql = "SELECT COUNT(DISTINCT ShipMethodID) as total_methods FROM shipper_dimension";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    while ($row2 = mysqli_fetch_array($query)) {
                                                        echo number_format($row2['total_methods'], 0, ".", ",");
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Metode Shipment Teratas -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-primary bubble-shadow-small" style="background-color: #FF9F43;">
                                                <img src="img/shipment/shipped.png" alt="Total Order" class="img-fluid" style="max-width: 50px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.1; margin-bottom: 4px;">Top Shipping <br> Methods</p>
                                                <h4 class="card-title">
                                                    <?php
                                                    $sql = "SELECT COUNT(DISTINCT(sf.ShipMethodID)) as ships, sm.Name as ship from shipping_fact sf JOIN shipper_dimension sm ON sf.ShipMethodID = sm.ShipMethodID";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    while ($row2 = mysqli_fetch_array($query)) {
                                                        // echo number_format($row2['ships'],0,".",",");
                                                        echo '<div style="font-size:12px; line-height:1.2; margin:2px 0;">'
                                                            . $row2['ship'] .
                                                            '</div>';
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Kota Tujuan Shipment Terbanyak -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-success bubble-shadow-small">
                                                <img src="img/shipment/building.png" alt="Total Order" class="img-fluid" style="max-width: 50px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.1; margin-bottom: 5px;">Cities Most <br> Shipments</p>
                                                <h4 class="card-title" style=" line-height: 0.8;">
                                                    <?php
                                                    $sql = "
                                                        SELECT 
                                                            ad.City,
                                                            COUNT(soh.SalesOrderID) AS total_pengiriman
                                                        FROM salesorder_header soh
                                                        JOIN address_dimension ad ON soh.ShipToAddressID = ad.AddressID
                                                        GROUP BY ad.City
                                                        ORDER BY total_pengiriman DESC
                                                        LIMIT 1;
                                                    ";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    $row = mysqli_fetch_assoc($query);
                                                    echo "<small>" . $row['City'] . "</small><br>" .
                                                        "<small><strong>" . number_format($row['total_pengiriman'], 0, ".", ",") . " Shipping</strong></small>";
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Rata-rata Biaya Shipment -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-secondary bubble-shadow-small" style="background-color: #FF6B8B;">
                                                <img src="img/shipment/money.png" alt="Total Order" class="img-fluid" style="max-width: 60px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 5px;"> Average Shipment <br> Cost</p>
                                                <h4 class="card-title" style=" line-height: 1.2;">
                                                    <?php
                                                    $sql = "SELECT ROUND(AVG(Freight), 2) as avg_freight FROM salesorder_header WHERE Freight > 0";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    while ($row2 = mysqli_fetch_array($query)) {
                                                        echo "$" . number_format($row2['avg_freight'], 2, ".", ",");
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

                    <!-- Chart 1 : Shipment Berdasarkan Metode Pengiriman Tertinggi per Tahun -->
                    <div class="row">
                        <div class="col-md-12">
                            <div class="card">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h4 class="card-title" id="shipmentMethodTitle">
                                                <i class="fa-solid fa-chart-column me-2"></i>
                                                Shipment Berdasarkan Metode Pengiriman per Tahun
                                            </h4>
                                            <small class="opacity-75" id="shipmentMethodSubtitle">
                                                Analisis Perkembangan Metode Pengiriman dari Tahun ke Tahun
                                            </small>
                                        </div>
                                        <div class="badge bg-info">
                                            <i class="fa-solid fa-chart-column me-1"></i> Stacked Bar Chart
                                        </div>
                                        <div id="shipmentMethodBackBtn" style="display: none;">
                                            <button class="btn btn-sm btn-secondary" onclick="resetShipmentMethodChart()">
                                                <i class="fas fa-arrow-left me-1"></i> Kembali ke View Tahunan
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
                                                <span class="small" id="shipmentMethodSubtitle">Visualisasi yang menunjukkan distribusi shipment berdasarkan metode pengiriman dari tahun ke tahun. Klik pada tahun untuk melihat detail bulanan.</span>
                                            </div>
                                        </div>
                                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                                    </div>
                                    <!-- Loading State -->
                                    <div id="shipmentLoading" style="display: none; text-align: center; padding: 40px;">
                                        <div class="spinner-border text-primary" role="status">
                                            <span class="visually-hidden">Loading...</span>
                                        </div>
                                        <p class="mt-2 text-muted">Memuat data bulanan...</p>
                                    </div>
                                    <!-- Chart Container -->
                                    <div class="chart-container" style="position: relative; height: 400px;">
                                        <div class="position-absolute top-0 start-0 p-3" id="chartInstructions" style="z-index: 10;">
                                            <span class="badge bg-success bg-opacity-75">
                                                <i class="fas fa-hand-pointer me-1"></i> Klik Tahun Untuk Detail Bulan
                                            </span>
                                        </div>
                                        <canvas id="shipmentMethodChart"></canvas>
                                    </div>
                                    <!-- Legend and Statistics Container -->
                                    <div id="shipmentLegendStats" style="margin-top: 20px;"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Chart 2 : Shipment Berdasarkan Provinsi Tujuan -->
                    <div class="row mt-4">
                        <div class="col-md-12">
                            <div class="card">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h4 class="card-title" id="shipmentProvinceTitle">
                                                <i class="fa-solid fa-map-marked-alt me-2"></i>
                                                Shipment Berdasarkan Provinsi Tujuan (Top 10)
                                            </h4>
                                            <small class="opacity-75" id="shipmentProvinceSubtitle">
                                                Distribusi Jumlah Shipment Berdasarkan Provinsi Tujuan
                                            </small>
                                        </div>
                                        <div id="shipmentProvinceBackBtn" style="display: none;">
                                            <button class="btn btn-sm btn-secondary" onclick="resetShipmentProvinceChart()">
                                                <i class="fas fa-arrow-left me-1"></i> Kembali ke Provinsi
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div class="card-body">
                                    <div class="alert alert-info alert-dismissible fade show mb-4" role="alert" id="provinceAlert">
                                        <div class="d-flex align-items-center">
                                            <i class="fas fa-info-circle me-2 fa-lg"></i>
                                            <div>
                                                <strong class="d-block mb-1">Instruksi Drill-down</strong>
                                                <span class="small" id="provinceAlertText">
                                                    Klik pada bar provinsi untuk melihat detail shipment per kota di provinsi tersebut.
                                                </span>
                                            </div>
                                        </div>
                                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                                    </div>
                                    <!-- Loading State -->
                                    <div id="provinceLoading" style="display: none; text-align: center; padding: 40px;">
                                        <div class="spinner-border text-primary" role="status">
                                            <span class="visually-hidden">Loading...</span>
                                        </div>
                                        <p class="mt-2 text-muted">Memuat data kota...</p>
                                    </div>
                                    <!-- Chart Container -->
                                    <div class="chart-container" style="position: relative; height: 400px;">
                                        <div class="position-absolute top-0 start-0 p-3" id="chartInstructions" style="z-index: 10;">
                                            <span class="badge bg-success bg-opacity-75">
                                                <i class="fas fa-hand-pointer me-1"></i> Klik Tahun Untuk Detail Bulan
                                            </span>
                                        </div>
                                        <canvas id="shipmentProvinceChart"></canvas>
                                    </div>
                                    <!-- Statistics Container -->
                                    <div id="provinceStats" class="row mt-4" style="display: none;"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Chart 3 : Total Biaya Pengiriman Setiap Tahun -->
                    <div class="row mt-4">
                        <div class="col-md-12">
                            <div class="card">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h4 class="card-title" id="shipmentCostTitle">
                                                <i class="fa-solid fa-chart-line me-2"></i>
                                                Total Biaya Pengiriman (Freight) per Tahun
                                            </h4>
                                            <small class="opacity-75" id="shipmentCostSubtitle">
                                                Analisis tren biaya logistik dari waktu ke waktu
                                            </small>
                                        </div>
                                        <div id="shipmentCostBackBtn" style="display: none;">
                                            <button class="btn btn-sm btn-secondary" onclick="resetShipmentCostChart()">
                                                <i class="fas fa-arrow-left me-1"></i> Kembali ke View Tahunan
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div class="card-body">
                                    <div class="alert alert-info alert-dismissible fade show mb-4" role="alert" id="costChartAlert">
                                        <div class="d-flex align-items-center">
                                            <i class="fas fa-info-circle me-2 fa-lg"></i>
                                            <div>
                                                <strong class="d-block mb-1">Analisis Tren Biaya</strong>
                                                <span class="small" id="costAlertText">
                                                    Visualisasi ini menunjukkan perkembangan total biaya pengiriman (freight) dari tahun ke tahun.
                                                    Klik pada titik tahun untuk melihat detail biaya per bulan.
                                                </span>
                                            </div>
                                        </div>
                                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                                    </div>

                                    <!-- Loading State -->
                                    <div id="costChartLoading" style="display: none; text-align: center; padding: 40px;">
                                        <div class="spinner-border text-primary" role="status">
                                            <span class="visually-hidden">Loading...</span>
                                        </div>
                                        <p class="mt-2 text-muted">Memuat data bulanan...</p>
                                    </div>

                                    <!-- Chart Container -->
                                    <div class="chart-container" style="position: relative; height: 400px;">
                                        <div class="position-absolute top-0 start-0 p-3" id="costChartInstructions" style="z-index: 10;">
                                            <span class="badge bg-success bg-opacity-75">
                                                <i class="fas fa-hand-pointer me-1"></i> Klik Tahun Untuk Detail Bulan
                                            </span>
                                        </div>
                                        <canvas id="shipmentCostChart"></canvas>
                                    </div>

                                    <!-- Statistics Container -->
                                    <div id="costChartStats" class="row mt-4" style="display: none;"></div>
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

    <!-- Chart Shipment JS -->
    <script src="shipmentChart/shipmentMethod.js"></script>
    <script src="shipmentChart/shipmentProvince.js"></script>
    <script src="shipmentChart/shipmentCost.js"></script>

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
        // Update VARIABEL GLOBAL UNTUK DRILL-DOWN SHIPMENT
        window.shipmentDrillState = {
            shipmentMethod: {
                currentMode: 'yearly',
                selectedYear: null,
                selectedMethod: null,
                chartInstance: null
            },
            shipmentProvince: {
                currentMode: 'province', // 'province' atau 'city'
                selectedProvinceId: null,
                selectedProvinceName: null,
                chartInstance: null
            },
            shipmentCost: {
                currentMode: 'yearly', // 'yearly' atau 'monthly'
                selectedYear: null,
                selectedMonth: null,
                chartInstance: null
            }
        };

        // QUERY DATA UNTUK CHART TOTAL BIAYA PENGIRIMAN PER TAHUN DENGAN DETAIL
        <?php
        // Query untuk mendapatkan total biaya pengiriman per tahun dengan detail
        $sql_shipment_cost_detail = "SELECT 
            YEAR(OrderDate) as order_year,
            ROUND(SUM(Freight), 2) as total_freight,
            COUNT(SalesOrderID) as total_shipments,
            ROUND(AVG(Freight), 2) as avg_freight_per_order,
            ROUND(MIN(Freight), 2) as min_freight,
            ROUND(MAX(Freight), 2) as max_freight
        FROM salesorder_header
        WHERE OrderDate IS NOT NULL AND Freight > 0
        GROUP BY YEAR(OrderDate)
        ORDER BY order_year ASC";

        $query_shipment_cost_detail = mysqli_query($mysqli, $sql_shipment_cost_detail);

        $cost_detail_data = [];

        if ($query_shipment_cost_detail && mysqli_num_rows($query_shipment_cost_detail) > 0) {
            while ($row = mysqli_fetch_assoc($query_shipment_cost_detail)) {
                $cost_detail_data[] = [
                    'year' => (string)$row['order_year'],
                    'total_freight' => (float)$row['total_freight'],
                    'total_shipments' => (int)$row['total_shipments'],
                    'avg_freight' => (float)$row['avg_freight_per_order'],
                    'min_freight' => (float)$row['min_freight'],
                    'max_freight' => (float)$row['max_freight']
                ];
            }
        }

        // Query untuk mendapatkan data tahun yang tersedia untuk drill-down
        $sql_available_years = "SELECT DISTINCT YEAR(OrderDate) as year 
                                FROM salesorder_header 
                                WHERE OrderDate IS NOT NULL 
                                ORDER BY year ASC";
        $query_years = mysqli_query($mysqli, $sql_available_years);

        $available_years = [];
        while ($row = mysqli_fetch_assoc($query_years)) {
            $available_years[] = (string)$row['year'];
        }

        // QUERY DATA UNTUK CHART SHIPMENT BERDASARKAN PROVINSI TUJUAN (DENGAN ID PROVINSI)
        $sql_shipment_province = "SELECT 
            s.StateProvinceID,
            s.StateProvinceName as province_name,
            COUNT(soh.SalesOrderID) as total_shipments,
            ROUND(SUM(soh.Freight), 2) as total_freight,
            ROUND(AVG(soh.Freight), 2) as avg_freight
        FROM salesorder_header soh
        JOIN address_dimension ad ON soh.ShipToAddressID = ad.AddressID
        JOIN state_dimension s ON ad.StateProvinceID = s.StateProvinceID
        WHERE soh.ShipDate IS NOT NULL
        GROUP BY s.StateProvinceID, s.StateProvinceName
        ORDER BY total_shipments DESC
        LIMIT 10";

        $query_shipment_province = mysqli_query($mysqli, $sql_shipment_province);

        $province_data = [];

        if ($query_shipment_province) {
            while ($row = mysqli_fetch_assoc($query_shipment_province)) {
                $province_data[] = [
                    'id' => (int)$row['StateProvinceID'],
                    'name' => $row['province_name'],
                    'shipments' => (int)$row['total_shipments'],
                    'total_freight' => (float)$row['total_freight'],
                    'avg_freight' => (float)$row['avg_freight']
                ];
            }
        }

        // QUERY DATA UNTUK CHART SHIPMENT METHOD (TAHUNAN)
        $sql_shipment_method = "SELECT 
            YEAR(soh.OrderDate) as order_year,
            sd.Name as ship_method,
            COUNT(soh.SalesOrderID) as total_shipments
        FROM salesorder_header soh
        JOIN shipper_dimension sd ON soh.ShipMethodID = sd.ShipMethodID
        WHERE soh.OrderDate IS NOT NULL
        GROUP BY YEAR(soh.OrderDate), sd.Name
        ORDER BY order_year, total_shipments DESC";

        $query_shipment_method = mysqli_query($mysqli, $sql_shipment_method);

        // Struktur data untuk chart grouped bar
        $shipment_years = [];
        $shipment_methods = [];
        $shipment_data = [];

        if ($query_shipment_method && mysqli_num_rows($query_shipment_method) > 0) {
            while ($row = mysqli_fetch_assoc($query_shipment_method)) {
                $year = $row['order_year'];
                $method = $row['ship_method'];
                $count = (int)$row['total_shipments'];

                // Collect unique years
                if (!in_array($year, $shipment_years)) {
                    $shipment_years[] = $year;
                }

                // Collect unique methods
                if (!in_array($method, $shipment_methods)) {
                    $shipment_methods[] = $method;
                }

                // Store data in multi-dimensional array
                if (!isset($shipment_data[$year])) {
                    $shipment_data[$year] = [];
                }
                $shipment_data[$year][$method] = $count;
            }
        }

        // Jika tidak ada data, berikan nilai default
        if (empty($cost_detail_data)) {
            $cost_detail_data = [[
                'year' => 'No Data',
                'total_freight' => 0,
                'total_shipments' => 0,
                'avg_freight' => 0,
                'min_freight' => 0,
                'max_freight' => 0
            ]];
            $available_years = ['No Data'];
        }

        if (empty($province_data)) {
            $province_data = [[
                'id' => 0,
                'name' => 'No Data',
                'shipments' => 0,
                'total_freight' => 0,
                'avg_freight' => 0
            ]];
        }

        if (empty($shipment_years)) {
            $shipment_years = ['No Data'];
            $shipment_methods = ['No Method'];
            $shipment_data = ['No Data' => ['No Method' => 0]];
        }

        // Format data shipment method untuk Chart.js
        $formatted_data = [];
        foreach ($shipment_methods as $method) {
            $method_data = [];
            foreach ($shipment_years as $year) {
                $method_data[] = isset($shipment_data[$year][$method]) ? $shipment_data[$year][$method] : 0;
            }
            $formatted_data[] = [
                'method' => $method,
                'data' => $method_data
            ];
        }

        // Data untuk chart provinsi
        $province_labels = array_column($province_data, 'name');
        $province_shipments = array_column($province_data, 'shipments');
        ?>

        // Data shipment cost dengan detail
        window.shipmentCostData = {
            yearly: {
                years: <?php echo json_encode($available_years); ?>,
                data: <?php echo json_encode(array_column($cost_detail_data, 'total_freight')); ?>,
                shipmentCounts: <?php echo json_encode(array_column($cost_detail_data, 'total_shipments')); ?>,
                avgCosts: <?php echo json_encode(array_column($cost_detail_data, 'avg_freight')); ?>,
                minCosts: <?php echo json_encode(array_column($cost_detail_data, 'min_freight')); ?>,
                maxCosts: <?php echo json_encode(array_column($cost_detail_data, 'max_freight')); ?>,
                yearDetails: <?php echo json_encode($cost_detail_data); ?>
            },
            monthly: {
                labels: [],
                data: [],
                statistics: {
                    totalCost: 0,
                    avgCost: 0,
                    maxCost: 0,
                    minCost: 0
                }
            }
        };

        // Data shipment province
        window.shipmentProvinceData = {
            currentMode: 'province',
            province: {
                labels: <?php echo json_encode($province_labels); ?>,
                data: <?php echo json_encode($province_shipments); ?>,
                provinceDetails: <?php echo json_encode($province_data); ?>
            },
            city: {
                labels: [],
                data: [],
                provinceName: ''
            }
        };

        // Data shipment method
        window.shipmentMethodData = {
            yearly: {
                years: <?php echo json_encode($shipment_years); ?>,
                methods: <?php echo json_encode($shipment_methods); ?>,
                datasets: <?php echo json_encode($formatted_data); ?>,
                // Data detail untuk drill-down
                yearDetails: <?php
                                // Query untuk mendapatkan data tahunan yang lebih detail
                                $sql_yearly_detail = "SELECT 
                                YEAR(soh.OrderDate) as order_year,
                                sd.Name as ship_method,
                                COUNT(soh.SalesOrderID) as total_shipments,
                                ROUND(SUM(soh.Freight), 2) as total_freight,
                                ROUND(AVG(soh.Freight), 2) as avg_freight
                            FROM salesorder_header soh
                            JOIN shipper_dimension sd ON soh.ShipMethodID = sd.ShipMethodID
                            WHERE soh.OrderDate IS NOT NULL
                            GROUP BY YEAR(soh.OrderDate), sd.Name
                            ORDER BY order_year, total_shipments DESC";

                                $query_yearly_detail = mysqli_query($mysqli, $sql_yearly_detail);
                                $yearly_details = [];
                                while ($row = mysqli_fetch_assoc($query_yearly_detail)) {
                                    $year = $row['order_year'];
                                    if (!isset($yearly_details[$year])) {
                                        $yearly_details[$year] = [];
                                    }
                                    $yearly_details[$year][] = $row;
                                }
                                echo json_encode($yearly_details);
                                ?>
            }
        };

        console.log('Shipment Data Loaded:', {
            costData: window.shipmentCostData,
            provinceData: window.shipmentProvinceData,
            methodData: window.shipmentMethodData
        });

        // ==================== FUNGSI UMUM ====================

        // Fungsi untuk mengambil data kota berdasarkan provinsi
        function getCitiesByProvinceData(provinceId, provinceName, callback) {
            // Show loading
            document.getElementById('provinceLoading').style.display = 'block';

            $.ajax({
                url: 'api/shipment/get_cities_by_province.php',
                type: 'GET',
                data: {
                    province_id: provinceId,
                    province_name: provinceName
                },
                dataType: 'json',
                success: function(response) {
                    document.getElementById('provinceLoading').style.display = 'none';
                    callback(response);
                },
                error: function(xhr, status, error) {
                    document.getElementById('provinceLoading').style.display = 'none';
                    console.error('Error fetching city data:', error);

                    // Fallback data
                    const fallbackData = {
                        labels: ['No City Data Available'],
                        data: [0],
                        statistics: {
                            totalShipments: 0,
                            totalFreight: 0,
                            avgFreight: 0,
                            cityCount: 0
                        }
                    };
                    callback(fallbackData);
                }
            });
        }

        // Fungsi untuk mengambil data bulanan berdasarkan tahun (untuk shipment method)
        function getMonthlyShipmentData(year, callback) {
            $.ajax({
                url: 'api/shipment/get_monthly_shipment.php',
                type: 'GET',
                data: {
                    year: year
                },
                dataType: 'json',
                success: function(response) {
                    callback(response);
                },
                error: function(xhr, status, error) {
                    console.error('Error fetching monthly data:', error);
                    // Fallback data jika AJAX gagal
                    var fallbackData = {
                        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                        datasets: []
                    };

                    // Generate some fallback data
                    if (window.shipmentMethodData.yearly.methods && window.shipmentMethodData.yearly.methods.length > 0) {
                        window.shipmentMethodData.yearly.methods.forEach((method, index) => {
                            fallbackData.datasets.push({
                                label: method,
                                data: Array(12).fill(0).map(() => Math.floor(Math.random() * 30) + 5)
                            });
                        });
                    }
                    callback(fallbackData);
                }
            });
        }

        // Fungsi untuk mengambil data bulanan berdasarkan tahun (untuk shipment cost)
        function getMonthlyCostData(year, callback) {
            // Show loading
            const loadingElement = document.getElementById('costChartLoading');
            if (loadingElement) {
                loadingElement.style.display = 'block';
            }

            $.ajax({
                url: 'api/shipment/get_monthly_cost.php',
                type: 'GET',
                data: {
                    year: year
                },
                dataType: 'json',
                success: function(response) {
                    if (loadingElement) {
                        loadingElement.style.display = 'none';
                    }
                    callback(response);
                },
                error: function(xhr, status, error) {
                    if (loadingElement) {
                        loadingElement.style.display = 'none';
                    }
                    console.error('Error fetching monthly cost data:', error);

                    // Fallback data
                    const fallbackData = {
                        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                        data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
                        statistics: {
                            totalCost: 0,
                            avgCost: 0,
                            maxCost: 0,
                            minCost: 0,
                            totalShipments: 0
                        }
                    };
                    callback(fallbackData);
                }
            });
        }

        // ==================== FUNGSI RESET CHART ====================

        // Fungsi untuk reset chart provinsi ke view awal
        function resetShipmentProvinceChart() {
            // Reset state
            window.shipmentDrillState.shipmentProvince.currentMode = 'province';
            window.shipmentDrillState.shipmentProvince.selectedProvinceId = null;
            window.shipmentDrillState.shipmentProvince.selectedProvinceName = null;

            // Update global data
            window.shipmentProvinceData.currentMode = 'province';

            // Update UI
            document.getElementById('shipmentProvinceTitle').innerHTML =
                '<i class="fa-solid fa-map-marked-alt me-2"></i>Shipment Berdasarkan Provinsi Tujuan (Top 10)';
            document.getElementById('shipmentProvinceSubtitle').textContent =
                'Distribusi Jumlah Shipment Berdasarkan Provinsi Tujuan';
            document.getElementById('provinceAlertText').textContent =
                'Klik pada bar provinsi untuk melihat detail shipment per kota di provinsi tersebut.';
            document.getElementById('provinceAlert').className = 'alert alert-info alert-dismissible fade show mb-4';
            document.getElementById('shipmentProvinceBackBtn').style.display = 'none';

            // Hide statistics
            const statsElement = document.getElementById('provinceStats');
            if (statsElement) {
                statsElement.style.display = 'none';
            }

            // Destroy existing chart
            if (typeof shipmentProvinceChart !== 'undefined' && shipmentProvinceChart !== null) {
                shipmentProvinceChart.destroy();
                shipmentProvinceChart = null;
            }

            // Reinitialize chart
            setTimeout(() => {
                if (typeof initShipmentProvinceChart === 'function') {
                    initShipmentProvinceChart();
                }
            }, 100);
        }

        // Fungsi untuk reset chart shipment method ke view tahunan
        function resetShipmentMethodChart() {
            // Reset state
            window.shipmentDrillState.shipmentMethod.currentMode = 'yearly';
            window.shipmentDrillState.shipmentMethod.selectedYear = null;
            window.shipmentDrillState.shipmentMethod.selectedMethod = null;

            // Reset global variables yang digunakan oleh shipmentMethod.js
            if (typeof currentDrillState !== 'undefined') {
                currentDrillState = 'yearly';
            }
            if (typeof selectedYear !== 'undefined') {
                selectedYear = null;
            }

            // Update UI
            document.getElementById('shipmentMethodTitle').textContent = 'Shipment Berdasarkan Metode Pengiriman per Tahun';
            document.getElementById('shipmentMethodSubtitle').textContent = 'Visualisasi yang menunjukkan distribusi shipment berdasarkan metode pengiriman dari tahun ke tahun. Klik pada tahun untuk melihat detail bulanan.';
            document.getElementById('shipmentMethodBackBtn').style.display = 'none';

            // Hapus legend stats
            const legendStats = document.getElementById('shipmentLegendStats');
            if (legendStats) {
                legendStats.innerHTML = '';
            }

            // Destroy chart instance yang ada
            if (typeof shipmentMethodChart !== 'undefined' && shipmentMethodChart !== null) {
                shipmentMethodChart.destroy();
                shipmentMethodChart = null;
            }

            // Panggil ulang fungsi init chart
            setTimeout(() => {
                if (typeof initShipmentMethodChart === 'function') {
                    initShipmentMethodChart();
                }
            }, 100);
        }

        // Fungsi untuk reset chart shipment cost ke view tahunan
        function resetShipmentCostChart() {
            // Reset state
            window.shipmentDrillState.shipmentCost.currentMode = 'yearly';
            window.shipmentDrillState.shipmentCost.selectedYear = null;
            window.shipmentDrillState.shipmentCost.selectedMonth = null;

            // Update global data mode
            if (typeof window.shipmentCostData !== 'undefined') {
                window.shipmentCostData.currentMode = 'yearly';
            }

            // Update UI
            document.getElementById('shipmentCostTitle').innerHTML =
                '<i class="fa-solid fa-chart-line me-2"></i>Total Biaya Pengiriman (Freight) per Tahun';
            document.getElementById('shipmentCostSubtitle').textContent =
                'Analisis tren biaya logistik dari waktu ke waktu';
            document.getElementById('costAlertText').textContent =
                'Visualisasi ini menunjukkan perkembangan total biaya pengiriman (freight) dari tahun ke tahun. Klik pada titik tahun untuk melihat detail biaya per bulan.';
            document.getElementById('costChartAlert').className = 'alert alert-info alert-dismissible fade show mb-4';
            document.getElementById('shipmentCostBackBtn').style.display = 'none';

            // Hide statistics
            const costStatsElement = document.getElementById('costChartStats');
            if (costStatsElement) {
                costStatsElement.style.display = 'none';
            }

            // Destroy existing chart
            if (typeof shipmentCostChart !== 'undefined' && shipmentCostChart !== null) {
                shipmentCostChart.destroy();
                shipmentCostChart = null;
            }

            // Reinitialize chart
            setTimeout(() => {
                if (typeof initShipmentCostChart === 'function') {
                    initShipmentCostChart();
                }
            }, 100);
        }

        // ==================== FUNGSI DRILL-DOWN ====================

        // Fungsi untuk menampilkan data kota berdasarkan provinsi
        function showCitiesByProvince(provinceId, provinceName) {
            // Update drill state
            window.shipmentDrillState.shipmentProvince.currentMode = 'city';
            window.shipmentDrillState.shipmentProvince.selectedProvinceId = provinceId;
            window.shipmentDrillState.shipmentProvince.selectedProvinceName = provinceName;

            // Update global data
            window.shipmentProvinceData.currentMode = 'city';

            // Update UI
            document.getElementById('shipmentProvinceTitle').innerHTML =
                `<i class="fa-solid fa-city me-2"></i>Shipment per Kota - Provinsi ${provinceName}`;
            document.getElementById('shipmentProvinceSubtitle').textContent =
                `Distribusi jumlah shipment per kota di provinsi ${provinceName}`;
            document.getElementById('provinceAlertText').textContent =
                `Menampilkan data shipment per kota di provinsi ${provinceName}.`;
            document.getElementById('provinceAlert').className = 'alert alert-success alert-dismissible fade show mb-4';
            document.getElementById('shipmentProvinceBackBtn').style.display = 'block';

            // Load city data
            getCitiesByProvinceData(provinceId, provinceName, function(cityData) {
                // Update chart dengan data kota
                if (typeof createCityShipmentChart === 'function') {
                    createCityShipmentChart(cityData, provinceName);
                }
            });
        }

        // Fungsi untuk menampilkan data bulanan (untuk shipment method)
        function showMonthlyShipmentData(year) {
            // Show loading state
            const ctx = document.getElementById('shipmentMethodChart');
            if (ctx) {
                const ctx2d = ctx.getContext('2d');
                ctx2d.clearRect(0, 0, ctx.width, ctx.height);
                ctx2d.fillStyle = '#f8f9fa';
                ctx2d.fillRect(0, 0, ctx.width, ctx.height);
                ctx2d.fillStyle = '#6c757d';
                ctx2d.font = '16px Arial';
                ctx2d.textAlign = 'center';
                ctx2d.fillText('Loading monthly data...', ctx.width / 2, ctx.height / 2);
            }

            // Update drill state
            window.shipmentDrillState.shipmentMethod.currentMode = 'monthly';
            window.shipmentDrillState.shipmentMethod.selectedYear = year;

            // Update UI
            document.getElementById('shipmentMethodTitle').textContent = `Shipment Berdasarkan Metode Pengiriman - Tahun ${year}`;
            document.getElementById('shipmentMethodSubtitle').textContent = `Visualisasi yang menunjukkan distribusi shipment berdasarkan metode pengiriman per bulan pada tahun ${year}.`;
            document.getElementById('shipmentMethodBackBtn').style.display = 'block';

            // Load monthly data via AJAX
            getMonthlyShipmentData(year, function(monthlyData) {
                // Update chart dengan data bulanan
                if (typeof createMonthlyShipmentChart === 'function') {
                    createMonthlyShipmentChart(monthlyData, year);
                }
            });
        }

        // Fungsi untuk menampilkan data bulanan (untuk shipment cost)
        function showMonthlyCostData(year) {
            // Update drill state
            window.shipmentDrillState.shipmentCost.currentMode = 'monthly';
            window.shipmentDrillState.shipmentCost.selectedYear = year;

            // Update global data mode
            if (typeof window.shipmentCostData !== 'undefined') {
                window.shipmentCostData.currentMode = 'monthly';
            }

            // Update UI
            document.getElementById('shipmentCostTitle').innerHTML =
                `<i class="fa-solid fa-chart-line me-2"></i>Biaya Pengiriman per Bulan - Tahun ${year}`;
            document.getElementById('shipmentCostSubtitle').textContent =
                `Analisis detail biaya pengiriman per bulan pada tahun ${year}`;
            document.getElementById('costAlertText').textContent =
                `Menampilkan detail biaya pengiriman per bulan pada tahun ${year}. Klik pada bulan untuk melihat detail lebih lanjut.`;
            document.getElementById('costChartAlert').className = 'alert alert-success alert-dismissible fade show mb-4';
            document.getElementById('shipmentCostBackBtn').style.display = 'block';

            // Hide statistics
            const costStatsElement = document.getElementById('costChartStats');
            if (costStatsElement) {
                costStatsElement.style.display = 'none';
            }

            // Load monthly data
            getMonthlyCostData(year, function(monthlyData) {
                // Update chart dengan data bulanan
                if (typeof createMonthlyCostChart === 'function') {
                    createMonthlyCostChart(monthlyData, year);
                }
            });
        }
    </script>
</body>

</html>