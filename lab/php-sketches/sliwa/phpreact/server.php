<?php
require 'vendor/autoload.php';

use React\Http\HttpServer;
use React\Http\Message\Response;
use Psr\Http\Message\ServerRequestInterface;
use React\EventLoop\Factory;
use React\Promise\Promise;
use React\Socket\SocketServer;

// --- Utility Functions ---

function getUserData(ServerRequestInterface $request)
{
    return new Promise(function ($resolve, $reject) use ($request) {
        $body = (string)$request->getBody();
        $data = json_decode($body, true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            $reject('Invalid JSON');
            return;
        }
        $resolve($data);
    });
}

function validateUserData($data)
{
    return new Promise(function ($resolve, $reject) use ($data) {
        if (!isset($data['username'], $data['email'], $data['password'])) {
            $reject('Missing required fields');
            return;
        }
        if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
            $reject('Invalid email format');
            return;
        }
        if (strlen($data['password']) < 8) {
            $reject('Password must be at least 8 characters');
            return;
        }
        $resolve($data);
    });
}

function registerUser($data)
{
    return new Promise(function ($resolve) use ($data) {
        // Simulate user registration (e.g., save to database)
        $data['id'] = rand(1, 1000);
        $data['password'] = password_hash($data['password'], PASSWORD_DEFAULT);
        $resolve($data);
    });
}

function handleRequest(ServerRequestInterface $request)
{
    // Only allow POST and Content-Type: application/json
    if ($request->getMethod() !== 'POST') {
        return new Response(
            405,
            [
                'Content-Type' => 'application/json',
                'Access-Control-Allow-Origin' => '*',
                'Access-Control-Allow-Methods' => 'POST',
            ],
            json_encode(['status' => 'error', 'message' => 'Method Not Allowed'])
        );
    }
    if (
        !$request->hasHeader('Content-Type') ||
        strpos($request->getHeaderLine('Content-Type'), 'application/json') === false
    ) {
        return new Response(
            415,
            [
                'Content-Type' => 'application/json',
                'Access-Control-Allow-Origin' => '*',
                'Access-Control-Allow-Methods' => 'POST',
            ],
            json_encode(['status' => 'error', 'message' => 'Unsupported Media Type'])
        );
    }

    return getUserData($request)
        ->then('validateUserData')
        ->then('registerUser')
        ->then(
            function ($user) {
                return new Response(
                    200,
                    [
                        'Content-Type' => 'application/json',
                        'Access-Control-Allow-Origin' => '*',
                        'Access-Control-Allow-Methods' => 'POST',
                    ],
                    json_encode(['status' => 'success', 'user' => $user])
                );
            },
            function ($error) {
                return new Response(
                    400,
                    [
                        'Content-Type' => 'application/json',
                        'Access-Control-Allow-Origin' => '*',
                        'Access-Control-Allow-Methods' => 'POST',
                    ],
                    json_encode(['status' => 'error', 'message' => $error])
                );
            }
        );
}

// --- Server Setup ---

$loop = Factory::create();
$server = new HttpServer(function (ServerRequestInterface $request) {
    error_log('[' . date('c') . '] ' . $request->getMethod() . ' ' . $request->getUri());
    return handleRequest($request);
});
$socket = new SocketServer('127.0.0.1:8080', [], $loop);
$server->listen($socket);

echo "Server running at http://127.0.0.1:8080\n";
$loop->run();
