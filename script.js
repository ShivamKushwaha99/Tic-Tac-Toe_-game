let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('#reset');
let newgameBtn = document.querySelector('#new-btn');
let msgcontainer = document.querySelector('.msg-container');
let message = document.querySelector('#message');

let turno = true; //playerx, playero

const winpatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]   
];

const resetGame = () => {
    turno = true;
    enableBoxes();
    msgcontainer.classList.add("hide");
};


boxes.forEach((box) => {
    box.addEventListener("click",() => {
        console.log("clicked");
        if(turno) {   // player 0 turn
            box.innerText = "o";
            turno = false;
        } else {  //player x turn
            box.innerText = "x";
            turno = true;
        }
        box.disabled = true;
        checkWinner();

        
    });
});

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;

    }
};
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";

    }
};

const showWinner = (winner) => {
    message.innerText = `Congratulations! ${winner} is the Winner`;
    msgcontainer.classList.remove('hide');
    disableBoxes();
}

const checkWinner = () => {
    for(pattern of winpatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val &&  pos2Val === pos3Val) {
                console.log("Winner", pos1Val);
                showWinner(pos1Val);
            }
                
        }

    }
};

newgameBtn.addEventListener('click', resetGame);
resetBtn.addEventListener('click', resetGame);
