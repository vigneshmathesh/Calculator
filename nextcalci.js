let display = document.getElementById("display");
let firstnumber = "";
let operator = "";
let secondnumber = "";

function numbers(input) {

    if (input === "+" || input === "-" || input === "*" || input === "/") {

        if (firstnumber === "") return;
        if (operator !== "") return;

        operator = input;
        display.value += input;
    } 
    else {
       
        if (operator === "") {
            firstnumber += input;
        } else {
            secondnumber += input;
        }

        display.value += input;
    }
}
function calculation() {

    let num1 = Number(firstnumber);
    let num2 = Number(secondnumber);
    let total;


    if (operator === "+") total = num1 + num2;
    else if (operator === "-") total = num1 - num2;
    else if (operator === "*") total = num1 * num2;
    else if (operator === "/") total = num1 / num2;
    else return;
    
    if (operator === "/" && num2 === 0) {
        display.value = "Not divided by zero";
        return;}
 display.value = total;
    
   firstnumber = total.toString();
    operator = "";
    secondnumber = "";
 
}
 function cleardisplay() {
    display.value = "";
    firstnumber  = "";
    operator = "";
    secondnumber = "";
}
function backspace() {
    display.value = display.value.slice(0, -1);
}