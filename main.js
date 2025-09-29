const calculationDisplay = document.getElementById('calculation');
const resultDisplay = document.getElementById('result');
const buttons = document.querySelectorAll('button'); // 버튼에 일치하는 요소 반환 Nodelist 라는 객체

let calculation = "";
let result = "";

document.addEventListener('keydown', (event) => {
    let key = event.key;

    if(/[0-9+\-*/.=]|Enter|Backspace|Escape/.test(key)){
        if (key === 'Enter' || key === '=') {
            key = '=';
        } else if (key === 'Backspace') {
            key = '<';
        } else if (key === '*') {
            key = 'x'; 
        } else if (key === '/') {
            key = '÷'; 
        } else if (key === 'Escape') {
            key = 'AC';
        }
        
        processInput(key);
    }
}) 

function processInput(value){
    if (value === "x") value = "*";
    if (value === "÷") value = "/";

    if(value === "<"){
        calculation = calculation.slice(0, -1);
        calculationDisplay.value = calculation;
    } else if(value ==="AC"){
        calculation = "";
        result = "";
        calculationDisplay.value = calculation;
        resultDisplay.value = result;
    } else if(value === "="){
        try{
            //result = eval(calculation);
            resultDisplay.value = Number(result).toLocaleString();
        } catch {
            resultDisplay.value = "ERROR";
        }
    } else {
        calculation += value;
    }

    let displayText = calculation.replace(/([+\-*/])/g, ' $1 ');
    displayText = displayText.replace(/\d+/g, match => Number(match).toLocaleString());

    calculationDisplay.value = displayText;    
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        processInput(value);
    })
})