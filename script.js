// script.js — главный скрипт
// Объявляет массив имён и перебирает его, используя функции из lib1.js и lib2.js

var names = ['Julia', 'Anna', 'Jack', 'Maria', 'John', 'Elena', 'james', 'Sergey'];

// Перебираем каждое имя из массива
for (var i = 0; i < names.length; i++) {
    var name = names[i];

    // Проверяем первую букву через функцию из lib1.js
    var isJ = startsWithJ(name);

    // Выводим приветствие через функцию из lib2.js
    printGreeting(name, isJ);
}
