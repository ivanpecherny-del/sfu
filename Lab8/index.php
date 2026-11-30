<?php
// ПР 8. Задания 1 и 2 (форма регистрации — в register.php)

// ---------- ЗАДАНИЕ 1: таблица умножения 0..10 ----------
function multiplicationTable($from = 0, $to = 10) {
    $html = '<table class="table-mult"><tr><th>×</th>';
    for ($j = $from; $j <= $to; $j++) $html .= "<th>$j</th>";
    $html .= '</tr>';
    for ($i = $from; $i <= $to; $i++) {
        $html .= "<tr><td class=\"hd\">$i</td>";
        for ($j = $from; $j <= $to; $j++) $html .= '<td>' . ($i * $j) . '</td>';
        $html .= '</tr>';
    }
    return $html . '</table>';
}

// ---------- ЗАДАНИЕ 2: календарь на месяц ----------
// Если параметры не заданы — выводится текущий месяц
function calendar($month = null, $year = null) {
    $month = $month ?? (int)date('n');
    $year  = $year  ?? (int)date('Y');
    if ($month < 1 || $month > 12 || $year < 1970 || $year > 2100) {
        return '<div class="error">Некорректный месяц или год.</div>';
    }

    // Праздничные дни (формат "месяц-день")
    $holidays = [
        '1-1' => 'Новый год', '1-2' => 'Новогодние каникулы', '1-3' => 'Новогодние каникулы',
        '1-4' => 'Новогодние каникулы', '1-5' => 'Новогодние каникулы', '1-6' => 'Новогодние каникулы',
        '1-7' => 'Рождество', '1-8' => 'Новогодние каникулы',
        '2-23' => 'День защитника Отечества', '3-8' => 'Международный женский день',
        '5-1' => 'Праздник Весны и Труда', '5-9' => 'День Победы',
        '6-12' => 'День России', '11-4' => 'День народного единства',
    ];

    $names = ['', 'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
              'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    $daysInMonth = (int)date('t', mktime(0, 0, 0, $month, 1, $year));
    $startDow    = (int)date('N', mktime(0, 0, 0, $month, 1, $year)); // 1 = пн ... 7 = вс
    $today = date('Y-n-j');

    $html = '<table class="cal"><tr><th colspan="7">' . $names[$month] . ' ' . $year . '</th></tr>';
    $html .= '<tr>';
    foreach (['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'] as $d) $html .= "<th>$d</th>";
    $html .= '</tr><tr>';

    for ($i = 1; $i < $startDow; $i++) $html .= '<td class="empty"></td>';

    $dow = $startDow;
    for ($day = 1; $day <= $daysInMonth; $day++) {
        $classes = [];
        $title = '';
        if (isset($holidays["$month-$day"])) { $classes[] = 'holiday'; $title = $holidays["$month-$day"]; }
        elseif ($dow >= 6)                   { $classes[] = 'weekend'; }
        if ("$year-$month-$day" === $today)  $classes[] = 'today';

        $html .= '<td class="' . implode(' ', $classes) . '"' . ($title ? ' title="' . $title . '"' : '') . ">$day</td>";

        if ($dow == 7 && $day < $daysInMonth) { $html .= '</tr><tr>'; $dow = 1; }
        else $dow++;
    }
    if ($dow != 1) for (; $dow <= 7; $dow++) $html .= '<td class="empty"></td>';

    return $html . '</tr></table>';
}

// Параметры из формы (если не заданы — null)
$m = isset($_GET['month']) && $_GET['month'] !== '' ? (int)$_GET['month'] : null;
$y = isset($_GET['year'])  && $_GET['year']  !== '' ? (int)$_GET['year']  : null;
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Практическая работа 8</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
<div class="container">
    <h1>Практическая работа 8</h1>

    <div class="card">
        <h2>Задание 1. Таблица умножения от 0 до 10</h2>
        <?= multiplicationTable(0, 10) ?>
    </div>

    <div class="card">
        <h2>Задание 2. Календарь на месяц</h2>
        <p>Оставьте поля пустыми — покажется текущий месяц.</p>
        <form method="get" class="inline">
            <label>Месяц (1–12) <input type="number" name="month" min="1" max="12" value="<?= $m ?? '' ?>"></label>
            <label>Год <input type="number" name="year" min="1970" max="2100" value="<?= $y ?? '' ?>"></label>
            <button type="submit">Показать</button>
        </form>
        <p class="legend">
            <span style="background:#fdecea;color:#c0392b">выходной</span>
            <span style="background:#fff3cd;color:#b9770e">праздник</span>
        </p>
        <?= calendar($m, $y) ?>
    </div>

    <div class="card">
        <h2>Задание 3. Регистрация пользователя</h2>
        <p>Форма с обработкой на PHP: ФИО, логин, пароль, дата рождения.</p>
        <a class="btn" href="register.php">Открыть форму</a>
    </div>
</div>
</body>
</html>
