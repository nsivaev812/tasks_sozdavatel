<?php

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $num1 = $_POST['num1'];
    $num2 = $_POST['num2'];
    $operation = $_POST['operation'];

    $result = '';

    switch ($operation) {
        case '+':
            $result = $num1 + $num2;
            break;

        case '-':
            $result = $num1 - $num2;
            break;

        case '*':
            $result = $num1 * $num2;
            break;

        case '/':
            if ($num2 == 0) {
                $result = 'Ошибка: деление на ноль!';
            } else {
                $result = $num1 / $num2;
            }
            break;

        default:
            $result = 'Неизвестная операция';
    }

    echo "<div class='result'>Результат: $result</div>";
}
