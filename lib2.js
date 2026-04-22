// lib2.js — библиотека вывода сообщений
// Содержит одну функцию: формирует и выводит приветствие в консоль браузера

function printGreeting(name, isJ) {
    // Выбираем текст в зависимости от флага isJ
    var message = isJ ? 'Goodbye ' : 'Hello ';
    console.log(message + name);
}
