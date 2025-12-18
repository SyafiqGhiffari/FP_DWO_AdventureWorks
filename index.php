<!DOCTYPE html>
<html lang="en">

<head>
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <title>Dashboard - DWO Kelompok 11</title>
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

    <!-- Custom CSS for Mondrian OLAP -->
    <style>
        /* Custom styles for OLAP section */
        .olap-container {
            background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);
            border-radius: 15px;
            border: 1px solid #e3e6f0;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
            margin-bottom: 30px;
        }

        .olap-header {
            background: linear-gradient(135deg, #6861cf 0%, #8a84e3 100%);
            color: white;
            padding: 20px 25px;
            border-radius: 15px 15px 0 0;
        }

        .olap-header .card-title {
            color: white;
            font-size: 1.5rem;
            font-weight: 700;
            margin: 0;
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .olap-header .card-title i {
            font-size: 1.8rem;
            background: rgba(255, 255, 255, 0.2);
            width: 50px;
            height: 50px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .olap-body {
            padding: 25px;
        }

        .olap-info {
            background: linear-gradient(135deg, rgba(104, 97, 207, 0.1), rgba(138, 132, 227, 0.1));
            border-radius: 12px;
            padding: 20px;
            margin-bottom: 20px;
            border-left: 4px solid #6861cf;
        }

        .olap-info h6 {
            color: #6861cf;
            font-weight: 600;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .olap-info p {
            color: #6c757d;
            font-size: 0.95rem;
            line-height: 1.5;
            margin-bottom: 0;
        }

        .olap-frame-container {
            position: relative;
            border-radius: 12px;
            overflow: hidden;
            border: 2px solid #e9ecef;
            background: white;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
        }

        .olap-frame-header {
            background: #f8f9fa;
            padding: 15px 20px;
            border-bottom: 1px solid #e9ecef;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .olap-frame-title {
            font-weight: 600;
            color: #495057;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .olap-controls {
            display: flex;
            gap: 10px;
        }

        .olap-btn {
            background: #6861cf;
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 6px;
            font-size: 0.85rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .olap-btn:hover {
            background: #554fc1;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(104, 97, 207, 0.3);
        }

        .olap-btn-secondary {
            background: #6c757d;
        }

        .olap-btn-secondary:hover {
            background: #5a6268;
        }

        .olap-frame {
            width: 100%;
            height: 550px;
            border: none;
            display: block;
        }

        .olap-loading {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 550px;
            background: #f8f9fa;
        }

        .loading-spinner {
            width: 50px;
            height: 50px;
            border: 5px solid #e9ecef;
            border-top: 5px solid #6861cf;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            0% {
                transform: rotate(0deg);
            }

            100% {
                transform: rotate(360deg);
            }
        }

        /* Responsive design */
        @media (max-width: 768px) {
            .olap-header {
                padding: 15px;
            }

            .olap-header .card-title {
                font-size: 1.3rem;
            }

            .olap-body {
                padding: 15px;
            }

            .olap-frame {
                height: 400px;
            }

            .olap-loading {
                height: 400px;
            }

            .olap-controls {
                flex-direction: column;
                gap: 8px;
            }

            .olap-btn {
                width: 100%;
                justify-content: center;
            }
        }

        @media (max-width: 576px) {
            .olap-header .card-title {
                flex-direction: column;
                text-align: center;
                gap: 10px;
            }

            .olap-frame {
                height: 350px;
            }

            .olap-loading {
                height: 350px;
            }
        }

        /* Stats cards enhancement */
        .col-md-15 {
            flex: 0 0 20%;
            max-width: 20%;
            padding: 0 10px;
        }

        .card-stats .card-body {
            padding: 20px 15px;
            transition: all 0.3s ease;
        }

        .card-stats:hover .card-body {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .icon-big {
            width: 70px;
            height: 70px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 15px;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
        }

        .bubble-shadow-small {
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .numbers h4 {
            font-weight: 800;
            font-size: 1.8rem;
            color: #2c3e50;
        }

        .card-category {
            font-weight: 600;
            color: #6c757d;
            font-size: 0.9rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        /* Section spacing */
        .page-inner {
            padding-bottom: 50px;
        }
    </style>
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
                        <li class="nav-item active">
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
                    <div
                        class="d-flex align-items-left align-items-md-center flex-column flex-md-row pt-2 pb-4">
                        <div>
                            <h3 class="fw-bold mb-3">Dashboard</h3>
                            <h6 class="op-7 mb-2">Insight dan Analisis Database Adventure Works 2008</h6>
                        </div>
                    </div>

                    <!-- Stats Cards -->
                    <div class="row">
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-info bubble-shadow-small">
                                                <img src="img/dasboard/order.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-3 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; text-transform: none;">Total Orders</p>
                                                <h4 class="card-title" style="font-size: 20px;">
                                                    <?php
                                                    $mysqli = mysqli_connect("localhost", "root", "", "fpdwo_adw");
                                                    $sql = "SELECT SUM(orderqty) as total from sales_fact";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    while ($row2 = mysqli_fetch_array($query)) {
                                                        echo number_format($row2['total']);
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-primary bubble-shadow-small" style="background-color: #FF9F43;">
                                                <img src="img/dasboard/users.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-3 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; text-transform: none;">Total Customers</p>
                                                <h4 class="card-title" style="font-size: 20px;">
                                                    <?php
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
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-success bubble-shadow-small">
                                                <img src="img/dasboard/products.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-3 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; text-transform: none;">Total Products</p>
                                                <h4 class="card-title" style="font-size: 20px;">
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
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-secondary bubble-shadow-small">
                                                <img src="img/dasboard/money.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-3 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; text-transform: none; line-height: 1.2;">Total <br> Transactions</p>
                                                <h4 class="card-title" style="font-size: 20px;">
                                                    <?php
                                                    $sql = "SELECT COUNT(CustomerID) as jumlah_transaksi from sales_fact";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    while ($row2 = mysqli_fetch_array($query)) {
                                                        echo number_format($row2['jumlah_transaksi'], 0, ".", ",");
                                                    }
                                                    ?>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-15">
                            <div class="card card-stats card-round">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-icon">
                                            <div class="icon-big text-center icon-secondary bubble-shadow-small" style="background-color: #FF6B8B;">
                                                <img src="img/dasboard/delivery.png" alt="Total Order" class="img-fluid" style="max-width: 45px; height: auto;">
                                            </div>
                                        </div>
                                        <div class="col col-stats ms-3 ms-sm-0">
                                            <div class="numbers">
                                                <p class="card-category" style="white-space: nowrap; font-size: 13px; text-transform: none;">Total Shipments</p>
                                                <h4 class="card-title" style="font-size: 20px;">
                                                    <?php
                                                    $sql = "SELECT COUNT(ShipMethodID) as jumlah_pengiriman from shipping_fact";
                                                    $query = mysqli_query($mysqli, $sql);
                                                    while ($row2 = mysqli_fetch_array($query)) {
                                                        echo number_format($row2['jumlah_pengiriman'], 0, ".", ",");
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

                    <!-- Mondrian OLAP Section -->
                    <div class="row">
                        <div class="col-md-12">
                            <div class="olap-container">
                                <div class="olap-header">
                                    <div class="card-title">
                                        <i class="fas fa-cube"></i>
                                        <div>
                                            Mondrian OLAP Analysis
                                            <small style="display: block; font-size: 0.8rem; opacity: 0.9; margin-top: 5px;">
                                                Online Analytical Processing for Multi-dimensional Data Analysis
                                            </small>
                                        </div>
                                    </div>
                                </div>

                                <div class="olap-body">
                                    <div class="olap-info">
                                        <h6><i class="fas fa-info-circle"></i> About Mondrian OLAP</h6>
                                        <p>
                                            Mondrian OLAP (Online Analytical Processing) memungkinkan analisis data multi-dimensi secara interaktif.
                                            Gunakan tool ini untuk melakukan slicing, dicing, drilling, dan pivoting pada data Adventure Works.
                                            Fitur ini membantu dalam pengambilan keputusan berdasarkan analisis data yang komprehensif.
                                        </p>
                                    </div>

                                    <div class="olap-frame-container">
                                        <div class="olap-frame-header">
                                            <div class="olap-frame-title">
                                                <i class="fas fa-chart-bar"></i>
                                                Mondrian OLAP Interface
                                            </div>
                                            <div class="olap-controls">
                                                <button class="olap-btn" onclick="refreshOlap()">
                                                    <i class="fas fa-sync-alt"></i> Refresh
                                                </button>
                                                <button class="olap-btn olap-btn-secondary" onclick="openFullscreen()">
                                                    <i class="fas fa-expand"></i> Fullscreen
                                                </button>
                                            </div>
                                        </div>

                                        <div id="olapLoading" class="olap-loading">
                                            <div class="loading-spinner"></div>
                                        </div>

                                        <iframe
                                            id="mondrianFrame"
                                            name="mondrian"
                                            src="http://localhost:8080/mondrian/index.html"
                                            class="olap-frame"
                                            onload="hideLoading()"
                                            style="display: none;"
                                            allowfullscreen>
                                        </iframe>
                                    </div>

                                    <div class="row mt-4">
                                        <div class="col-md-4">
                                            <div class="alert alert-info" style="border-left: 4px solid #17a2b8;">
                                                <h6><i class="fas fa-lightbulb"></i> Tips Penggunaan</h6>
                                                <small>Drag and drop dimensi ke area rows/columns untuk analisis multi-dimensi</small>
                                            </div>
                                        </div>
                                        <div class="col-md-4">
                                            <div class="alert alert-warning" style="border-left: 4px solid #ffc107;">
                                                <h6><i class="fas fa-exclamation-triangle"></i> Perhatian</h6>
                                                <small>Pastikan server Mondrian berjalan di localhost:8080</small>
                                            </div>
                                        </div>
                                        <div class="col-md-4">
                                            <div class="alert alert-success" style="border-left: 4px solid #28a745;">
                                                <h6><i class="fas fa-check-circle"></i> Fitur Tersedia</h6>
                                                <small>Drill-down, Slice & Dice, Pivot, dan Filter</small>
                                            </div>
                                        </div>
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
    <!-- Custom Logout JS -->
    <script src="js/logout.js"></script>
    <!--   Core JS Files   -->
    <script src="vendor/assets/js/core/jquery-3.7.1.min.js"></script>
    <script src="vendor/assets/js/core/popper.min.js"></script>
    <script src="vendor/assets/js/core/bootstrap.min.js"></script>
    <!-- jQuery Scrollbar -->
    <script src="vendor/assets/js/plugin/jquery-scrollbar/jquery.scrollbar.min.js"></script>
    <!-- Chart JS -->
    <script src="vendor/assets/js/plugin/chart.js/chart.min.js"></script>
    <!-- jQuery Sparkline -->
    <script src="vendor/assets/js/plugin/jquery.sparkline/jquery.sparkline.min.js"></script>
    <!-- Chart Circle -->
    <script src="vendor/assets/js/plugin/chart-circle/circles.min.js"></script>
    <!-- Datatables -->
    <script src="vendor/assets/js/plugin/datatables/datatables.min.js"></script>
    <!-- Bootstrap Notify -->
    <script src="vendor/assets/js/plugin/bootstrap-notify/bootstrap-notify.min.js"></script>
    <!-- jQuery Vector Maps -->
    <script src="vendor/assets/js/plugin/jsvectormap/jsvectormap.min.js"></script>
    <script src="vendor/assets/js/plugin/jsvectormap/world.js"></script>
    <!-- Sweet Alert -->
    <script src="vendor/assets/js/plugin/sweetalert/sweetalert.min.js"></script>
    <!-- Kaiadmin JS -->
    <script src="vendor/assets/js/kaiadmin.min.js"></script>

    <!-- Custom JavaScript for OLAP -->
    <script>
        // Hide loading spinner and show iframe
        function hideLoading() {
            document.getElementById('olapLoading').style.display = 'none';
            document.getElementById('mondrianFrame').style.display = 'block';
        }

        // Refresh OLAP iframe
        function refreshOlap() {
            const iframe = document.getElementById('mondrianFrame');
            iframe.style.display = 'none';
            document.getElementById('olapLoading').style.display = 'flex';

            setTimeout(() => {
                iframe.src = iframe.src;
            }, 500);
        }

        // Open iframe in fullscreen
        function openFullscreen() {
            const iframe = document.getElementById('mondrianFrame');

            if (iframe.requestFullscreen) {
                iframe.requestFullscreen();
            } else if (iframe.webkitRequestFullscreen) {
                /* Safari */
                iframe.webkitRequestFullscreen();
            } else if (iframe.msRequestFullscreen) {
                /* IE11 */
                iframe.msRequestFullscreen();
            }
        }

        // Show loading if iframe takes too long
        setTimeout(() => {
            const iframe = document.getElementById('mondrianFrame');
            const loading = document.getElementById('olapLoading');

            if (iframe.style.display === 'none') {
                loading.innerHTML = `
                    <div style="text-align: center;">
                        <div class="loading-spinner" style="margin-bottom: 20px;"></div>
                        <p style="color: #6c757d; font-size: 0.9rem;">
                            <i class="fas fa-exclamation-triangle me-2"></i>
                            Loading takes longer than expected. Please check if Mondrian server is running.
                        </p>
                        <button class="olap-btn olap-btn-secondary" onclick="refreshOlap()" style="margin-top: 10px;">
                            <i class="fas fa-redo me-2"></i> Retry Connection
                        </button>
                    </div>
                `;
            }
        }, 10000); // Show error message after 10 seconds

        // Auto-refresh iframe on page load (optional)
        document.addEventListener('DOMContentLoaded', function() {
            // You can add any initialization code here
            console.log('OLAP Dashboard loaded successfully');

            // Show welcome notification
            setTimeout(() => {
                $.notify({
                    icon: 'fas fa-cube',
                    title: 'Mondrian OLAP Ready',
                    message: 'Interactive OLAP analysis interface is now available.'
                }, {
                    type: 'info',
                    placement: {
                        from: "top",
                        align: "right"
                    },
                    timer: 3000,
                });
            }, 1500);
        });
    </script>
</body>

</html>