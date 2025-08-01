/*-------------------------------- Constants --------------------------------*/
const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display');

/*-------------------------------- Variables --------------------------------*/
let calcDisplay = '';
let firstNumber = '';
let secondNumber = '';
let operator = '';

/*----------------------------- Event Listeners -----------------------------*/

calculator.addEventListener('click', (event) => {
  // This log is for testing purposes to verify we're getting the correct value
  // You have to click a button to see this log

  const target = event.target; //read the clicked button

  if(!target.classList.contains('button'))return; // only to reply to the buttons

  const value = target.innerText;   // link the target to a variable if there is next number or not 

  // if the value equals c it should clear all the numbers and operators as well as the display 
  // display the value zero and return
  if(value === 'C'){
    firstNumber = '';
    secondNumber = '';
    operator = '';
    calcDisplay = '';
    display.innerText = '0';
    return;
  }

  // check if the value is a number add it to the first or second number string 
  // display the value on the display screen
  if (target.classList.contains('number')) {  

    if(operator){
        secondNumber += value
        display.innerText = secondNumber;

    } else {
        firstNumber += value;
        display.innerText = firstNumber;

    }

  } 
  
  //check if the value is an operator, if the first value is there and the second isn't there it is an operator
  if(event.target.classList.contains('operator')){
    if(firstNumber && !secondNumber){
        operator = value;
        display.innerText = value;
        } 
     return;
    }
  
    // if the value is equal 
    // it should have first value operator and second value
    // convert the number strings into numbers 
    // check the operator and upon that make the calculation
    // display the result using the first number string and clear the rest
   if( value === '=') {
     if(firstNumber && secondNumber && operator){

        secondNumber = parseInt(secondNumber);
        firstNumber = parseInt(firstNumber);

        switch(operator){
            case '+':
                calcDisplay = firstNumber + secondNumber;
                break;
            case '*':
                calcDisplay = firstNumber * secondNumber;
            case '-':
                calcDisplay = firstNumber - secondNumber;
                break;
            case '/':
                calcDisplay = firstNumber / secondNumber;
        }
        display.innerText = calcDisplay;
        firstNumber = calcDisplay.toString();
        secondNumber = '';
        operator = '';
        }
        return;
     }
        

});
