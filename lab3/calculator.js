const display = document.getElementById("display");
let num1 = "";
let operator = "";

document.querySelector(".buttons").addEventListener("click", function(e) {
    let value = e.target.textContent;

    if (e.target.tagName !== "BUTTON") return;

    if (value >= "0" && value <= "9") {
        if (display.textContent === "0") display.textContent = value;
        else display.textContent += value;
    }

    else if (value === "C") {
        display.textContent = "0";
        num1 = "";
        operator = "";
    }

    else if (value === "+" || value === "-" || value === "*" || value === "/") {
        num1 = Number(display.textContent);
        operator = value;
        display.textContent = "0";
    }

    else if (value === "=") {
        let num2 = Number(display.textContent);
        let result;

        if (operator === "+") result = num1 + num2;
        else if (operator === "-") result = num1 - num2;
        else if (operator === "*") result = num1 * num2;
        else if (operator === "/") result = num1 / num2;

        display.textContent = result;
    }
});