const board = document.querySelector(".board");
const blockHeight = 50
const blockWidth = 50
const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
const blocks = []
let snake = [{x:1,y:3}]
let dir = 'right';
let intervalId = null;
let timerIntervalId = null;
let food = {x: Math.floor(Math.random()*rows), y: Math.floor(Math.random()*cols)}
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartButton = document.querySelector(".btn-restart");
const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

let highScore = localStorage.getItem("highScore") || 0
let score = 0
let time = `00-00`
highScoreElement.innerText = highScore;

startButton.addEventListener("click", () => {
    modal.style.display = "none";

    
    clearInterval(intervalId);
    clearInterval(timerIntervalId);

    intervalId = setInterval(() => {
        render();
    }, 300);


    timerIntervalId = setInterval(() => {
        let [min, sec] = time.split("-").map(Number);

        if (sec == 59) {
            min += 1;
            sec = 0;
        } else {
            sec += 1;
        }

        time = `${min}-${sec}`;
        timeElement.innerText = time;
    }, 1000);
});

for (let row = 0; row < rows; row++){
    for (let col = 0; col < cols; col++){
        const block = document.createElement("div");
    block.classList.add("block")
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
    }
}

restartButton.addEventListener("click", restartGame);

function restartGame(){
    blocks[`${food.x}-${food.y}`].classList.remove("food");

    snake.forEach((segment)=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });

    score = 0;
    time = `00-00`;

    scoreElement.innerText = score;
    timeElement.innerText = time;
    highScoreElement.innerText = highScore;

    modal.style.display="none";

    clearInterval(intervalId);
    clearInterval(timerIntervalId);

    snake = [{x:1, y:3}];
    food = {x: Math.floor(Math.random()*rows), y: Math.floor(Math.random()*cols)};

    
    intervalId = setInterval(()=>{
        render();
    }, 300);

   
    timerIntervalId = setInterval(()=>{
        let [min, sec] = time.split("-").map(Number);

        if (sec == 59) {
            min += 1;
            sec = 0;
        } else {
            sec += 1;
        }

        time = `${min}-${sec}`;
        timeElement.innerText = time;
    }, 1000);
}

function render(){
    let head = null;
    blocks[`${food.x}-${food.y}`].classList.add("food");
    if (dir == 'left'){
        head = {x: snake[0].x, y: snake[0].y-1};
    }
    else if(dir == 'right'){
        head = {x: snake[0].x, y: snake[0].y+1};
    }
    else if(dir == 'down'){
        head = {x: snake[0].x+1, y: snake[0].y};
    }
    else if(dir == 'up'){
        head = {x: snake[0].x-1, y: snake[0].y};
    }


    for (let i = 1; i < snake.length; i++) {
    if (head.x === snake[i].x && head.y === snake[i].y) {
        clearInterval(intervalId);
        clearInterval(timerIntervalId);

        modal.style.display = "flex";
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";
        return;
    }
}

    if (head.x<0 || head.x >= rows || head.y >= cols || head.y < 0){
        clearInterval(intervalId);
        clearInterval(timerIntervalId);
    modal.style.display = "flex";
    startGameModal.style.display = "none";
    gameOverModal.style.display="flex";
        return;
}
    
    if (head.x == food.x && head.y == food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food = {x: Math.floor(Math.random()*rows), y: Math.floor(Math.random()*cols)}
        blocks[`${food.x}-${food.y}`].classList.add("food");
       snake.unshift(head); 
       score += 10;
       scoreElement.innerText = score;
       if (score > highScore){
        highScore = score;
        localStorage.setItem("highScore", highScore.toString());
       }
    }

    snake.forEach((segment)=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    })
    snake.unshift(head);
    snake.pop();
    snake.forEach((segment)=>{
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    })
}

window.addEventListener("keydown", (e) => {
    if (e.key == "ArrowUp" && dir !== 'down') dir = 'up';
    else if (e.key == "ArrowRight" && dir !== 'left') dir = 'right';
    else if (e.key == "ArrowDown" && dir !== 'up') dir = 'down';
    else if (e.key == "ArrowLeft" && dir !== 'right') dir = 'left';
});