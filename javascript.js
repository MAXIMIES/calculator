function UserInput (op,num1,num2) {
    this.op = op;
    this.num1 = num1;
    this.num2 = num2; 
};
let numbers1 = [];
let numbers2 = [];
let operator = '';

let userInputObject = new UserInput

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
    let num1joined = parseInt(num1.join(''));
    let num2joined = parseInt(num2.join(''));
    //Number(num1joined);
    //Number(num2joined);
    console.log(num1joined);
    console.log(num2joined);
    switch (op) {
        case 'add':
            resultToScreen(add(num1joined,num2joined));
            break;
        case 'substract':
            resultToScreen(substract(num1joined,num2joined));
            break;
        case 'multiply':
            resultToScreen(multiply(num1joined,num2joined));
            break;
        case 'divide':
            resultToScreen(divide(num1joined,num2joined));
            break;        
        default:
            break;
    }
}

function resultToScreen(result) {
   let p = document.getElementById("screenP");
   p.innerText = result;
}

let numbers = [];
let buttonsCont = document.getElementById("buttonsCont");
buttonsCont.addEventListener("click", (event) => {
    if(event.target.tagName == "BUTTON" && event.target.id != "equals"){
        if(operator == ''){
            numbers1.push(event.target.innerText);
            resultToScreen(numbers1.join(''));
        }else{
            numbers2.push(event.target.innerText);
            resultToScreen(numbers2.join(''));
        }
    }
});

let operators = document.getElementById("operators");
operators.addEventListener("click", (event) => {
    
    let operatorInClick = '';
    if(event.target.tagName == "BUTTON" && event.target.id != "clear"){
        operatorInClick = event.target.id;
        console.log(operatorInClick);
        operator = operatorInClick;
    }  
});

let equals = document.getElementById("equals");
equals.addEventListener("click", () => {
    console.log("equals");
    operate(operator, numbers1, numbers2);
    numbers1 = [];
    numbers2 = [];
    operator = '';
});

let clear = document.getElementById("clear");
clear.addEventListener("click", () => {
    console.log("clear");
    numbers1 = [];
    numbers2 = [];
    operator = '';
    document.getElementById("screenP").innerText=0;
});

