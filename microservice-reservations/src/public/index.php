<?php
use Slim\Factory\AppFactory;

require __DIR__ . '/../../vendor/autoload.php';

// Create  Slim app
$app = AppFactory::create();

$app->addBodyParsingMiddleware();
// Route pour récupérer les réservations

require_once __DIR__ . '/../router/reservatsRoute.php';

// Démarrer l'application
$app->run();    

