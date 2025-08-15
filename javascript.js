
let numbers1 = [];
let numbers2 = [];
let operator = '';
let numbers = [];
let zero = [0];
let resultDoneBoolean = false;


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
        num1joined = parseFloat(num1.join(''));
    }else if(Array.isArray(num1) && num1.length==0){
        num1joined = 0;
    }else{
        num1joined = num1;
    }

    num2joined = parseFloat(num2.join(''));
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

function isThereADot(array){
    return array.includes(".");   
}

function disableTheDot(boolean){
    document.getElementById("dot").disabled = boolean;
}

function isEmpty(array) {
  return Array.isArray(array) && array.length === 0
}

function resultToScreen(result) {
   let p = document.getElementById("screenP");
   p.innerText = result.join('');
}

function clearData(){
    numbers1 = [];
    numbers2 = [];
    operator = '';
    
}


function backspace(array){
    console.log(array);
    if(array.length != 0){
        array.pop();
    }
    console.log(array);
}

function numberInput(array, target) {
    if(target.id == "backspace"){
        backspace(array);
        if(isEmpty(array)){
                    resultToScreen(zero);
        }else{
                    resultToScreen(array);
                    disableTheDot(isThereADot(array));
        }
    }else{
        array.push(target.innerText);
        resultToScreen(array);
    }
}

function arrayChooser(op, array1, array2, target){
    if(target.id == "dot"){
            disableTheDot(true);
        }
    if(resultDoneBoolean==true && op == ''){
        array1.pop();
        resultDoneBoolean=false;
        numberInput(array1, target);
    }else{    
    if(op == ''){
            numberInput(array1, target);
        }else{
            numberInput(array2, target);
        }
    }
}

function numberInputForKey(array, key) {
    console.log("key inp "+ key);
    if(key == "Backspace"){
                backspace(array);
                if(isEmpty(array)){
                    resultToScreen(zero);
                }else{
                    resultToScreen(array);
                    disableTheDot(isThereADot(array));
                }
            }else{
                array.push(key);
                resultToScreen(array);
            }
}

function arrayChooserForKey(op, array1, array2, key){
    if(key == "."){
            disableTheDot(true);
        }
    if(resultDoneBoolean==true && op == ''){
        console.log("in hurr " + array1);
        array1.pop();
        resultDoneBoolean=false;
        console.log(array1);
        numberInputForKey(array1, key);
    }else{      
        if(op == ''){
            if(isThereADot(array1) && key == "."){
            }else{
                numberInputForKey(array1, key);
            }
        }else{
            if(isThereADot(array2)  && key == "."){
            }else{    
                numberInputForKey(array2, key);
            }
        }
    }
}

function equalsFunc(op, array1, array2){
    let result =[];
    result.push(operate(op, array1, array2));
    clearData();
    resultToScreen(result);
    numbers1.push(result);
    disableTheDot(false);
    resultDoneBoolean=true;

}

let buttonsCont = document.getElementById("buttonsCont");
buttonsCont.addEventListener("click", (event) => {
    if(event.target.tagName == "BUTTON"){
        
        arrayChooser(operator, numbers1, numbers2, event.target)
    }
});

let operators = document.getElementById("operators");
operators.addEventListener("click", (event) => {
    let operatorInClick = '';
    if(event.target.tagName == "BUTTON" && event.target.id != "clear" && event.target.id != "backspace" && event.target.id != "equals"){
        operatorInClick = event.target.id;
        if(operator == '' || numbers2.length === 0){
            operator = operatorInClick;
            disableTheDot(false);
        }else{
            equalsFunc(operator,numbers1,numbers2);
            //operator = operatorInClick;
        }
    }  
});

let equals = document.getElementById("equals");
equals.addEventListener("click", () => {
    equalsFunc(operator,numbers1,numbers2);
    resultDoneBoolean = true;
});

let clear = document.getElementById("clear");
clear.addEventListener("click", () => {
    clearData();
    document.getElementById("screenP").innerText=0;
    disableTheDot(false);
});

document.addEventListener("keydown", (KeyboardEvent) => {
    console.log("KEY: "+KeyboardEvent.key)
    let key = KeyboardEvent.key;
    let newOperator = '';
    switch (key) {
        case '1': case '2': case '3': case '4': case '5': case '6': case '7': case '8': case '9': case '0':
            
        case "Backspace":
            arrayChooserForKey(operator, numbers1, numbers2, key);
            break;
        case "c":
            clearData();
            disableTheDot(false);
            document.getElementById("screenP").innerText=0;
            console.log(numbers1 + ", "+ numbers2+", "+operator);
            break;    
        case "+":
            newOperator = "add";
            if(operator == '' || numbers2.length === 0){
                operator = newOperator;
                disableTheDot(false);
            }else{
                equalsFunc(operator,numbers1,numbers2);
                
            }
            break;
        case "*":
            newOperator = "multiply";
            if(operator == '' || numbers2.length === 0){
                operator = newOperator;
                disableTheDot(false);
            }else{
                equalsFunc(operator,numbers1,numbers2);
                operator = newOperator;
            }
            break;
        case "-":
            newOperator = "substract";
            if(operator == '' || numbers2.length === 0){
                operator = newOperator;
                disableTheDot(false);
            }else{
                equalsFunc(operator,numbers1,numbers2);
                operator = newOperator;
            }
            break;
        case "/":
            newOperator = "divide";
            if(operator == '' || numbers2.length === 0){
                operator = newOperator;
                disableTheDot(false);
            }else{
                equalsFunc(operator,numbers1,numbers2);
                operator = newOperator;
            }
            break;
        case ",":
            arrayChooserForKey(operator, numbers1, numbers2, ".");
            break;
        case "Enter":
            console.log("EQUALS ====");
            equalsFunc(operator, numbers1, numbers2);
            break;                                                    
        default:
            console.log("default");

    }
});



