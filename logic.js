const board = document.querySelector('#board')
const startbutton = document.querySelector('.btn-start')
const restartbutton = document.querySelector('.btn-restart')
const modal = document.querySelector('.modal')
const startGameModal = document.querySelector('.start-game')
const gameRestart = document.querySelector('.game-over')
const scoreval = document.querySelector('.scoreval')
const highscoreval = document.querySelector('.highscoreval')
const timeval = document.querySelector('.timeval')


const blockHeight = 30
const blockWidth = 30

const rows = Math.floor(board.clientHeight / blockHeight)
const cols = Math.floor(board.clientWidth / blockWidth)



//scores metas
let highscore = localStorage.getItem('highscore') || 0
let score = 0
let time = `00-00`


highscoreval.innerText = highscore
//total blocks are indside a single block array
const blocks = []

//custom default direction for snake
let direction = 'right'


//create food for snake
let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }


//setting interval for snake movement
let intervalId = null

let timeintervalId = null

//snake
let snake = [
    {
        x: 1, y: 3
    },
    // {
    //     x: 1, y: 4
    // },
    // {
    //     x: 1, y: 5
    // }
]

//grid logic
for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div')
        block.classList.add('block')
        board.appendChild(block)
        // block.innerText = `${row}-${col}`
        blocks[`${row}-${col}`] = block
    }
}


function render() {


    let head = null


    blocks[`${food.x}-${food.y}`].classList.add('food')


    //direction logic for snake movement
    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    }
    else if (direction === 'right') {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    }
    else if (direction === 'up') {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }
    else if (direction === 'down') {
        head = { x: snake[0].x + 1, y: snake[0].y }
    }


    //game over logic
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        // alert('Game Over')
        clearInterval(intervalId)
        modal.style.display = 'flex'
        startGameModal.style.display = 'none'
        gameRestart.style.display = 'flex'
        return
    }

    //logic for eating food and increasing the length of snake
    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove('food')
        // RegeGenerate new food at a random position
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }

        blocks[`${food.x}-${food.y}`].classList.add('food')

        snake.unshift(head)


        score+=10
        scoreval.innerText = score



        if(score>highscore){
            highscore = score
            localStorage.setItem("highscore" , highscore.toString())
        }

    }



    //removing fill class from all the segments of snake before moving
    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
    })

    //adding new head to the snake and removing the tail of the snake to create movement effect
    snake.unshift(head)
    snake.pop()

    snake.forEach(segment => {
        // console.log(blocks[`${segment.x}-${segment.y}`])
        blocks[`${segment.x}-${segment.y}`].classList.add('fill')
    })
}


//event listener for keyup event to change the direction of snake movement
addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft') {
        direction = 'left'
    }
    else if (e.key === 'ArrowRight') {
        direction = 'right'
    }
    else if (e.key === 'ArrowUp') {
        direction = 'up'
    }
    else if (e.key === 'ArrowDown') {
        direction = 'down'
    }
})


startbutton.addEventListener('click', () => {
    modal.style.display = 'none'
    intervalId = setInterval(() => {
        render()
    }, 400)
    timeintervalId = setInterval(()=>{
        let [min, sec] = time.split("-").map(Number)
        if(sec==59){
            min+=1
            sec=0
        }
        else{
            sec+=1
        }

        time = `${min}-${sec}`
        timeval.innerText = time
    } , 1000)

})

restartbutton.addEventListener('click', restartGame)



function restartGame() {

    blocks[`${food.x}-${food.y}`].classList.remove('food')
    snake.forEach((seg)=>{
        blocks[`${seg.x}-${seg.y}`].classList.remove('fill')
    })


    score = 0
    time = `00-00`

    scoreval.innerText = score
    timeval.innerText = time
    highscoreval.innerText = highscore


    modal.style.display = 'none'
    direction = 'right'
    snake = [
        {
            x: 1, y: 3
        }
    ]

    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }

    intervalId = setInterval(() => {
        render()
    }, 400)
}
