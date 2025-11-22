const grid = document.querySelector(".crossword-grid");
const acrossClues = document.querySelector(".across-clues ul");
const downClues = document.querySelector(".down-clues ul");
const resetButton = document.querySelector(".reset-btn");

let userInput = [];

const createGrid = () => {
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            const cell = document.createElement("input");
            cell.setAttribute("maxlength", 1);
            cell.dataset.row = i;
            cell.dataset.col = j;
            grid.appendChild(cell);
        }
    }
};

const populateClues = () => {
    crosswordData.forEach((entry) => {
        const listItem = document.createElement("li");
        listItem.innerText = `${entry.clue}`;
        if (entry.direction === "across") {
            acrossClues.appendChild(listItem);
        } else {
            downClues.appendChild(listItem);
        }
    });
};

const resetPuzzle = () => {
    document.querySelectorAll(".crossword-grid input").forEach((input) => {
        input.value = "";
    });
};

resetButton.addEventListener("click", resetPuzzle);
createGrid();
populateClues();
