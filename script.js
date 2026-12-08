let secretNumber = Math.floor(Math.random() * 100) + 1;
let attemptsUsed = 0;

const Submit = document.getElementById("Submit"); 
const inputbox = document.getElementById("Userguess");
const messageArea = document.getElementById("messageArea");
const attemptsDisplay = document.getElementById("attemptsDisplay");

Submit.addEventListener("click", function() {
    let Userguess = Number(inputbox.value);
    
    attemptsUsed = attemptsUsed + 1;
    attemptsDisplay.textContent = attemptsUsed;

    if (Userguess < secretNumber) {
        messageArea.textContent = "Too low!";
    } 
    else if (Userguess > secretNumber) {
        messageArea.textContent = "Too high!";
    } 
    else {
        messageArea.textContent = "Correct! You got it in " + attemptsUsed + " attempts.";
    }
});