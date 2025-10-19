import { updateDisplay } from "./utils.js";
import { add, subtract, multiply, divide, power, sqrt } from "./calculator.js";
import { initMusic, showEdward } from "./ui.js";
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
initMusic("music/hoahoa.mp3", 0.2);
let current = "0";
let justCalculated = false;
const MAX_LENGTH = 16;
const formatNumber = (numStr) => {
    const num = parseFloat(numStr);
    if (isNaN(num))
        return "Ошибка";
    if (numStr === "Infinity" || numStr === "-Infinity") {
        return "Деление на ноль невозможно";
    }
    if (Math.abs(num) > 1e18) {
        return "Слишком большое число";
    }
    if (numStr.length > MAX_LENGTH) {
        return num.toExponential(6);
    }
    return numStr;
};
// Эдвард
const updateScreen = (val) => {
    display.value = val;
};
updateScreen(current);
const handleInput = (val) => {
    if (val === "AC") {
        current = "0";
        updateScreen(current);
        return;
    }
    if (justCalculated && !isNaN(parseFloat(val))) {
        current = "0";
        justCalculated = false;
    }
    if (val === "√") {
        const num = parseFloat(current);
        const result = sqrt(num);
        const formatted = formatNumber(result.toString());
        updateScreen(formatted);
        current = formatted.includes("число") || formatted.includes("невозможно") ? "0" : result.toString();
        justCalculated = true;
        return;
    }
    if (val === "x²") {
        const num = parseFloat(current);
        const result = power(num, 2);
        const formatted = formatNumber(result.toString());
        updateScreen(formatted);
        current = formatted.includes("число") || formatted.includes("невозможно") ? "0" : result.toString();
        justCalculated = true;
        return;
    }
    if (val === "=") {
        try {
            // вычисляем результат
            const endsWithOp = /[+\-*/]$/.test(current);
            if (endsWithOp) {
                const op = current.slice(-1);
                const num = parseFloat(current.slice(0, -1)) || 0;
                switch (op) {
                    case "+":
                        current = add(num, num).toString();
                        break;
                    case "-":
                        current = subtract(num, num).toString();
                        break;
                    case "*":
                        current = multiply(num, num).toString();
                        break;
                    case "/":
                        current = divide(num, num).toString();
                        break;
                }
            }
            else {
                current = eval(current).toString();
            }
            // форматируем результат
            const formatted = formatNumber(current);
            // чистая функция обновления дисплея
            updateScreen(formatted);
            // побочный эффект: появление Эдварда и звук
            if (formatted === "17") {
                showEdward("images/edward.png", "music/edward.mp3");
            }
            // проверка на ошибки и обновление состояния
            current = formatted.includes("число") || formatted.includes("невозможно") ? "0" : current;
            justCalculated = true;
        }
        catch (_a) {
            updateScreen("Ошибка");
            current = "0";
        }
        return;
    }
    if (current === "0" && !isNaN(parseFloat(val))) {
        current = val;
        updateScreen(current);
        return;
    }
    if (["+", "-", "*", "/"].includes(val) && current === "0") {
        current = "0" + val;
        updateScreen(current);
        return;
    }
    const digits = current.split(/[^0-9.]/).pop() || "";
    if (digits.length >= MAX_LENGTH && !["+", "-", "*", "/", "√", "x²", "="].includes(val)) {
        return;
    }
    current = updateDisplay(current, val);
    updateScreen(current);
    justCalculated = false;
};
// обработка кликов
buttons.forEach((btn) => {
    btn.addEventListener("click", () => handleInput(btn.textContent));
});
// обработка клавиатуры
document.addEventListener("keydown", (e) => {
    const key = e.key;
    // числа и операторы
    if (/^[0-9+\-*/.]$/.test(key)) {
        e.preventDefault();
        handleInput(key);
    }
    // enter  "="
    if (key === "Enter" || key === "=") {
        e.preventDefault();
        handleInput("=");
    }
    // esc  "AC"
    if (key === "Escape") {
        e.preventDefault();
        handleInput("AC");
    }
    // backspace  удалить последний символ
    if (key === "Backspace") {
        e.preventDefault();
        if (current.length > 1) {
            current = current.slice(0, -1);
        }
        else {
            current = "0";
        }
        updateScreen(current);
    }
    // s  квадрат (x²)
    if (key.toLowerCase() === "s") {
        e.preventDefault();
        handleInput("x²");
    }
    // r  корень (√)
    if (key.toLowerCase() === "r") {
        e.preventDefault();
        handleInput("√");
    }
});
