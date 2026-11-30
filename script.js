let form = document.getElementById("reg_form");

// ---------- функции проверки (возвращают текст ошибки или пустую строку) ----------

function checkFullname(value) {
    if (value == "") return "Заполните поле";
    if (!/^[A-Za-zА-Яа-яЁё-]+(\s+[A-Za-zА-Яа-яЁё-]+){1,2}$/.test(value)) {
        return "Введите ФИО: фамилия и имя (отчество по желанию), только буквы";
    }
    return "";
}

function checkBirthdate(value) {
    if (value == "") return "Укажите дату рождения";
    let birth = new Date(value);
    let today = new Date();
    if (birth > today) return "Дата рождения не может быть в будущем";

    // считаем возраст
    let age = today.getFullYear() - birth.getFullYear();
    let m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m == 0 && today.getDate() < birth.getDate())) age--;

    if (age < 16 || age > 100) return "Возраст абитуриента должен быть от 16 до 100 лет";
    return "";
}

function checkEmail(value) {
    if (value == "") return "Заполните поле";
    if (!/^[A-Za-z0-9._-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/.test(value)) {
        return "Введите корректную почту, например example@mail.ru";
    }
    return "";
}

function checkPhone(value) {
    if (value == "") return "Заполните поле";
    // убираем пробелы, скобки и дефисы
    let phone = value.replace(/[\s()-]/g, "");
    if (!/^(\+7|8)\d{10}$/.test(phone)) return "Введите телефон в формате +7 (999) 123-45-67";
    return "";
}

function checkSchool(value) {
    if (value == "") return "Заполните поле";
    if (value.length < 3) return "Название слишком короткое";
    return "";
}

function checkFaculty(value) {
    if (value == "") return "Выберите направление подготовки";
    return "";
}

function checkScore(value) {
    if (value == "") return "Заполните поле";
    if (!/^\d+$/.test(value)) return "Введите целое число";
    if (Number(value) > 400) return "Сумма баллов должна быть от 0 до 400";
    return "";
}

// файл не обязателен, но если выбран - проверяем тип и размер
function checkDocuments(input) {
    if (input.files.length == 0) return "";
    let file = input.files[0];
    let ext = file.name.split(".").pop().toLowerCase();
    if (!["pdf", "jpg", "png"].includes(ext)) return "Допустимы файлы: pdf, jpg, png";
    if (file.size > 5 * 1024 * 1024) return "Файл больше 5 МБ";
    return "";
}

// поле не обязательно, но если заполнено - не длиннее 500 символов
function checkComment(value) {
    if (value.length > 500) return "Слишком длинный текст (максимум 500 символов)";
    return "";
}

// ---------- вывод ошибок ----------

function showError(field, text) {
    let span = document.createElement("span");
    span.className = "error-text";
    span.innerText = text;
    field.classList.add("error");
    field.insertAdjacentElement("afterend", span);
}

function clearErrors() {
    document.querySelectorAll(".error-text").forEach(function(span) {
        span.remove();
    });
    document.querySelectorAll(".error").forEach(function(field) {
        field.classList.remove("error");
    });
}

// добавляет строку "Название: значение" в блок результата
function addLine(div, label, value) {
    let span = document.createElement("span");
    span.innerText = label + ": " + value;
    div.appendChild(span);
    div.appendChild(document.createElement("br"));
}

// ---------- отправка формы ----------

form.addEventListener("submit", function(event) {
    event.preventDefault(); // не даём браузеру отправить форму

    clearErrors();

    let resultDiv = document.getElementById("result");
    resultDiv.innerHTML = "";
    resultDiv.classList.remove("show");

    let fullname = document.getElementById("fullname");
    let birthdate = document.getElementById("birthdate");
    let email = document.getElementById("email");
    let phone = document.getElementById("phone");
    let school = document.getElementById("school");
    let faculty = document.getElementById("faculty");
    let score = document.getElementById("score");
    let documents = document.getElementById("documents");
    let comment = document.getElementById("comment");

    let hasError = false;

    // поле + текст ошибки (пустая строка - ошибки нет)
    let checks = [
        [fullname, checkFullname(fullname.value.trim())],
        [birthdate, checkBirthdate(birthdate.value)],
        [email, checkEmail(email.value.trim())],
        [phone, checkPhone(phone.value.trim())],
        [school, checkSchool(school.value.trim())],
        [faculty, checkFaculty(faculty.value)],
        [score, checkScore(score.value.trim())],
        [documents, checkDocuments(documents)],
        [comment, checkComment(comment.value.trim())]
    ];

    checks.forEach(function(item) {
        if (item[1] != "") {
            showError(item[0], item[1]);
            hasError = true;
        }
    });

    // если есть ошибки - переходим к первому полю с ошибкой
    if (hasError) {
        document.querySelector(".error").focus();
        return;
    }

    // ошибок нет - выводим данные
    let title = document.createElement("h2");
    title.innerText = "Заявка принята";
    resultDiv.appendChild(title);

    let gender = document.querySelector("input[name='gender']:checked").value == "male" ? "Мужской" : "Женский";
    let birth = birthdate.value.split("-").reverse().join(".");
    let facultyName = faculty.options[faculty.selectedIndex].text;

    addLine(resultDiv, "ФИО", fullname.value.trim());
    addLine(resultDiv, "Дата рождения", birth);
    addLine(resultDiv, "Почта", email.value.trim());
    addLine(resultDiv, "Телефон", phone.value.trim());
    addLine(resultDiv, "Пол", gender);
    addLine(resultDiv, "Учебное заведение", school.value.trim());
    addLine(resultDiv, "Направление", facultyName);
    addLine(resultDiv, "Баллы ЕГЭ", score.value.trim());
    addLine(resultDiv, "Документы", documents.files.length ? documents.files[0].name : "не приложены");
    addLine(resultDiv, "Достижения", comment.value.trim() == "" ? "не указаны" : comment.value.trim());

    resultDiv.classList.add("show");

    form.reset(); // очищаем поля формы
});
