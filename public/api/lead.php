<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Apache DirectorySlash / rewrite иногда превращает POST в GET —
// принимаем тело и из php://input даже если метод «странный».
$raw = file_get_contents('php://input') ?: '';
$method = strtoupper((string)($_SERVER['REQUEST_METHOD'] ?? 'GET'));
$trimmedRaw = ltrim($raw);
$hasJsonBody = $raw !== '' && isset($trimmedRaw[0]) && $trimmedRaw[0] === '{';

if ($method !== 'POST' && !$hasJsonBody) {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed', 'method' => $method], JSON_UNESCAPED_UNICODE);
    exit;
}

$body = json_decode($raw, true);
if (!is_array($body)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON']);
    exit;
}

$name = trim((string)($body['name'] ?? ''));
$phone = trim((string)($body['phone'] ?? ''));
$carName = trim((string)($body['carName'] ?? ''));
$kind = (string)($body['kind'] ?? '');
$privacyConsent = $body['privacyConsent'] ?? false;

if ($name === '' || $phone === '' || $carName === '' || $privacyConsent !== true) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid lead data']);
    exit;
}

$digitCount = preg_match_all('/\d/', $phone);
if ($digitCount < 9) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid phone']);
    exit;
}

$formTitles = [
    'test-drive' => 'Рассчитать кредит от 3,99%',
    'booking' => 'Записаться на тестдрайв на Свердлова, 23',
];

if (!isset($formTitles[$kind])) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid lead kind']);
    exit;
}

$webhook = getenv('BITRIX_WEBHOOK_URL') ?: 'https://electro-car.bitrix24.by/rest/3422/v5vvb6c0gtibe6bz';
$webhook = rtrim((string)$webhook, '/');
$siteLabel = getenv('LEAD_SITE_NAME') ?: 'Citroën Belarus (citroen)';
$formTitle = $formTitles[$kind];

$payload = [
    'fields' => [
        'TITLE' => $formTitle . ' — ' . $name,
        'NAME' => $name,
        'PHONE' => [['VALUE' => $phone, 'VALUE_TYPE' => 'MOBILE']],
        'SOURCE_DESCRIPTION' => $siteLabel,
        'COMMENTS' => implode("\n", [
            'Сайт: ' . $siteLabel,
            'Тип заявки: ' . $formTitle,
            'Модель: ' . $carName,
            'Согласие на обработку персональных данных: да',
        ]),
    ],
];

$ch = curl_init($webhook . '/crm.lead.add.json');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json; charset=utf-8'],
    CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE),
    CURLOPT_TIMEOUT => 20,
    CURLOPT_FOLLOWLOCATION => true,
]);

$responseBody = curl_exec($ch);
$status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($responseBody === false) {
    http_response_code(502);
    echo json_encode(['error' => $curlError ?: 'Bitrix request failed'], JSON_UNESCAPED_UNICODE);
    exit;
}

$result = json_decode($responseBody, true);
if ($status < 200 || $status >= 300 || !is_array($result) || !empty($result['error'])) {
    $detail = is_array($result)
        ? ($result['error_description'] ?? $result['error'] ?? 'Bitrix error')
        : 'Bitrix error';
    http_response_code(502);
    echo json_encode(['error' => $detail], JSON_UNESCAPED_UNICODE);
    exit;
}

echo json_encode(['ok' => true, 'id' => $result['result'] ?? null]);
