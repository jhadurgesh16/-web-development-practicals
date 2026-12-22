function calculate(operator) {
  const a = document.getElementById("num1").value;
  const b = document.getElementById("num2").value;
  const output = document.getElementById("result");

  if (a === "" || b === "") {
    output.textContent = "Please enter both numbers";
    return;
  }

  const x = Number(a);
  const y = Number(b);
  let answer;

  if (operator === "+") answer = x + y;
  else if (operator === "-") answer = x - y;
  else if (operator === "*") answer = x * y;
  else if (y === 0) answer = "Cannot divide by zero";
  else answer = x / y;

  output.textContent = "Result: " + answer;
}