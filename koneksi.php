<?php
// koneksi.php
$host = "localhost";
$username = "root";
$password = "";
$database = "fpdwo_adw";

$mysqli = new mysqli($host, $username, $password, $database);

// Check connection
if ($mysqli->connect_error) {
    die("Connection failed: " . $mysqli->connect_error);
}

// Set charset to utf8
$mysqli->set_charset("utf8");

// Jika perlu, tambahkan timezone
date_default_timezone_set('Asia/Jakarta');

// Optional: Enable error reporting for development
// error_reporting(E_ALL);
// ini_set('display_errors', 1);
?>