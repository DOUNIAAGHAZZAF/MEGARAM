<?php
use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Http\Message\ResponseInterface as Response;

require_once __DIR__ . '/../models/Reservation.php';

class ReservationController
{
    public function create(Request $request, Response $response)
    {
        $data = json_decode($request->getBody()->getContents(), true);

        if (
            empty($data['id_film']) ||
            empty($data['id_user'])
        ) {
            $response->getBody()->write(
                json_encode([
                    'error' => 'Données manquantes'
                ])
            );

            return $response
                ->withHeader('Content-Type', 'application/json')
                ->withStatus(400);
        }

        $reservation = Reservation::create($data);

        $response->getBody()->write(
            json_encode($reservation)
        );

        return $response
            ->withHeader('Content-Type', 'application/json')
            ->withStatus(201);
    }

    public function getAll(Request $request, Response $response)
    {
        $response->getBody()->write(
            json_encode(Reservation::getAll())
        );

        return $response
            ->withHeader('Content-Type', 'application/json');
    }
}