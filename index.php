<?php
declare(strict_types=1);

require __DIR__ . '/includes/bootstrap.php';

use App\Core\Router;

$router = new Router();
require __DIR__ . '/includes/routes.php';
$router->dispatch($_SERVER['REQUEST_METHOD'] ?? 'GET', parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/');
