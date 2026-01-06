let firstNumber = null;
let operator = null;
let shouldResetDisplay = false;


const operatorButtons = document.querySelectorAll(".operator");
let display = document.getElementById("display")
const numberButtons = document.querySelectorAll(".number");
const equalsButton = document.getElementById("equals");





function add (a,b){
    return a+b
}

function subtract(a,b){
    return a-b
}

function multiply(a,b){
    return a*b
}

function divide(a,b){
    if (b==0){
        return "Nigg stop"
    }else{
        return a/b
    }
}

function operate(o,x,y){
    if (o=="+"){
        return add(x,y)
    }
    else if(o=="-"){
        return subtract(x,y)
    }
    else if (o=="*"){
        return multiply(x,y)
    }
    else{
        return divide(x,y)
    }
}





operatorButtons.forEach(button => {
  button.addEventListener("click", () => {

    // Case 1: chaining
    if (
      firstNumber !== null &&
      operator !== null &&
      !isNaN(display.textContent)
    ) {
      const result = operate(
        operator,
        Number(firstNumber),
        Number(display.textContent)
      );

      firstNumber = result;
      display.textContent = result; // show result FIRST
    } 
    // Case 2: first operator press
    else if (!isNaN(display.textContent)) {
      firstNumber = display.textContent;
    }

    // Now safely set operator
    operator = button.textContent;
    display.textContent = operator;

    shouldResetDisplay = true;
  });
});



numberButtons.forEach(button => {
  button.addEventListener("click", () => {

    if (display.textContent === "0" || shouldResetDisplay) {
      display.textContent = button.textContent;
      shouldResetDisplay = false;
    } else {
      display.textContent += button.textContent;
    }

  });
});


equalsButton.addEventListener("click", () => {

  // Guard clauses: invalid states
  if (firstNumber === null || operator === null) return;
  if (isNaN(display.textContent)) return;

  const secondNumber = display.textContent;

  const result = operate(operator, Number(firstNumber), Number(secondNumber));

  display.textContent = result;

  // Prepare for next input
  firstNumber = result;
  operator = null;
  shouldResetDisplay = true;
});

const clearButton = document.querySelector(".clear");

clearButton.addEventListener("click", () => {
  display.textContent = "0";
  firstNumber = null;
  operator = null;
  shouldResetDisplay = false;
});




console.log(operate("+",3,0))

