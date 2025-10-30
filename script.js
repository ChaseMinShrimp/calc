const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

// Handle button clicks
buttons.forEach((button) => {
  button.addEventListener("click", () => handleInput(button.textContent));
});

// Handle keyboard input
document.addEventListener("keydown", (e) => {
  const key = e.key;

  // Highlight matching button
  highlightButton(key);

  if (/[0-9+\-*/().]/.test(key)) {
    handleInput(key);
  } else if (key === "Enter" || key === "=") {
    calculate();
  } else if (key === "Backspace") {
    display.value = display.value.slice(0, -1); // delete one char
  } else if (key.toLowerCase() === "c") {
    clearDisplay();
  }
});

function handleInput(value) {
  if (value === "C") {
    clearDisplay();
  } else if (value === "=") {
    calculate();
  } else {
    display.value += value;
  }
}

function calculate() {
  const expr = display.value;

  // Avoid evaluating incomplete equations (like "3+")
  if (/[\+\-\*\/.]$/.test(expr)) {
    return; // do nothing
  }

  try {
    const result = eval(expr);
    if (result !== undefined) display.value = result;
  } catch {
    // Only show error if user actually typed an invalid expression
    if (expr.trim() !== "") display.value = "Error";
  }
}

function clearDisplay() {
  display.value = "";
}

// Button highlight for keyboard feedback
function highlightButton(key) {
  const map = {
    Enter: "=",
    "=": "=",
    Backspace: "C",
    c: "C",
  };

  const targetKey = map[key] || key;
  const button = Array.from(buttons).find((b) => b.textContent === targetKey);

  if (button) {
    button.classList.add("active");
    setTimeout(() => button.classList.remove("active"), 150);
  }
}
