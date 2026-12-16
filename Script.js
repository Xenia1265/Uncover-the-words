const wordsToGuess = ["tree", "sunset", "deciduous forest", "coastline", "horizon", "bird of prey", "seaside", "solar eclipse", "grove", "shrubbery"];
function shuffleWords(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}
shuffleWords(wordsToGuess);

const game = { currentWord: "", solution: "", puzz: [], total: 0 };
const score = document.querySelector(".score");
const puzzle = document.querySelector(".puzzle");
const letters = document.querySelector(".letters");
const button = document.querySelector("button");
const info = document.querySelector(".info");

button.addEventListener("click", startGame);
document.addEventListener("keydown", (e) => {
    const isButtonVisible = window.getComputedStyle(button).display !== "none";
    if (isButtonVisible) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            startGame();
        }
        return;
    }
    const pressedKey = e.key.toUpperCase();
    const isLetterInWord = game.solution.some(
        char => char.toUpperCase() === pressedKey
    );
    if (/^[A-Z]$/.test(pressedKey) && isLetterInWord) {
        const activeBoxes = document.querySelectorAll(".letters .box");
        activeBoxes.forEach((box) => {
            if (box.textContent === pressedKey) {
                box.click();
            }
        });
    }
});

function startGame() {
    if (wordsToGuess.length > 0) {
        button.style.display = "none";
        info.style.display = "block";
        game.total = 0;
        game.puzz = [];
        game.currentWord = wordsToGuess.shift();
        game.solution = game.currentWord.split("");
        builder();
    }
    else {
        score.textContent = "All words are found.";
        info.style.display = "none";
        button.style.display = "none";
    }
}

function createElements(elType, parentEle, output, cla) {
    const temp = document.createElement(elType);
    temp.classList.add(cla);
    parentEle.append(temp);
    temp.textContent = output;
    return temp;
}

function updateScore() {
    score.textContent = `Letters left : ${game.total}`;
    if (game.total <= 0) {
        score.textContent = "Well done!";
        button.style.display = "inline-block";
        button.textContent = "Next";
    }
}

function builder() {
    letters.innerHTML = "";
    puzzle.innerHTML = "";
    game.solution.forEach((left) => {
        let div = createElements ("div", puzzle, "-", "boxE");
        if (left == " ") {
            div.style.borderColor = "white";
            div.textContent = " ";
            } else {
            game.total++;
        }
        game.puzz.push(div);
        updateScore();
    });
    for (let i = 0; i < 26; i++) {
        let temp = String.fromCharCode(i+65);
        let div = createElements ("div", letters, temp, "box");
        function checker(e) {
            div.style.backgroundColor = "#ddd";
            div.classList.remove("box");
            div.classList.add("boxD");
            div.removeEventListener ("click", checker);
            (function (letter) {
                game.solution.forEach ((ele, index) => {
                    if (ele.toUpperCase() == letter) {
                        game.puzz[index].textContent = letter;
                        game.total--;
                        updateScore();
                    }
                });
            }) (temp);
        }
        div.addEventListener ("click", checker);
    }
}