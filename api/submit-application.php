<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, array $payload): never {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['success' => false, 'message' => 'Method not allowed.']);
}

// Basic honeypot. Real submissions should leave this field empty.
if (!empty($_POST['website'] ?? '')) {
    respond(400, ['success' => false, 'message' => 'Invalid submission.']);
}

$configFile = __DIR__ . '/config.php';
if (!is_file($configFile)) {
    respond(503, ['success' => false, 'message' => 'Application receiving is not configured yet. Please contact the website administrator.']);
}
$config = require $configFile;
if (!is_array($config) || empty($config['db'])) {
    respond(503, ['success' => false, 'message' => 'Application receiving is not configured yet.']);
}

$required = [
    'region', 'account_type', 'service_type', 'requested_package',
    'application_date', 'resident_type', 'first_name', 'last_name',
    'email', 'phone1', 'phone2', 'street_address', 'city', 'province',
    'postal_code', 'existing_provider', 'existing_plan', 'lead_source',
    'sales_agent', 'contact_person', 'soa_preference'
];
foreach ($required as $key) {
    if (!isset($_POST[$key]) || trim((string)$_POST[$key]) === '') {
        respond(422, ['success' => false, 'message' => 'Please complete all required fields.']);
    }
}
if (!filter_var($_POST['email'], FILTER_VALIDATE_EMAIL)) {
    respond(422, ['success' => false, 'message' => 'Please enter a valid email address.']);
}
if (!in_array($_POST['region'], ['Luzon', 'Visayas', 'Mindanao'], true)) {
    respond(422, ['success' => false, 'message' => 'Invalid service region.']);
}
if (!in_array($_POST['account_type'], ['Residential', 'Corporate'], true)) {
    respond(422, ['success' => false, 'message' => 'Invalid account type.']);
}
if ($_POST['account_type'] === 'Corporate') {
    foreach (['company_name', 'authorized_representative', 'designation', 'business_address'] as $key) {
        if (trim((string)($_POST[$key] ?? '')) === '') {
            respond(422, ['success' => false, 'message' => 'Please complete the required corporate information.']);
        }
    }
}
if (($_POST['privacy_consent'] ?? '') !== 'yes' || ($_POST['accuracy_confirmation'] ?? '') !== 'yes') {
    respond(422, ['success' => false, 'message' => 'Please confirm the privacy consent and application details.']);
}

$allowedMimes = [
    'application/pdf' => 'pdf',
    'image/jpeg' => 'jpg',
    'image/png' => 'png'
];
$uploadDir = __DIR__ . '/private_uploads';
if (!is_dir($uploadDir) && !mkdir($uploadDir, 0700, true)) {
    respond(500, ['success' => false, 'message' => 'Secure document storage is unavailable.']);
}
@chmod($uploadDir, 0700);

function storeUpload(string $field, string $label, string $uploadDir, array $allowedMimes): string {
    if (!isset($_FILES[$field]) || !is_array($_FILES[$field])) {
        respond(422, ['success' => false, 'message' => $label . ' is required.']);
    }
    $file = $_FILES[$field];
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        respond(422, ['success' => false, 'message' => 'Please upload a valid ' . $label . ' file.']);
    }
    if (($file['size'] ?? 0) < 1 || $file['size'] > 5 * 1024 * 1024) {
        respond(422, ['success' => false, 'message' => $label . ' must be 5 MB or smaller.']);
    }
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime = $finfo->file($file['tmp_name']);
    if (!isset($allowedMimes[$mime])) {
        respond(422, ['success' => false, 'message' => $label . ' must be a PDF, JPG, or PNG file.']);
    }
    $storedName = bin2hex(random_bytes(18)) . '.' . $allowedMimes[$mime];
    $destination = $uploadDir . DIRECTORY_SEPARATOR . $storedName;
    if (!move_uploaded_file($file['tmp_name'], $destination)) {
        respond(500, ['success' => false, 'message' => 'Unable to securely store the uploaded ' . $label . '.']);
    }
    @chmod($destination, 0600);
    return $storedName;
}

$storedFiles = [];
try {
    $storedFiles['proof_of_billing'] = storeUpload('proof_of_billing', 'Proof of Billing', $uploadDir, $allowedMimes);
    $storedFiles['valid_id'] = storeUpload('valid_id', 'Valid ID', $uploadDir, $allowedMimes);

    $data = $_POST;
    unset($data['website']);
    $reference = 'RC-' . date('Ymd') . '-' . strtoupper(bin2hex(random_bytes(3)));

    $db = $config['db'];
    $dsn = sprintf(
        'mysql:host=%s;dbname=%s;charset=utf8mb4',
        $db['host'] ?? 'localhost',
        $db['name'] ?? ''
    );
    $pdo = new PDO($dsn, $db['user'] ?? '', $db['pass'] ?? '', [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_EMULATE_PREPARES => false,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);

    $stmt = $pdo->prepare(
        'INSERT INTO subscriber_applications
        (reference_code, applicant_data, proof_of_billing_file, valid_id_file, created_at)
        VALUES (:reference, :data, :proof, :valid_id, NOW())'
    );
    $stmt->execute([
        ':reference' => $reference,
        ':data' => json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR),
        ':proof' => $storedFiles['proof_of_billing'],
        ':valid_id' => $storedFiles['valid_id']
    ]);

    respond(201, ['success' => true, 'reference' => $reference, 'message' => 'Application received.']);
} catch (Throwable $e) {
    foreach ($storedFiles as $storedName) {
        $path = $uploadDir . DIRECTORY_SEPARATOR . $storedName;
        if (is_file($path)) @unlink($path);
    }
    error_log('Royal Connect application error: ' . $e->getMessage());
    respond(500, ['success' => false, 'message' => 'We could not save your application. Please try again or contact Royal Connect.']);
}
