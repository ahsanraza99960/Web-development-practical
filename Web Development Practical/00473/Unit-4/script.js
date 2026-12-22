function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return "Cannot divide by zero";
  return a / b;
}
function calculate(operation) {
  const a = document.getElementById("a").value;
  const b = document.getElementById("b").value;
  const out = document.getElementById("result");
  if (a === "" || b === "") {
    out.textContent = "Please enter both numbers";
    return;
  }
  out.textContent = "Result: " + operation(Number(a), Number(b));
}
const actions = { add: add, sub: subtract, mul: multiply, div: divide };
for (const id in actions) {
  document.getElementById(id).addEventListener("click", () => calculate(actions[id]));
}
