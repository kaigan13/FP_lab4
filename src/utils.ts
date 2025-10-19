// функция высшего порядка (применяет операцию к аргументам)
export const operate =
  (fn: (a: number, b: number) => number) =>
  (a: number, b: number): number =>
    fn(a, b);

// иммутабельное обновление строки состояния
export const updateDisplay = (display: string, value: string): string => display + value;
