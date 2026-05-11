<?php

$deposit = 100000;
$months = 12;
$percent = 10;

function calcDeposit( float $amount, int $months, int $annualPercent)
{

    $monthlyPercent = $annualPercent / 12 / 100;
    $finalAmount = $amount * pow((1 + $monthlyPercent), $months);
    return round($finalAmount, 2);
}

$result = calcDeposit($deposit, $months, $percent);

echo "Сумма по окончанию срока: " . $result . " руб.";
