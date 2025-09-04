let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let gg = document.querySelector(".title");
let gg1 = document.createElement("h1");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let player1 = prompt("Enter name of player 1: ");
let player2 = prompt("Enter name of player 2: ");

let turnO = true;

alert(`${player1} will play first as O`);
gg.after(gg1);
gg1.innerText = `${player1}`;

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
    player1 = prompt("Enter name of player 1: ");
    player2 = prompt("Enter name of player 2: ");
    gg.after(gg1);
    gg1.innerText = `${player1}`;
    alert(`${player1} will play first as O`);
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        // console.log("box was clicked!!");
        if(turnO === true) {
            gg.after(gg1);
            gg1.innerText = `${player2}`;
            box.innerText = "O";
            turnO = false;
        } else {
            gg.after(gg1);
            gg1.innerText = `${player1}`;
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    });
});

const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
};
const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const showDraw = () => {
    msg.innerText = "It's a Draw! Game Over";
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkDraw = () => {
    let allBoxesFilled = true;
    for(let box of boxes) {
        if(box.innerText === "") {
            allBoxesFilled = false;
            break;
        }
    }
    return allBoxesFilled;
};

const checkWinner = () => {
    for(let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != "") {
            if(pos1 === pos2 && pos2 === pos3) {
                // console.log("Winner", pos1);
                showWinner(pos1);
            }
        }
    }
    if(checkDraw()) {
        showDraw();
    }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);