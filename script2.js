let guess = Math.floor(Math.random() * 100);
let display = document.getElementById("text");
let attempts = 0;

function enter(){
    let guessedNumber = Number(document.getElementById("Number").value);
    

    for(let i = 0; i < 20; i++){
        if(guessedNumber < guess){
           display.textContent = "The number is too low" 
        }
        else if(guessedNumber > guess){
            display.textContent = "The number is too high"
        }
        else if(guessedNumber === guess){
            display.textContent = `You got the number! it is ${guess}`;
        }
        else{
            display.textContent =  "Enter a valid number"
        }
    }
}

console.log(guess)


