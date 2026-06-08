<?php
use Slim\Factory\AppFactory;
require_once __DIR__ . '/../controllers/ReservationControllers.php';
$app = AppFactory::create();
$controller = new ReservationController();

$app->post('/api/reservations', [$controller, 'create']);

$app->get('/api/reservations', [$controller, 'getAll']);