<?php
// ПР 8, задание 3: форма регистрации, обработка на PHP
$errors = [];
$done = false;
$d = ['fio' => '', 'login' => '', 'password' => '', 'birth_date' => ''];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach ($d as $k => $_) $d[$k] = trim($_POST[$k] ?? '');

    // Валидация
    if (!preg_match('/^[\p{L}\-]+(\s+[\p{L}\-]+){1,3}$/u', $d['fio']))
        $errors[] = 'ФИО: введите минимум два слова (только буквы).';
    if (!preg_match('/^[A-Za-z0-9_]{3,30}$/', $d['login']))
        $errors[] = 'Логин: 3–30 символов (латиница, цифры, _).';
    if (mb_strlen($d['password']) < 6)
        $errors[] = 'Пароль должен быть не короче 6 символов.';
    $dt = DateTime::createFromFormat('Y-m-d', $d['birth_date']);
    if (!$dt || $dt->format('Y-m-d') !== $d['birth_date'] || $dt > new DateTime())
        $errors[] = 'Некорректная дата рождения.';

    if (!$errors) $done = true;
}

function e($s) { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Регистрация</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
<div class="container">
    <h1>Регистрация пользователя</h1>
    <div class="nav"><a href="index.php">← На главную</a></div>

<?php if ($done):
    $age = (new DateTime($d['birth_date']))->diff(new DateTime())->y; ?>
    <div class="card">
        <h2>Регистрация прошла успешно</h2>
        <div class="result">Добро пожаловать, <?= e($d['fio']) ?>!</div>
        <p><b>Логин:</b> <?= e($d['login']) ?></p>
        <p><b>Дата рождения:</b> <?= e(date('d.m.Y', strtotime($d['birth_date']))) ?> (<?= $age ?> лет)</p>
        <p><b>Хеш пароля:</b> <small><?= e(password_hash($d['password'], PASSWORD_DEFAULT)) ?></small></p>
        <a class="btn" href="register.php">Зарегистрировать ещё</a>
    </div>
<?php else: ?>
    <div class="card">
        <h2>Заполните форму</h2>
        <?php foreach ($errors as $er): ?><div class="error"><?= e($er) ?></div><?php endforeach; ?>
        <form method="post">
            <label>ФИО <input name="fio" value="<?= e($d['fio']) ?>" placeholder="Иванов Иван Иванович" required></label>
            <label>Логин <input name="login" value="<?= e($d['login']) ?>" required></label>
            <label>Пароль <input type="password" name="password" required></label>
            <label>Дата рождения <input type="date" name="birth_date" value="<?= e($d['birth_date']) ?>" required></label>
            <button type="submit">Зарегистрироваться</button>
        </form>
    </div>
<?php endif; ?>
</div>
</body>
</html>
