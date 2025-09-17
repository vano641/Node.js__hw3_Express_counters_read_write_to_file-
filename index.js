// Напишите HTTP сервер на express и реализуйте два обработчика “/” и “/about”, где:

// — На каждой странице реализован счетчик просмотров
// — Значение счетчика необходимо сохранять в файл каждый раз, когда обновляется страница
// — Также значение счетчика должно загружаться из файла, когда запускается обработчик страницы
// — Таким образом счетчик не должен обнуляться каждый раз, когда перезапускается сервер.

// Подсказка:
// Вы можете сохранять файл в формате JOSN,
// где в объекте ключом будет являться URL страницы, а значением количество просмотров страницы

// для запуска => npm init -y => npm install express

const fs = require('fs'); // для чтения и записи фалов
const path = require('path'); // для работы с путями

const express = require('express'); 
const app = express(); // создвем придожение express

// Обнуляемые счетчики при перезапуске сервера
let countHome = 0;
let countAbout = 0;

app.get('/', (req, res) => {
    const pathToFile = path.join(__dirname, 'counters.json'); // путь к файлу для чтения/записи
    const countersData = JSON.parse(fs.readFileSync(pathToFile, 'utf-8')); // считывание
    countersData.countersHome += 1; // переопределяем значение счетчика
    fs.writeFileSync(pathToFile, JSON.stringify(countersData, null, 2)); // перезаписываем значения счетчика в файле

    countHome++;

    res.send(`<h1>Welcome</h1>\n<a href="/about">to about</a>
        \n<p>Счетчик ОБЫЧНЫЙ home: ${countHome}</p>\n<p>Счетчик ПЕРЕЗАПИСЫВАЕМЫЙ home: ${countersData.countersHome}</p>`);
});


app.get('/about', (req, res) => {
    const pathToFile = path.join(__dirname, 'counters.json');
    const countersData = JSON.parse(fs.readFileSync(pathToFile, 'utf-8'));
    countersData.countersAbout += 1;
    fs.writeFileSync(pathToFile, JSON.stringify(countersData, null, 2));

    countAbout++;

    res.send(`<h1>About</h1>\n<a href="/">to home</a>\n<p>Счетчик ОБЫЧНЫЙ about: ${countAbout}</p>
        \n<p>Счетчик ПЕРЕЗАПИСЫВАЕМЫЙ about: ${countersData.countersAbout}</p>`);
});

app.listen(3000);