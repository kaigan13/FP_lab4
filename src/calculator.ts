// чистые функции
export const add = (a: number, b: number): number => a + b;
export const subtract = (a: number, b: number): number => a - b;
export const multiply = (a: number, b: number): number => a * b;
export const divide = (a: number, b: number): number => (b !== 0 ? a / b : NaN);
export const power = (a: number, b: number): number => Math.pow(a, b);
export const sqrt = (a: number): number => (a >= 0 ? Math.sqrt(a) : NaN);
