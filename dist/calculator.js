// чистые функции
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export const multiply = (a, b) => a * b;
export const divide = (a, b) => (b !== 0 ? a / b : NaN);
export const power = (a, b) => Math.pow(a, b);
export const sqrt = (a) => (a >= 0 ? Math.sqrt(a) : NaN);
