<?php

/**
 * This file is the entry point for the Symfony application.
 * 
 * @see https://symfony.com/doc/current/configuration.html
 */

declare(strict_types=1);

use Symfony\Component\Dotenv\Dotenv;
use Symfony\Component\HttpFoundation\Request;

require dirname(__DIR__).'/vendor/autoload.php';

(new Dotenv())->loadEnv(dirname(__DIR__).'/.env');

// Convertir APP_DEBUG a booleano
$debug = $_ENV['APP_DEBUG'] ?? 'false';
$debug = filter_var($debug, FILTER_VALIDATE_BOOLEAN);

$kernel = new App\Kernel($_ENV['APP_ENV'] ?? 'dev', $debug);
$request = Request::createFromGlobals();
$response = $kernel->handle($request);
$response->send();
$kernel->terminate($request, $response);
