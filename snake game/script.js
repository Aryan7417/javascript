//game constants 
const inputDir = { x: 0, y: 0 };
const foodSound = new Audio('eadtMusic.mp3');
const gameOver = new Audio('gamdeover.mp3');
const music = new Audio('bgmusdic.mp3');
const move = new Audio('modve.mp3');
let speed =5;
let score = 0;
let lastPaintTime = 0;
let snakeArr = [
    { x: 13, y: 15 }
]

food = { x: 6, y: 7 }

//game Function

function main(ctime) {
    window.requestAnimationFrame(main);
    if ((ctime - lastPaintTime) / 1000 < 1 / speed) {
        return;

    }
    lastPaintTime = ctime;
    gameEnginee();

}


function isCollide(snake) {
    //if bumb in your self
    for (let i = 1; i < snakeArr.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) {
            return true;
        }
    }
    //if to bumb into u wall
    if (snake[0].x >= 18 || snake[0].x <= 0 || snake[0].y >= 18 || snake[0].y <= 0) {
        return true;
    }


}


function gameEnginee() {
    //part1 updating snake and food

    if (isCollide(snakeArr)) {
        gameOver.play();
        inputDir = { x: 0, y: 0 };
        alert("game Over .Press any key to play again!!");
        snakeArr = [{ x: 13, y: 15 }]
        score = 0;
        //music.play()
    }

    //if you have eaten the food , increment the score and regenerate the food
    if (snakeArr[0].y === food.y && snakeArr[0].x === food.x) {
        //foodSound.play();
        score+=1;
        scorebox.innerHTML='Score:'+score;
        snakeArr.unshift({ x: snakeArr[0].x + inputDir.x, y: snakeArr[0].y + inputDir.y });
        let a = 2;
        let b = 16;
        food = { x: Math.round(a + (b - a) * Math.random()), y: Math.round(a + (b - a) * Math.random()) }
        //music.play();
    }


    //moving the snake 
    for (let i = snakeArr.length - 2; i >= 0; i--) {
        //const element=array[i]
        snakeArr[i + 1] = { ...snakeArr[i] };
    }


    snakeArr[0].x += inputDir.x
    snakeArr[0].y += inputDir.y




    //part 2 diplay the snake and food
    // display the snake
    board.innerHTML = ""
    snakeArr.forEach((e, index) => {
        snakeElement = document.createElement("div")
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;
        //snakeElement.classList.add('snake');
        if (index === 0) {
            snakeElement.classList.add('head')
        }
        else {
            snakeElement.classList.add('snake')
        }
        board.appendChild(snakeElement)

    })
    //display the food

    foodElement = document.createElement("div")
    foodElement.style.gridRowStart = food.y;
    foodElement.style.gridColumnStart = food.x;
    foodElement.classList.add('food')
    board.appendChild(foodElement)

}







//main logioc start here
window.requestAnimationFrame(main);
window.addEventListener('keydown', e => {

    inputDirection = { x: 0, y: 1 }  //start the game
    //move.play();
    switch (e.key) {
        case "ArrowUp":
            console.log('ArrowUp')

            inputDir.x = 0;
            inputDir.y = -1;

            break;

        case "ArrowDown":
            console.log('ArrowDown')

            inputDir.x = 0;
            inputDir.y = 1;
            break;

        case "ArrowLeft":
            console.log('ArrowLeft')

            inputDir.x = -1;
            inputDir.y = 0;
            break;

        case "ArrowRight":
            console.log('ArrowRight')

            inputDir.x = 1;
            inputDir.y = 0;
            break;

        default:
            break;
    }

})








