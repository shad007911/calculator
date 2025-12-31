



let sumEl = document.getElementById("sum-el")
function add() {
       let num1 = Number(document.getElementById("num1-el").value)
let num2 = Number(document.getElementById("num2-el").value)
    let result = num1 + num2
   sumEl.textContent = "Sum: " + result 
}

function substract() {
    let num1 = Number(document.getElementById("num1-el").value)
let num2 = Number(document.getElementById("num2-el").value) 
   let result = num1 - num2
   sumEl.textContent = "Sum: " + result 
}

function divide () { 
    let num1 = Number(document.getElementById("num1-el").value)
let num2 = Number(document.getElementById("num2-el").value) 
    let result = num1 / num2
   sumEl.textContent = "Sum: " + result 
}

function multiply() {
    let num1 = Number(document.getElementById("num1-el").value)
let num2 = Number(document.getElementById("num2-el").value) 
    let result = num1 * num2
   sumEl.textContent = "Sum: " + result 
}