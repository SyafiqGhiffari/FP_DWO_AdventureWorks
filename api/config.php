<?php
// api/config.php

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// CORS headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

// Define root path
define('ROOT_PATH', dirname(__DIR__));

// Include database connection
require_once ROOT_PATH . '/koneksi.php';

// Check database connection
if (!$mysqli) {
    json_response(['error' => 'Database connection failed'], 500);
}

// Common functions
function json_response($data, $status_code = 200) {
    http_response_code($status_code);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}

function validate_input($input, $type = 'int') {
    if ($input === null || $input === '') {
        return null;
    }
    
    switch ($type) {
        case 'int':
            $filtered = filter_var($input, FILTER_VALIDATE_INT);
            return $filtered !== false ? $filtered : null;
        case 'string':
            $filtered = filter_var($input, FILTER_SANITIZE_STRING, FILTER_FLAG_NO_ENCODE_QUOTES);
            return $filtered ? trim($filtered) : null;
        case 'email':
            return filter_var($input, FILTER_VALIDATE_EMAIL);
        case 'float':
            return filter_var($input, FILTER_VALIDATE_FLOAT);
        default:
            return htmlspecialchars($input, ENT_QUOTES, 'UTF-8');
    }
}

// Handle JSON input for POST requests
function get_json_input() {
    $input = file_get_contents('php://input');
    return json_decode($input, true);
}

// Sanitize array data
function sanitize_array($array) {
    $sanitized = [];
    foreach ($array as $key => $value) {
        if (is_array($value)) {
            $sanitized[$key] = sanitize_array($value);
        } else {
            $sanitized[$key] = htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
        }
    }
    return $sanitized;
}
?>