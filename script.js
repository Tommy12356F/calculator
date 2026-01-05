let firstNumber = null;
let operator = null;
let shouldResetDisplay = false;


const operatorButtons = document.querySelectorAll(".operator");

operatorButtons.forEach(button => {
  button.addEventListener("click", () => {

    firstNumber = display.textContent;
    operator = button.textContent;
    shouldResetDisplay = true;

  });
});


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

let display = document.getElementById("display")
const numberButtons = document.querySelectorAll(".number");



operatorButtons.forEach(button => {
  button.addEventListener("click", () => {

    firstNumber = display.textContent;
    operator = button.textContent;
    shouldResetDisplay = true;

    console.log(firstNumber, operator);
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



console.log(operate("+",3,0))

