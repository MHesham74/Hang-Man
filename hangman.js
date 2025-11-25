let gameName = "HangMan";
document.title = gameName;
document.querySelector(".game-name").innerHTML = gameName;

// letters
const  letters = "abcdefjhigklmnopqrstuvwxyz"

let lettersArray = Array.from(letters);

let lettersContainer = document.querySelector(".letters");

lettersArray.forEach(letter =>{
    let span = document.createElement("span");
    let theLetter = document.createTextNode(letter);
    span.appendChild(theLetter);
    span.className = 'letter-box';
    lettersContainer.appendChild(span);
});

const words = {
    programming: ["php", "javascript", "go", "scala", "fortran", "r", "mysql", "python"],
    movies: ["Prestige", "Inception", "Parasite", "Interstellar", "Whiplash", "Memento", "Coco", "Up"],
    people: ["Albert Einstein", "Hitchcock", "Alexander", "Cleopatra", "Mahatma Ghandi"],
    countries: ["Syria", "Palestine", "Yemen", "Egypt", "Bahrain", "Qatar"]
};

let allKeys = Object.keys(words);

let randomPropNumber = Math.floor(Math.random() * allKeys.length);
let randomPropName = allKeys[randomPropNumber];
let randomPropValue = words[randomPropName];

let randomValueNumber = Math.floor(Math.random() * randomPropValue.length);
let randomValueWord = randomPropValue[randomValueNumber];


const category = document.querySelector(".category span");
category.innerHTML = randomPropName;


let letterGuessContainer = document.querySelector(".letters-guess");

let lettersAndSpace = Array.from(randomValueWord);

lettersAndSpace.forEach(letter =>{
    let emptySpan = document.createElement("span");
    if(letter == ' '){
        emptySpan.className = 'has-space';
    }
    letterGuessContainer.appendChild(emptySpan);
});

let guessSpans = document.querySelectorAll(".letters-guess span");

let wrongAttempts = 0;

let theDraw = document.querySelector(".hangman-draw");


document.addEventListener("click",(e)=>{
    let theStatus = false;
    if(e.target.className === "letter-box"){
        e.target.classList.add("clicked");

        let theClickedLetter = e.target.innerHTML.toLowerCase();
        let theChosenword = Array.from(randomValueWord.toLowerCase());

        theChosenword.forEach((wordLetter , WordIndex) =>{
            if(theClickedLetter == wordLetter){
                theStatus = true;
                guessSpans.forEach((span,spanIndex)=>{
                    if(WordIndex === spanIndex){
                        span.innerHTML = theClickedLetter;
                    }
                });
            }
        });
        
        if(theStatus!==true){
            wrongAttempts++;
            
            theDraw.classList.add(`wrong-${wrongAttempts}`);

            document.getElementById("fail").play();

            if(wrongAttempts === 8){
                endGameLose();
                lettersContainer.classList.add("finished");
            }
        }else{
            document.getElementById("success").play();
            let spansIsFull = Array.from(guessSpans).every((span)=> span.innerHTML!='');
            if(spansIsFull){
                endGameSuccess(wrongAttempts);
            }
        }
    }
});

function endGameLose() {
  let div = document.createElement("div");
  let divText = document.createTextNode(`Game Over, The Word Is ${randomValueWord}`);
  div.appendChild(divText);
  div.className = 'popup';
  document.body.appendChild(div);
}
function endGameSuccess(wrongAttempts){
let div = document.createElement("div");
  let divText = document.createTextNode(`You Win, Number Of Wrong Attemps is ${wrongAttempts}`);
  div.appendChild(divText);
  div.className = 'popup';
  document.body.appendChild(div);
}