// src/utils.ts
// Функция высшего порядка — применяет операцию к аргументам
export var operate = function (fn) {
    return function (a, b) {
        return fn(a, b);
    };
};
// Иммутабельное обновление строки состояния
export var updateDisplay = function (display, value) { return display + value; };
