// функция высшего порядка (применяет операцию к аргументам)
export const operate = (fn) => (a, b) => fn(a, b);
// иммутабельное обновление строки состояния
export const updateDisplay = (display, value) => display + value;
