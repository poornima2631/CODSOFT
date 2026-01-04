
const display = document.querySelector('input[name="display"]');

function press(value) {
    let lastChar = display.value.slice(-1);
    let operators = "+-*/%";
    if (operators.includes(value) && operators.includes(lastChar)) return;
    if (value === ".") {
        let parts = display.value.split(/[\+\-\*\/%]/);
        if (parts[parts.length - 1].includes(".")) return;
    }

    display.value += value;
}
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function clearDisplay() {
    display.value = "";
}
document.querySelector(".equal").addEventListener("click", calculate);
