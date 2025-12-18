<?php
// logout.php - Server-side logout handler

// Start session
session_start();

// Destroy all session variables
$_SESSION = array();

// Destroy the session
session_destroy();

// Clear any session cookies
if (isset($_COOKIE[session_name()])) {
    setcookie(session_name(), '', time()-42000, '/');
}

// Return JSON response for AJAX calls
if (isset($_SERVER['HTTP_X_REQUESTED_WITH']) && 
    strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) == 'xmlhttprequest') {
    
    header('Content-Type: application/json');
    echo json_encode([
        'success' => true,
        'message' => 'Logout successful',
        'redirect' => 'login.html'
    ]);
    exit;
} else {
    // Redirect to login page
    header('Location: login.html');
    exit;
}
?>