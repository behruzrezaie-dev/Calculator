const display = document.getElementById("display");
const operation = document.getElementById("operation");

let currentInput = "";

function appendToDisplay(value) {
  currentInput += value;

  operation.value = currentInput.replace(/\*/g, "×").replace(/\//g, "÷");

  try {
    display.value = currentInput ? eval(currentInput) : "";
  } catch {
    display.value = "";
  }
}

function clearDisplay() {
  currentInput = "";
  display.value = "";
  operation.value = "";
}

function calculate() {
  try {
    const result = eval(currentInput);
    display.value = result;
    operation.value = "";
    currentInput = result.toString();
  } catch {
    display.value = "Error";
  }
}

function toggleSign() {
  if (!currentInput) return;

  currentInput = (eval(currentInput) * -1).toString();
  display.value = currentInput;
  operation.value = "";
}

function percentage() {
  if (!currentInput) return;

  currentInput = (eval(currentInput) / 100).toString();
  display.value = currentInput;
  operation.value = "";
}
