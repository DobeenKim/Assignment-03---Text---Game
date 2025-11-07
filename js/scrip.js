const FRUITS = ["BANANA", "PEACH", "GRAPE", "APPLE", "ORANGE", "MANGO"];

let word = FRUITS[Math.floor(Math.random() * FRUITS.length)]; 
let letters = word.split(""); 
let guessedLetters = []; 
let lives = 10; 

while (lives > 0) {

    let display = "";
    for (let i = 0; i < letters.length; i++) {
        if (guessedLetters.includes(letters[i])) {
            display += letters[i]; 
            } else {
                display += "_ "; 
            }
        }


    let guess = prompt("Guess a letter!").toUpperCase();
    if (!guess) continue;


    while (!/^[A-Za-z]+$/.test(guess)) {
        alert("Write only English letters!");
        guess = prompt("Guess a letter!").toUpperCase();
    }



        alert(`Word: ${display} Lives: ${lives}`);
        
    if (letters.includes(guess)) {
        if (!guessedLetters.includes(guess)) {
            guessedLetters.push(guess);
            alert("Correct!");
        } else {
            alert("You already guessed that letter!");
        }
    } else {
        lives--;
        alert(`Wrong! Lives left: ${lives}`);
    }


    if (letters.every(letterBox => guessedLetters.includes(letterBox))) {
    alert(`You won! The word was ${word}`);
    break;
    }
    
    if (lives <= 0) {
        alert(`GAME OVER! The word was ${word}`);
    }
}





