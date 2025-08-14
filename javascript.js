
let numbers1 = [];
let numbers2 = [];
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
    let num1joined = 0;
    let num2joined = 0;
    if(Array.isArray(num1) && num1.length>0){
        num1joined = parseInt(num1.join(''));
    }else if(Array.isArray(num1) && num1.length==0){
        num1joined = 0;
    }else{
        num1joined = num1;
    }

    num2joined = parseInt(num2.join(''));
    console.log(num1joined);
    console.log(num2joined);
    switch (op) {
        case 'add':
            return add(num1joined,num2joined);
            break;
        case 'substract':
            return substract(num1joined,num2joined);
            break;
        case 'multiply':
            return multiply(num1joined,num2joined);
            break;
        case 'divide':
            return divide(num1joined,num2joined);
            break;        
        default:
            break;
    }
}

function resultToScreen(result) {
   let p = document.getElementById("screenP");
   p.innerText = result;
}

function clearData(){
    numbers1 = [];
    numbers2 = [];
    operator = '';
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

    numbers1 = operate(operator, numbers1, numbers2);
    numbers2=[];
    operator='';
    resultToScreen(numbers1);
    
});

let clear = document.getElementById("clear");
clear.addEventListener("click", () => {
    console.log("clear");
    clearData();
    document.getElementById("screenP").innerText=0;
});

