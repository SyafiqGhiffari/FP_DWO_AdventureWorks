<!DOCTYPE html>
<html lang="en">

<head>
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>Customers - DWO Kelompok 11</title>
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

    <!-- CSS Chart Customer -->
    <link rel="stylesheet" href="css/customer-chart.css">

    <!-- CSS Just for demo purpose, don't include it in your project -->
    <link rel="stylesheet" href="vendor/assets/css/demo.css" />

    <!-- Font Awesome Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />

    <!-- jQuery for AJAX -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>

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
                        <li class="nav-item active">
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
                <div class="main-header-logo">
                    <!-- Logo Header -->
                    <div class="logo-header" data-background-color="dark">
                        <a href="../index.html" class="logo">
                            <img
                                src="../assets/img/kaiadmin/logo_light.svg"
                                alt="navbar brand"
                                class="navbar-brand"
                                height="20" />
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
                    <h3 class="fw-bold mb-3">Customers</h3>
                    <div class="page-category">
                        Visualisasi Ini Menampilkan Data Pelanggan (Customers) Untuk Membantu Memahami Pola dan Tren Utama.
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
                        <!-- Header Total Customers -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-info bubble-shadow-small">
                                                <img src="img/customer/users2.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 5px;">Total Customers</p>
                                                <h4 class="card-title" style="line-height: 1.2;">
                                                    <?php
                                                    // QUERY LAMA YANG SUDAH ADA
                                                    $sql = "SELECT COUNT(CustomerID) as jumlah_cus from customer_dimension";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    while ($row2 = mysqli_fetch_array($query)) {
                                                        echo number_format($row2['jumlah_cus'], 0, ".", ",");
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Customers Active -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-secondary bubble-shadow-small">
                                                <img src="img/customer/checked-user.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; line-height: 1.2; margin-bottom: 5px;">Customers Active</p>
                                                <h4 class="card-title" style="line-height: 1.2;">
                                                    <?php
                                                    // QUERY LAMA YANG SUDAH ADA
                                                    $sql = "SELECT COUNT(DISTINCT CustomerID) as total_customers 
                                                            FROM sales_fact";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    if ($row = mysqli_fetch_array($query)) {
                                                        echo number_format($row['total_customers'], 0, ".", ",");
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Top City Customer -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-primary bubble-shadow-small" style="background-color: #FF9F43;">
                                                <img src="img/customer/building.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 12px; line-height: 1.2; margin-bottom: 10px;">Top City Customers</p>
                                                <h4 class="card-title" style="line-height: 1;">
                                                    <?php
                                                    // QUERY LAMA YANG SUDAH ADA
                                                    $sql = "SELECT City, COUNT(*) as jumlah_cus 
                                                            FROM address_dimension 
                                                            GROUP BY City 
                                                            ORDER BY jumlah_cus DESC 
                                                            LIMIT 1";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    if ($row2 = mysqli_fetch_array($query)) {
                                                        echo $row2['City'] . "<br><small>(" . number_format($row2['jumlah_cus'], 0, ".", ",") . " customers)</small>";
                                                    } else {
                                                        echo "<small>Data tidak tersedia</small>";
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Peak Customers Year -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-success bubble-shadow-small">
                                                <img src="img/customer/year.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 11.5px; line-height: 1.2; margin-bottom: 10px;">Peak Customers Year</p>
                                                <h4 class="card-title" style=" line-height: 1;">
                                                    <?php
                                                    // QUERY LAMA YANG SUDAH ADA
                                                    $sql = "SELECT t.year, COUNT(DISTINCT sf.CustomerID) as customer_count 
                                                            FROM sales_fact sf 
                                                            JOIN timedimension t ON sf.dateid = t.dateid 
                                                            GROUP BY t.year 
                                                            ORDER BY customer_count DESC 
                                                            LIMIT 1";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    if ($row2 = mysqli_fetch_array($query)) {
                                                        echo $row2['year'] . "<br><small>(" . number_format($row2['customer_count'], 0, ".", ",") . " customers)</small>";
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- Header Average Transactions per Customer -->
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-secondary bubble-shadow-small" style="background-color: #FF6B8B;">
                                                <img src="img/customer/chart.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-2 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="font-size: 13px; line-height: 1.2; ">
                                                    Avg Transactions<br>/ Customers
                                                </p>
                                                <h4 class="card-title">
                                                    <?php
                                                    // QUERY LAMA YANG SUDAH ADA
                                                    $sql = "SELECT 
                                                            COUNT(DISTINCT sf.SalesOrderID) / COUNT(DISTINCT sf.CustomerID) AS rata_rata_pesanan_per_customer
                                                            FROM sales_fact sf";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    if ($query && $row2 = mysqli_fetch_array($query)) {
                                                        echo number_format($row2['rata_rata_pesanan_per_customer'], 2, ".", ",");
                                                    } else {
                                                        echo "0.00";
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

                    <!-- Chart 1 : Tren Pertumbuhan Customers Tahunan (Semua Tahun) -->
                    <div class="row">
                        <div class="col-md-12">
                            <div class="card">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div class="card-title" id="customerChartTitle">Tren Pertumbuhan Customers Tahunan (Semua Tahun)</div>
                                        <div id="customerChartBackBtn" style="display: none;">
                                            <button class="btn btn-sm btn-secondary" onclick="resetCustomerChart()">
                                                <i class="fas fa-arrow-left me-1"></i> Kembali ke Tahunan
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div class="card-body">
                                    <div class="card-sub" id="customerChartSubtitle">
                                        Visualisasi yang menunjukkan tren pertumbuhan jumlah customers dari tahun ke tahun.
                                    </div>
                                    <div class="chart-container" style="position: relative; height: 400px;">
                                        <canvas id="customerChart"></canvas>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Chart 2 : Distribusi Customer Berdasarkan Provinsi (Top 10) -->
                    <div class="row mt-4">
                        <div class="col-md-12">
                            <div class="card">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div class="card-title" id="provinceChartTitle">Distribusi Customer Berdasarkan 10 Provinsi (State) Teratas</div>
                                        <div id="provinceChartBackBtn" style="display: none;">
                                            <button class="btn btn-sm btn-secondary" onclick="resetProvinceChart()">
                                                <i class="fas fa-arrow-left me-1"></i> Kembali ke Provinsi
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div class="card-body">
                                    <div class="card-sub" id="provinceChartSubtitle">
                                        Visualisasi Yang Menunjukkan Distribusi Jumlah Customers di Setiap Provinsi (State). Data Ini Membantu Memahami Daerah Provinsi Mana Yang Memiliki Basis Customers Terbesar.
                                    </div>
                                    <div class="chart-container" style="position: relative; height: 400px;">
                                        <canvas id="provinceCustomerChart"></canvas>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Chart 3 : Jumlah Pesanan (Order Count) per Customer -->
                    <div class="row mt-4">
                        <div class="col-md-12">
                            <div class="card">
                                <div class="card-header">
                                    <div class="d-flex justify-content-between align-items-center">
                                        <div class="card-title" id="orderChartTitle">Jumlah Pesanan (Order Count) 10 Customers Teratas</div>
                                        <div id="orderChartBackBtn" style="display: none;">
                                            <button class="btn btn-sm btn-secondary" onclick="resetOrderChart()">
                                                <i class="fas fa-arrow-left me-1"></i> Kembali ke Customer
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div class="card-body">
                                    <div class="card-sub" id="orderChartSubtitle">
                                        Visualisasi Yang Menunjukkan Jumlah Pesanan (Order Count) 10 Customers Teratas. Data Ini Membantu Mengidentifikasi Frekuensi Pembelian dari Setiap Customer.
                                    </div>
                                    <div class="chart-container" style="position: relative; height: 400px;">
                                        <canvas id="orderCountCustomerChart"></canvas>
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

            <!-- Custom template | don't include it in your project! -->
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
                                    class="changeLogoHeaderColor"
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
                                    class="selected changeTopBarColor"
                                    data-color="white"></button>
                                <br />
                                <button
                                    type="button"
                                    class="changeTopBarColor"
                                    data-color="dark2"></button>
                                <button
                                    type="button"
                                    class="changeTopBarColor"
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
                                    class="changeSideBarColor"
                                    data-color="white"></button>
                                <button
                                    type="button"
                                    class="selected changeSideBarColor"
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
    </div>

    <!-- Custom Logout JS -->
    <script src="js/logout.js"></script>

    <!-- Chart Customer JS -->
    <script src="customerChart/totalAndGrowthCus.js"></script>
    <script src="customerChart/provinceCustomer.js"></script>
    <script src="customerChart/orderCountCustomer.js"></script>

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
        // ============================================
        // VARIABEL GLOBAL UNTUK DRILL-DOWN - BARU DITAMBAHKAN
        // ============================================
        window.drillState = {
            customerChart: {
                currentMode: 'yearly',
                selectedYear: null,
                chartInstance: null
            },
            provinceChart: {
                currentMode: 'province',
                selectedProvinceId: null,
                selectedProvinceName: null,
                chartInstance: null
            },
            orderChart: {
                currentMode: 'customer',
                selectedCustomerId: null,
                selectedCustomerName: null,
                chartInstance: null
            }
        };

        // ============================================
        // QUERY DATA UNTUK CHART TREN PERTUMBUHAN CUSTOMERS
        // ============================================
        window.customerChartData = {
            yearly: {
                labels: [
                    <?php
                    // QUERY BARU UNTUK DRILL-DOWN
                    $sql_years = "SELECT DISTINCT t.year
                            FROM sales_fact sf 
                            JOIN timedimension t ON sf.dateid = t.dateid 
                            ORDER BY t.year";
                    $query_years = mysqli_query($mysqli, $sql_years);
                    $years = [];
                    while ($row = mysqli_fetch_array($query_years)) {
                        $years[] = $row['year'];
                    }
                    if (!empty($years)) {
                        echo '"' . implode('","', $years) . '"';
                    } else {
                        echo '"2000","2001","2002","2003","2004"';
                    }
                    ?>
                ],
                data: [
                    <?php
                    // QUERY BARU UNTUK DRILL-DOWN
                    $sql_customers_per_year = "SELECT 
                        t.year,
                        COUNT(DISTINCT sf.CustomerID) as customer_count
                        FROM sales_fact sf 
                        JOIN timedimension t ON sf.dateid = t.dateid 
                        GROUP BY t.year 
                        ORDER BY t.year";
                    $query_customers = mysqli_query($mysqli, $sql_customers_per_year);
                    $customers_by_year = [];
                    while ($row = mysqli_fetch_array($query_customers)) {
                        $customers_by_year[$row['year']] = (int)$row['customer_count'];
                    }
                    $output_data = [];
                    foreach ($years as $year) {
                        $output_data[] = isset($customers_by_year[$year]) ? $customers_by_year[$year] : 0;
                    }
                    if (!empty($output_data)) {
                        echo implode(',', $output_data);
                    } else {
                        echo '120,180,250,320,380';
                    }
                    ?>
                ]
            }
        };

        // ============================================
        // QUERY DATA UNTUK CHART PROVINSI DAN KOTA
        // ============================================
        window.provinceChartData = {
            province: {
                labels: [
                    <?php
                    // QUERY BARU UNTUK DRILL-DOWN
                    // Cek apakah tabel state_dimension ada
                    $check_state_table = mysqli_query($mysqli, "SHOW TABLES LIKE 'state_dimension'");
                    if (mysqli_num_rows($check_state_table) > 0) {
                        // Jika tabel state_dimension ada
                        $sql_top_provinces = "SELECT 
                                            s.StateProvinceID,
                                            s.StateProvinceName,
                                            COUNT(a.AddressID) as jumlah_cus 
                                            FROM address_dimension a
                                            JOIN state_dimension s ON a.StateProvinceID = s.StateProvinceID
                                            GROUP BY s.StateProvinceID, s.StateProvinceName
                                            ORDER BY jumlah_cus DESC 
                                            LIMIT 10";
                    } else {
                        // Jika tabel state_dimension tidak ada, gunakan StateProvinceID saja
                        $sql_top_provinces = "SELECT 
                                            StateProvinceID,
                                            CONCAT('Province ', StateProvinceID) as StateProvinceName,
                                            COUNT(*) as jumlah_cus 
                                            FROM address_dimension
                                            GROUP BY StateProvinceID 
                                            ORDER BY jumlah_cus DESC 
                                            LIMIT 10";
                    }

                    $query_top_provinces = mysqli_query($mysqli, $sql_top_provinces);

                    $province_data = [];
                    while ($row = mysqli_fetch_array($query_top_provinces)) {
                        $province_data[] = [
                            'id' => $row['StateProvinceID'],
                            'name' => $row['StateProvinceName'],
                            'count' => $row['jumlah_cus']
                        ];
                    }

                    // Output nama provinsi untuk labels
                    $province_names = array_map(function ($item) {
                        return addslashes($item['name']);
                    }, $province_data);

                    if (!empty($province_names)) {
                        echo '"' . implode('","', $province_names) . '"';
                    } else {
                        echo '""';
                    }
                    ?>
                ],
                data: [
                    <?php
                    // Output data count
                    $province_counts = array_map(function ($item) {
                        return $item['count'];
                    }, $province_data);

                    if (!empty($province_counts)) {
                        echo implode(',', $province_counts);
                    } else {
                        echo '0';
                    }
                    ?>
                ],
                provinceDetails: <?php echo json_encode($province_data); ?>
            }
        };

        // ============================================
        // QUERY DATA UNTUK CHART CUSTOMER DAN PRODUCT
        // ============================================
        window.orderChartData = {
            customer: {
                labels: [
                    <?php
                    // QUERY BARU UNTUK DRILL-DOWN
                    // Cek apakah customer_dimension memiliki FirstName dan LastName
                    $check_customer_columns = mysqli_query($mysqli, "SHOW COLUMNS FROM customer_dimension LIKE 'FirstName'");

                    if (mysqli_num_rows($check_customer_columns) > 0) {
                        // Jika ada kolom FirstName
                        $sql_order_count_customers = "SELECT 
                            cd.CustomerID,
                            CONCAT(cd.FirstName, ' ', cd.LastName) as customer_name,
                            COUNT(DISTINCT sf.SalesOrderID) as order_count
                            FROM customer_dimension cd
                            JOIN sales_fact sf ON cd.CustomerID = sf.CustomerID
                            GROUP BY cd.CustomerID, cd.FirstName, cd.LastName
                            ORDER BY order_count DESC
                            LIMIT 10";
                    } else {
                        // Jika tidak ada kolom FirstName
                        $sql_order_count_customers = "SELECT 
                            cd.CustomerID,
                            CONCAT('Customer ', cd.CustomerID) as customer_name,
                            COUNT(DISTINCT sf.SalesOrderID) as order_count
                            FROM customer_dimension cd
                            JOIN sales_fact sf ON cd.CustomerID = sf.CustomerID
                            GROUP BY cd.CustomerID
                            ORDER BY order_count DESC
                            LIMIT 10";
                    }

                    $query_order_count_customers = mysqli_query($mysqli, $sql_order_count_customers);

                    $customer_data = [];
                    while ($row = mysqli_fetch_array($query_order_count_customers)) {
                        $customer_data[] = [
                            'id' => $row['CustomerID'],
                            'name' => $row['customer_name'],
                            'order_count' => $row['order_count']
                        ];
                    }

                    // Output nama customer untuk labels
                    $customer_names = array_map(function ($item) {
                        return addslashes($item['name']);
                    }, $customer_data);

                    if (!empty($customer_names)) {
                        echo '"' . implode('","', $customer_names) . '"';
                    } else {
                        echo '"No Data"';
                    }
                    ?>
                ],
                data: [
                    <?php
                    // Output data order count
                    $order_counts = array_map(function ($item) {
                        return $item['order_count'];
                    }, $customer_data);

                    if (!empty($order_counts)) {
                        echo implode(',', $order_counts);
                    } else {
                        echo '0';
                    }
                    ?>
                ],
                customerDetails: <?php echo json_encode($customer_data); ?>
            }
        };

        // ============================================
        // FUNGSI AJAX UNTUK DRILL-DOWN - BARU DITAMBAHKAN
        // ============================================

        // Fungsi untuk mengambil data bulanan berdasarkan tahun
        function getMonthlyCustomerData(year, callback) {
            $.ajax({
                url: 'api/customer/get_monthly.php',
                type: 'GET',
                data: {
                    year: year
                },
                dataType: 'json',
                success: function(response) {
                    callback(response);
                },
                error: function(xhr, status, error) {
                    console.error("Error getting monthly data:", error);
                    // Fallback data jika AJAX gagal
                    var fallbackData = {
                        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                        data: Array(12).fill(0).map(() => Math.floor(Math.random() * 50) + 20)
                    };
                    callback(fallbackData);
                }
            });
        }

        // Fungsi untuk mengambil data kota berdasarkan provinsi
        function getCityByProvinceData(provinceId, callback) {
            $.ajax({
                url: 'api/customer/get_city_by_province.php',
                type: 'GET',
                data: {
                    province_id: provinceId
                },
                dataType: 'json',
                success: function(response) {
                    callback(response);
                },
                error: function(xhr, status, error) {
                    console.error("Error getting city data:", error);
                    callback({
                        labels: [],
                        data: []
                    });
                }
            });
        }

        // Fungsi untuk mengambil data produk berdasarkan customer
        function getProductsByCustomerData(customerId, callback) {
            $.ajax({
                url: 'api/customer/get_products_by_customer.php',
                type: 'GET',
                data: {
                    customer_id: customerId
                },
                dataType: 'json',
                success: function(response) {
                    callback(response);
                },
                error: function(xhr, status, error) {
                    console.error("Error getting product data:", error);
                    callback({
                        labels: [],
                        data: []
                    });
                }
            });
        }

        // ============================================
        // FUNGSI RESET UNTUK KEMBALI KE VIEW AWAL
        // ============================================

        // Fungsi untuk reset chart 1 ke view tahunan
        function resetCustomerChart() {
            window.drillState.customerChart.currentMode = 'yearly';
            window.drillState.customerChart.selectedYear = null;

            // Update UI
            document.getElementById('customerChartTitle').textContent = 'Tren Pertumbuhan Customers Tahunan (Semua Tahun)';
            document.getElementById('customerChartSubtitle').textContent = 'Visualisasi yang menunjukkan tren pertumbuhan jumlah customers dari tahun ke tahun.';
            document.getElementById('customerChartBackBtn').style.display = 'none';

            // Panggil fungsi dari totalAndGrowthCus.js untuk reload chart
            if (typeof initCustomerGrowthChart === 'function') {
                initCustomerGrowthChart();
            }
        }

        // Fungsi untuk reset chart 2 ke view provinsi
        function resetProvinceChart() {
            window.drillState.provinceChart.currentMode = 'province';
            window.drillState.provinceChart.selectedProvinceId = null;
            window.drillState.provinceChart.selectedProvinceName = null;

            // Update UI
            document.getElementById('provinceChartTitle').textContent = 'Distribusi Customer Berdasarkan 10 Provinsi (State) Teratas';
            document.getElementById('provinceChartSubtitle').textContent = 'Visualisasi Yang Menunjukkan Distribusi Jumlah Customers di Setiap Provinsi (State). Data Ini Membantu Memahami Daerah Provinsi Mana Yang Memiliki Basis Customers Terbesar.';
            document.getElementById('provinceChartBackBtn').style.display = 'none';

            // Panggil fungsi dari provinceCustomer.js untuk reload chart
            if (typeof initProvinceCustomerChart === 'function') {
                initProvinceCustomerChart();
            }
        }

        // Fungsi untuk reset chart 3 ke view customer
        function resetOrderChart() {
            window.drillState.orderChart.currentMode = 'customer';
            window.drillState.orderChart.selectedCustomerId = null;
            window.drillState.orderChart.selectedCustomerName = null;

            // Update UI
            document.getElementById('orderChartTitle').textContent = 'Jumlah Pesanan (Order Count) 10 Customers Teratas';
            document.getElementById('orderChartSubtitle').textContent = 'Visualisasi Yang Menunjukkan Jumlah Pesanan (Order Count) 10 Customers Teratas. Data Ini Membantu Mengidentifikasi Frekuensi Pembelian dari Setiap Customer.';
            document.getElementById('orderChartBackBtn').style.display = 'none';

            // Panggil fungsi dari orderCountCustomer.js untuk reload chart
            if (typeof initOrderCountCustomerChart === 'function') {
                initOrderCountCustomerChart();
            }
        }
    </script>

    <script>
        // ============================================
        // VARIABEL GLOBAL UNTUK CROSS-FILTERING
        // ============================================
        window.crossFilterState = {
            activeFilter: null,
            filterValue: null,
            filterName: null,
            filterType: null // 'year', 'province', 'customer'
        };

        // ============================================
        // FUNGSI UTAMA CROSS-FILTERING
        // ============================================

        // Fungsi untuk menerapkan filter tahun
        function applyYearFilter(year) {
            window.crossFilterState = {
                activeFilter: 'year',
                filterValue: year,
                filterName: `Tahun ${year}`,
                filterType: 'year'
            };

            console.log('Applying year filter:', year);
            updateAllChartsWithFilter();
        }

        // Fungsi untuk menerapkan filter provinsi
        function applyProvinceFilter(provinceId, provinceName) {
            window.crossFilterState = {
                activeFilter: 'province',
                filterValue: provinceId,
                filterName: `Provinsi ${provinceName}`,
                filterType: 'province'
            };

            console.log('Applying province filter:', provinceId, provinceName);
            updateAllChartsWithFilter();
        }

        // Fungsi untuk menerapkan filter customer
        function applyCustomerFilter(customerId, customerName) {
            window.crossFilterState = {
                activeFilter: 'customer',
                filterValue: customerId,
                filterName: `Customer ${customerName}`,
                filterType: 'customer'
            };

            console.log('Applying customer filter:', customerId, customerName);
            updateAllChartsWithFilter();
        }

        // Fungsi untuk menghapus semua filter
        function clearAllFilters() {
            window.crossFilterState = {
                activeFilter: null,
                filterValue: null,
                filterName: null,
                filterType: null
            };

            // Reset semua chart ke state awal
            resetAllCharts();

            // Sembunyikan tombol clear
            document.getElementById('clearFilterBtn').style.display = 'none';
        }

        // ============================================
        // FUNGSI UPDATE SEMUA CHART DENGAN FILTER
        // ============================================

        function updateAllChartsWithFilter() {
            const filter = window.crossFilterState;

            if (!filter.activeFilter) {
                return;
            }

            // Tampilkan tombol clear
            document.getElementById('clearFilterBtn').style.display = 'block';

            switch (filter.filterType) {
                case 'year':
                    updateChartsForYearFilter(filter.filterValue);
                    break;
                case 'province':
                    updateChartsForProvinceFilter(filter.filterValue, filter.filterName);
                    break;
                case 'customer':
                    updateChartsForCustomerFilter(filter.filterValue, filter.filterName);
                    break;
            }
        }

        // Update semua chart untuk filter tahun
        function updateChartsForYearFilter(year) {
            console.log('Updating charts for year:', year);

            // Chart 1: Update ke bulanan dengan filter tahun (drill-down)
            window.drillState.customerChart.currentMode = 'monthly';
            window.drillState.customerChart.selectedYear = year;

            // Update UI Chart 1
            document.getElementById('customerChartTitle').textContent = `Pertumbuhan Customers Bulanan (Tahun ${year})`;
            document.getElementById('customerChartSubtitle').textContent = `Visualisasi yang menunjukkan pertumbuhan jumlah customers per bulan pada tahun ${year}.`;
            document.getElementById('customerChartBackBtn').style.display = 'block';

            // Chart 2: Load provinsi berdasarkan tahun
            loadProvincesByYear(year);

            // Chart 3: Load customers berdasarkan tahun
            loadCustomersByYear(year);

            // Reload semua chart
            setTimeout(() => {
                if (typeof initCustomerGrowthChart === 'function') initCustomerGrowthChart();
                if (typeof initProvinceCustomerChart === 'function') initProvinceCustomerChart();
                if (typeof initOrderCountCustomerChart === 'function') initOrderCountCustomerChart();
            }, 100);
        }

        // Update semua chart untuk filter provinsi
        function updateChartsForProvinceFilter(provinceId, provinceName) {
            console.log('Updating charts for province:', provinceId, provinceName);

            // Chart 1: Load data tahunan berdasarkan provinsi
            loadYearsByProvince(provinceId, provinceName);

            // Chart 2: Update ke kota dengan filter provinsi (drill-down)
            window.drillState.provinceChart.currentMode = 'city';
            window.drillState.provinceChart.selectedProvinceId = provinceId;
            window.drillState.provinceChart.selectedProvinceName = provinceName;

            // Update UI Chart 2
            document.getElementById('provinceChartTitle').textContent = `Distribusi Customer Berdasarkan Kota (${provinceName})`;
            document.getElementById('provinceChartSubtitle').textContent = `Visualisasi yang menunjukkan distribusi jumlah customers di setiap kota pada provinsi ${provinceName}.`;
            document.getElementById('provinceChartBackBtn').style.display = 'block';

            // Chart 3: Load customers berdasarkan provinsi
            loadCustomersByProvince(provinceId, provinceName);

            // Reload semua chart
            setTimeout(() => {
                if (typeof initCustomerGrowthChart === 'function') initCustomerGrowthChart();
                if (typeof initProvinceCustomerChart === 'function') initProvinceCustomerChart();
                if (typeof initOrderCountCustomerChart === 'function') initOrderCountCustomerChart();
            }, 100);
        }

        // Update semua chart untuk filter customer
        function updateChartsForCustomerFilter(customerId, customerName) {
            console.log('Updating charts for customer:', customerId, customerName);

            // Chart 1: Load data tahunan berdasarkan customer
            loadYearsByCustomer(customerId, customerName);

            // Chart 2: Load provinsi berdasarkan customer
            loadProvincesByCustomer(customerId, customerName);

            // Chart 3: Update ke produk dengan filter customer (drill-down)
            window.drillState.orderChart.currentMode = 'product';
            window.drillState.orderChart.selectedCustomerId = customerId;
            window.drillState.orderChart.selectedCustomerName = customerName;

            // Update UI Chart 3
            document.getElementById('orderChartTitle').textContent = `Produk yang Dibeli oleh ${customerName}`;
            document.getElementById('orderChartSubtitle').textContent = `Visualisasi yang menunjukkan produk apa saja yang dibeli oleh ${customerName}.`;
            document.getElementById('orderChartBackBtn').style.display = 'block';

            // Reload semua chart
            setTimeout(() => {
                if (typeof initCustomerGrowthChart === 'function') initCustomerGrowthChart();
                if (typeof initProvinceCustomerChart === 'function') initProvinceCustomerChart();
                if (typeof initOrderCountCustomerChart === 'function') initOrderCountCustomerChart();
            }, 100);
        }

        // ============================================
        // FUNGSI LOAD DATA VIA AJAX
        // ============================================

        // Load provinsi berdasarkan tahun
        function loadProvincesByYear(year) {
            $.ajax({
                url: 'api/customer/get_provinces_by_year.php',
                type: 'GET',
                data: {
                    year: year
                },
                dataType: 'json',
                success: function(response) {
                    if (response.success) {
                        window.provinceChartData.province = {
                            labels: response.labels,
                            data: response.data,
                            provinceDetails: response.province_details
                        };

                        document.getElementById('provinceChartTitle').textContent = `Distribusi Customer Berdasarkan 10 Provinsi Teratas (Tahun ${year})`;
                        document.getElementById('provinceChartSubtitle').textContent = `Visualisasi yang menunjukkan distribusi jumlah customers per provinsi pada tahun ${year}.`;
                        document.getElementById('provinceChartBackBtn').style.display = 'none';
                        window.drillState.provinceChart.currentMode = 'province';
                    }
                },
                error: function(xhr, status, error) {
                    console.error("Error loading province data by year:", error);
                }
            });
        }

        // Load customers berdasarkan tahun
        function loadCustomersByYear(year) {
            $.ajax({
                url: 'api/customer/get_customers_by_year.php',
                type: 'GET',
                data: {
                    year: year
                },
                dataType: 'json',
                success: function(response) {
                    if (response.success) {
                        window.orderChartData.customer = {
                            labels: response.labels,
                            data: response.data,
                            customerDetails: response.customer_details
                        };

                        document.getElementById('orderChartTitle').textContent = `Jumlah Pesanan 10 Customers Teratas (Tahun ${year})`;
                        document.getElementById('orderChartSubtitle').textContent = `Visualisasi yang menunjukkan jumlah pesanan per customer pada tahun ${year}.`;
                        document.getElementById('orderChartBackBtn').style.display = 'none';
                        window.drillState.orderChart.currentMode = 'customer';
                    }
                },
                error: function(xhr, status, error) {
                    console.error("Error loading customer data by year:", error);
                }
            });
        }

        // Load data tahunan berdasarkan provinsi
        function loadYearsByProvince(provinceId, provinceName) {
            $.ajax({
                url: 'api/customer/get_years_by_province.php',
                type: 'GET',
                data: {
                    province_id: provinceId
                },
                dataType: 'json',
                success: function(response) {
                    if (response.success) {
                        window.customerChartData.yearly = {
                            labels: response.labels,
                            data: response.data
                        };

                        document.getElementById('customerChartTitle').textContent = `Tren Pertumbuhan Customers Tahunan (${provinceName})`;
                        document.getElementById('customerChartSubtitle').textContent = `Visualisasi yang menunjukkan tren pertumbuhan jumlah customers per tahun di provinsi ${provinceName}.`;
                        document.getElementById('customerChartBackBtn').style.display = 'none';
                        window.drillState.customerChart.currentMode = 'yearly';
                        window.drillState.customerChart.selectedYear = null;
                    }
                },
                error: function(xhr, status, error) {
                    console.error("Error loading year data by province:", error);
                }
            });
        }

        // Load customers berdasarkan provinsi
        function loadCustomersByProvince(provinceId, provinceName) {
            $.ajax({
                url: 'api/customer/get_customers_by_province.php',
                type: 'GET',
                data: {
                    province_id: provinceId
                },
                dataType: 'json',
                success: function(response) {
                    if (response.success) {
                        window.orderChartData.customer = {
                            labels: response.labels,
                            data: response.data,
                            customerDetails: response.customer_details
                        };

                        document.getElementById('orderChartTitle').textContent = `Jumlah Pesanan 10 Customers Teratas (${provinceName})`;
                        document.getElementById('orderChartSubtitle').textContent = `Visualisasi yang menunjukkan jumlah pesanan per customer di provinsi ${provinceName}.`;
                        document.getElementById('orderChartBackBtn').style.display = 'none';
                        window.drillState.orderChart.currentMode = 'customer';
                        window.drillState.orderChart.selectedCustomerId = null;
                    }
                },
                error: function(xhr, status, error) {
                    console.error("Error loading customer data by province:", error);
                }
            });
        }

        // Load data tahunan berdasarkan customer (jumlah pesanan per tahun)
        function loadYearsByCustomer(customerId, customerName) {
            $.ajax({
                url: 'api/customer/get_years_by_customer.php',
                type: 'GET',
                data: {
                    customer_id: customerId
                },
                dataType: 'json',
                success: function(response) {
                    if (response.success) {
                        window.customerChartData.yearly = {
                            labels: response.labels,
                            data: response.data
                        };

                        document.getElementById('customerChartTitle').textContent = `Tren Pembelian Tahunan (${customerName})`;
                        document.getElementById('customerChartSubtitle').textContent = `Visualisasi yang menunjukkan tren pembelian per tahun oleh ${customerName}.`;
                        document.getElementById('customerChartBackBtn').style.display = 'none';
                        window.drillState.customerChart.currentMode = 'yearly';
                        window.drillState.customerChart.selectedYear = null;
                    }
                },
                error: function(xhr, status, error) {
                    console.error("Error loading year data by customer:", error);
                }
            });
        }

        // Load provinsi berdasarkan customer (alamat customer)
        function loadProvincesByCustomer(customerId, customerName) {
            $.ajax({
                url: 'api/customer/get_provinces_by_customer.php',
                type: 'GET',
                data: {
                    customer_id: customerId
                },
                dataType: 'json',
                success: function(response) {
                    if (response.success) {
                        window.provinceChartData.province = {
                            labels: response.labels,
                            data: response.data,
                            provinceDetails: response.province_details
                        };

                        document.getElementById('provinceChartTitle').textContent = `Distribusi Customer Berdasarkan Provinsi (${customerName})`;
                        document.getElementById('provinceChartSubtitle').textContent = `Visualisasi yang menunjukkan distribusi customers per provinsi untuk ${customerName}.`;
                        document.getElementById('provinceChartBackBtn').style.display = 'none';
                        window.drillState.provinceChart.currentMode = 'province';
                        window.drillState.provinceChart.selectedProvinceId = null;
                    }
                },
                error: function(xhr, status, error) {
                    console.error("Error loading province data by customer:", error);
                }
            });
        }

        // ============================================
        // FUNGSI RESET SEMUA CHART
        // ============================================
        function resetAllCharts() {
            // Reset semua state drill-down
            window.drillState.customerChart.currentMode = 'yearly';
            window.drillState.customerChart.selectedYear = null;

            window.drillState.provinceChart.currentMode = 'province';
            window.drillState.provinceChart.selectedProvinceId = null;
            window.drillState.provinceChart.selectedProvinceName = null;

            window.drillState.orderChart.currentMode = 'customer';
            window.drillState.orderChart.selectedCustomerId = null;
            window.drillState.orderChart.selectedCustomerName = null;

            // Load data asli
            loadOriginalData();

            // Update UI
            updateAllChartTitlesToOriginal();

            // Reload semua chart
            setTimeout(() => {
                if (typeof initCustomerGrowthChart === 'function') initCustomerGrowthChart();
                if (typeof initProvinceCustomerChart === 'function') initProvinceCustomerChart();
                if (typeof initOrderCountCustomerChart === 'function') initOrderCountCustomerChart();
            }, 200);
        }

        function loadOriginalData() {
            // Load data asli untuk semua chart
            $.ajax({
                url: 'api/customer/get_original_data.php',
                type: 'GET',
                dataType: 'json',
                success: function(response) {
                    if (response.success) {
                        // Chart 1: Data tahunan
                        window.customerChartData.yearly = response.yearly_data;

                        // Chart 2: Data provinsi
                        window.provinceChartData.province = response.province_data;

                        // Chart 3: Data customer
                        window.orderChartData.customer = response.customer_data;
                    }
                },
                error: function() {
                    console.log("Using preloaded data");
                }
            });
        }

        function updateAllChartTitlesToOriginal() {
            // Chart 1
            document.getElementById('customerChartTitle').textContent = 'Tren Pertumbuhan Customers Tahunan (Semua Tahun)';
            document.getElementById('customerChartSubtitle').textContent = 'Visualisasi yang menunjukkan tren pertumbuhan jumlah customers dari tahun ke tahun.';
            document.getElementById('customerChartBackBtn').style.display = 'none';

            // Chart 2
            document.getElementById('provinceChartTitle').textContent = 'Distribusi Customer Berdasarkan 10 Provinsi (State) Teratas';
            document.getElementById('provinceChartSubtitle').textContent = 'Visualisasi Yang Menunjukkan Distribusi Jumlah Customers di Setiap Provinsi (State). Data Ini Membantu Memahami Daerah Provinsi Mana Yang Memiliki Basis Customers Terbesar.';
            document.getElementById('provinceChartBackBtn').style.display = 'none';

            // Chart 3
            document.getElementById('orderChartTitle').textContent = 'Jumlah Pesanan (Order Count) 10 Customers Teratas';
            document.getElementById('orderChartSubtitle').textContent = 'Visualisasi Yang Menunjukkan Jumlah Pesanan (Order Count) 10 Customers Teratas. Data Ini Membantu Mengidentifikasi Frekuensi Pembelian dari Setiap Customer.';
            document.getElementById('orderChartBackBtn').style.display = 'none';
        }

        // ============================================
        // TAMBAHKAN TOMBOL CLEAR FILTER
        // ============================================
        function addClearFilterButton() {
            const headerContainer = document.querySelector('.page-inner');
            if (!headerContainer) return;

            const clearButtonHtml = `
        <div class="row mt-3 ">
            <div class="col-md-12">
                <div class="card">
                    <div class="card-body py-2">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <small class="text-muted">
                                    <i class="fas fa-info-circle me-1"></i>
                                    <strong>Cross-Filtering:</strong> Gunakan <kbd>Ctrl</kbd> + <kbd>Klik</kbd> pada chart | 
                                    <strong>Drill-Down:</strong> <kbd>Klik</kbd> normal tanpa Ctrl
                                </small>
                            </div>
                            <div>
                                <button id="clearFilterBtn" class="btn btn-sm btn-outline-secondary" onclick="clearAllFilters()" style="display: none;">
                                    <i class="fas fa-times me-1"></i> Hapus Semua Filter
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;

            const titleElement = document.querySelector('h3.fw-bold.mb-3');
            if (titleElement) {
                titleElement.insertAdjacentHTML('afterend', clearButtonHtml);
            }
        }

        // ============================================
        // EVENT LISTENER UNTUK CTRL
        // ============================================
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Control' || e.key === 'Meta') {
                window.ctrlPressed = true;
                document.body.classList.add('ctrl-active');
            }
        });

        document.addEventListener('keyup', function(e) {
            if (e.key === 'Control' || e.key === 'Meta') {
                window.ctrlPressed = false;
                document.body.classList.remove('ctrl-active');
            }
        });

        // Inisialisasi
        document.addEventListener('DOMContentLoaded', function() {
            window.ctrlPressed = false;
            addClearFilterButton();
        });
    </script>
</body>

</html>