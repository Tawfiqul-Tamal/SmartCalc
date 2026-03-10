const display = document.getElementById('display');
const themeSwitch = document.getElementById('themeSwitch');
const historyList = document.getElementById('historyList');

let memory = 0;


themeSwitch.addEventListener('change', () => {
  document.body.classList.toggle('dark');
});


function appendNumber(num) {
  display.value += num;
}


function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}


function calculate(operator) {
  display.value += operator;
}


function memoryClear() { memory = 0; }
function memoryRecall() { display.value += memory; }
function memoryAdd() { memory += parseFloat(display.value) || 0; }
function memorySubtract() { memory -= parseFloat(display.value) || 0; }


function factorial() {
  try {
    let num = parseFloat(display.value);
    if (num < 0 || !Number.isInteger(num)) throw "Error";
    let result = 1;
    for (let i = 1; i <= num; i++) result *= i;
    display.value = result;
    addHistory(num + "!" + " = " + result);
  } catch {
    display.value = 'Error';
  }
}


function computeResult() {
  try {
    let expr = display.value;

    expr = expr.replace(/\^/g, '**');
    expr = expr.replace(/%/g, '*0.01');

    
    expr = expr.replace(/sin\(/g, 'Math.sin(Math.PI/180*');
    expr = expr.replace(/cos\(/g, 'Math.cos(Math.PI/180*');
    expr = expr.replace(/tan\(/g, 'Math.tan(Math.PI/180*');

    expr = expr.replace(/log\(/g, 'Math.log10(');
    expr = expr.replace(/ln\(/g, 'Math.log(');
    expr = expr.replace(/sqrt\(/g, 'Math.sqrt(');

    let result = eval(expr);
    addHistory(display.value + " = " + result);
    display.value = result;
  } catch {
    display.value = 'Error';
  }
}


function addHistory(text) {
  const li = document.createElement('li');
  li.textContent = text;
  li.addEventListener('click', () => display.value = text.split(' = ')[1]);
  historyList.prepend(li);
}


document.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || ['+', '-', '*', '/', '.', '(', ')'].includes(e.key)) {
    display.value += e.key;
  } else if (e.key === 'Enter') {
    computeResult();
  } else if (e.key === 'Backspace') {
    deleteLast();
  } else if (e.key === 'c' || e.key === 'C') {
    clearDisplay();
  }
});