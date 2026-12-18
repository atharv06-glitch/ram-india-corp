<?php
/**
 * Ram India Corp — PHP Enquiry Handler (Hostinger / Apache alternative)
 * Validates input, checks honeypot, sends notification email, and logs to CSV outside public_html.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

// Lead files live outside public_html. This script sits in public_html/server/,
// so go up two levels.
$leadsDir = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'ric-leads';
if (!is_dir($leadsDir)) {
    @mkdir($leadsDir, 0750, true);
}

// Honeypot check
if (!empty($data['website'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid submission']);
    exit;
}

// Newsletter signup (email only)
if (($data['type'] ?? '') === 'newsletter') {
    $email = trim((string)($data['email'] ?? ''));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(422);
        echo json_encode(['success' => false, 'message' => 'Please enter a valid email address.']);
        exit;
    }
    $saved = false;
    if ($fp = @fopen($leadsDir . DIRECTORY_SEPARATOR . 'subscribers.csv', 'a')) {
        if (flock($fp, LOCK_EX)) {
            $saved = fputcsv($fp, [date('c'), $email]) !== false;
            flock($fp, LOCK_UN);
        }
        fclose($fp);
    }
    $sent = @mail('contact@ramindiacorp.com', 'New newsletter signup', "Email: {$email}\n", "From: no-reply@ramindiacorp.com\r\n");
    if (!$saved && !$sent) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Unable to subscribe right now.']);
        exit;
    }
    echo json_encode(['success' => true]);
    exit;
}

$fullName = trim((string)($data['fullName'] ?? ''));
$mobile = trim((string)($data['mobile'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$project = trim((string)($data['project'] ?? ''));
$configuration = trim((string)($data['configuration'] ?? ''));
$scheduleVisit = !empty($data['scheduleVisit']) ? 'Yes' : 'No';
$isNri = !empty($data['isNri']) ? 'Yes' : 'No';
$source = trim((string)($data['source'] ?? 'Website'));

if ($fullName === '' || mb_strlen($fullName) < 2) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please enter your full name.']);
    exit;
}

$digits = preg_replace('/\D+/', '', $mobile);
if (strlen($digits) < 8 || strlen($digits) > 15) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please enter a valid mobile number.']);
    exit;
}

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please enter a valid email address.']);
    exit;
}

if ($project === '') {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please select a project of interest.']);
    exit;
}

// Append lead to CSV outside public_html (../ric-leads/enquiries.csv)
$csvFile = $leadsDir . DIRECTORY_SEPARATOR . 'enquiries.csv';
$isNewFile = !file_exists($csvFile);

if ($fp = @fopen($csvFile, 'a')) {
    if (flock($fp, LOCK_EX)) {
        if ($isNewFile) {
            fputcsv($fp, ['Timestamp', 'Name', 'Mobile', 'Email', 'Project', 'Configuration', 'Site Visit', 'NRI WhatsApp', 'Source']);
        }
        fputcsv($fp, [
            date('c'),
            $fullName,
            $mobile,
            $email,
            $project,
            $configuration,
            $scheduleVisit,
            $isNri,
            $source,
        ]);
        flock($fp, LOCK_UN);
    }
    fclose($fp);
}

// Send notification email
$to = 'contact@ramindiacorp.com';
$subject = "New lead: {$fullName} ({$project})";
$body = "New enquiry received from Ram India Corp website:\n\n"
    . "Name: {$fullName}\n"
    . "Mobile: {$mobile}\n"
    . "Email: " . ($email !== '' ? $email : 'Not provided') . "\n"
    . "Project: {$project}\n"
    . "Configuration: " . ($configuration !== '' ? $configuration : 'Not specified') . "\n"
    . "Schedule Site Visit: {$scheduleVisit}\n"
    . "NRI (WhatsApp): {$isNri}\n"
    . "Source: {$source}\n";

$headers = "From: no-reply@ramindiacorp.com\r\n";
if ($email !== '') {
    $headers .= "Reply-To: {$email}\r\n";
}

@mail($to, $subject, $body, $headers);

echo json_encode(['success' => true, 'message' => 'Thank you. Our team will call you back shortly.']);
