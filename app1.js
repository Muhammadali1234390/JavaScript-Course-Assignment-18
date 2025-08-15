let screen = document.querySelector(".screen")
let currentValue = ""
let newCalc = false 

function displayNumber() {
    let value = event.target.textContent


    if (newCalc && !isNaN(value)) {
        currentValue = ""
        newCalc = false
    }

    if (value === "=") {
        try {
            currentValue = eval(currentValue.replace(/×/g, "*").replace(/÷/g, "/"))
            screen.textContent = currentValue
            newCalc = true
        } catch {
            screen.textContent = "Error"
            currentValue = ""
        }
    } else {
        currentValue += value
        screen.textContent = currentValue
    }
}

function divide() {
    currentValue += "÷"
    screen.textContent = currentValue
}

function multiply() {
    currentValue += "×"
    screen.textContent = currentValue
}

function subtract() {
    currentValue += "-"
    screen.textContent = currentValue
}

function addition() {
    currentValue += "+"
    screen.textContent = currentValue
}

function clearScreen() {
    screen.textContent = ''
    currentValue = ""
    newCalc = false
}
