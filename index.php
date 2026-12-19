<?php
/**
 * ============================================================================
 * ENTRY POINT UTAMA (index.php) - SIM-SEKOLAH PRO
 * Otomatis mengarahkan request API (?action=...) ke api_sekolah.php
 * dan menampilkan antarmuka web (index.html) saat dibuka di browser.
 * ============================================================================
 */

if (isset($_GET['action']) && $_GET['action'] !== '') {
    require_once __DIR__ . '/api_sekolah.php';
    exit;
}

$htmlFile = __DIR__ . '/index.html';
if (file_exists($htmlFile)) {
    header('Content-Type: text/html; charset=utf-8');
    readfile($htmlFile);
    exit;
}

http_response_code(404);
echo '<h3>File antarmuka index.html belum ditemukan di folder proyek ini.</h3>';