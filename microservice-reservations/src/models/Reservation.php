<?php

class Reservation
{
    public static $reservations = [];

    public static function create($data)
    {
        $reservation = [
            'id' => uniqid(),
            'id_film' => $data['id_film'],
            'id_user' => $data['id_user'],
            'created_at' => date('Y-m-d H:i:s')
        ];

        self::$reservations[] = $reservation;

        return $reservation;
    }

    public static function getAll()
    {
        return self::$reservations;
    }
}