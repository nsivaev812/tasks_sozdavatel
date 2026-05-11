<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Task 3.3</title>
    <link rel="stylesheet" href="./style/main.css">
</head>
<body>

<h2>Task 3.3</h2>

<form method="post">
    <input type="number" step="any" name="num1" placeholder="Первое число" required>

    <select name="operation">
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
    </select>

    <input type="number" step="any" name="num2" placeholder="Второе число" required>

    <button type="submit">=</button>
</form>

<?php include("calc.php"); ?>

</body>
</html>