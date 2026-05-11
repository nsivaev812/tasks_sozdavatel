<?php

function getDates($day, $month)
{
    $months = [
        1 => 'января',
        2 => 'февраля',
        3 => 'марта',
        4 => 'апреля',
        5 => 'мая',
        6 => 'июня',
        7 => 'июля',
        8 => 'августа',
        9 => 'сентября',
        10 => 'октября',
        11 => 'ноября',
        12 => 'декабря'
    ];


    if ($day < 1 || $day > 31 || !isset($months[$month])) {
        return 'Некорректная дата';
    }

    return $day . ' ' . $months[$month];
}

echo getDates(31, 12);
