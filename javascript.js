let number1 = 0;
let number2 = 0;
let operator = '';

function add(num1, num2){
    return num1 + num2;
}

function substract(num1, num2){
    return num1 - num2;
}

function multiply(num1, num2){
    return num1 * num2;
}

function divide(num1, num2){
    return num1 / num2;
}

function operate(op, num1, num2){
    switch (op) {
        case '+':
            add(num1,num2);
            break;
        case '-':
            substract(num1,num2);
            break;
        case '*':
            multiply(num1,num2);
            break;
        case '/':
            divide(num1,num2);
            break;        
        default:
            break;
    }
}

function floorSqrt(n) {
    
    // start iteration from 1 until the 
    // square of a number exceeds n
    let res = 1;
    while (res * res <= n) {
        res++;
    }
    
    // return the largest integer whose 
    // square is less than or equal to n
    return res - 1;
}


function createNumberButtons(){
    for (let index = 1; index <= 9; index++) {
        let button = document.createElement("button");
        button.className = "button";
        button.innerText = index;
        button.style.flex = "1 0 "+(100/(floorSqrt(9)))+"%";
        let buttonDiv = document.getElementById("buttons");
        buttonDiv.appendChild(button);
        
    }
    let button = document.createElement("button");
        button.className = "button";
        button.innerText = "0";
        button.style.flex = "0 0 "+(100/(floorSqrt(9)))+"%";
        let buttonDiv = document.getElementById("buttons2");
        buttonDiv.appendChild(button);
}

