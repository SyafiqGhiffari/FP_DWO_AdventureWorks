<?php
// login.php - Handle login authentication

// Start session
session_start();

// Simulate user credentials (in real application, check against database)
$validUsers = [
    'admin' => 'admin',
    'user' => 'password123',
    'demo' => 'demo123'
];

// Get POST data
$username = isset($_POST['username']) ? trim($_POST['username']) : '';
$password = isset($_POST['password']) ? trim($_POST['password']) : '';

// Set response header
header('Content-Type: application/json');

// Validate input
if (empty($username) || empty($password)) {
    echo json_encode([
        'success' => false,
        'message' => 'Username dan password harus diisi'
    ]);
    exit;
}

// Check credentials
if (isset($validUsers[$username]) && $validUsers[$username] === $password) {
    // Set session variables
    $_SESSION['user_id'] = $username;
    $_SESSION['user_name'] = ucfirst($username);
    $_SESSION['logged_in'] = true;
    $_SESSION['login_time'] = time();
    
    // Set cookie for "Remember me" (if implemented)
    if (isset($_POST['rememberMe']) && $_POST['rememberMe'] === 'on') {
        setcookie('remember_user', $username, time() + (86400 * 30), "/"); // 30 days
    }
    
    echo json_encode([
        'success' => true,
        'message' => 'Login berhasil',
        'user' => [
            'username' => $username,
            'name' => ucfirst($username)
        ]
    ]);
} else {
    // Invalid credentials
    echo json_encode([
        'success' => false,
        'message' => 'Username atau password salah'
    ]);
}
?>