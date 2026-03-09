let boxes = document.querySelectorAll(".box")

let resetBtn = document.querySelector("#reset-btn")
let newGameBtn = document.querySelector("#new-btn")
let undoBtn = document.querySelector("#undo-btn")
let redoBtn = document.querySelector("#redo-btn")

let msgContainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg")

let startMenu = document.querySelector("#start-menu")
let levelMenu = document.querySelector("#level-menu")
let gameArea = document.querySelector("#game-area")

let pvpBtn = document.querySelector("#pvp-btn")
let botBtn = document.querySelector("#bot-btn")

let easyBtn = document.querySelector("#easy-btn")
let mediumBtn = document.querySelector("#medium-btn")
let hardBtn = document.querySelector("#hard-btn")

let timeEl = document.querySelector("#time")
let movesEl = document.querySelector("#moves")

/* PVP STATS */

let p1winsEl = document.querySelector("#p1wins")
let p2winsEl = document.querySelector("#p2wins")
let pvpGamesEl = document.querySelector("#pvp-games")

/* BOT STATS */

let winsEl = document.querySelector("#wins")
let lossEl = document.querySelector("#loss")
let botGamesEl = document.querySelector("#bot-games")

let pvpStats = document.querySelector("#pvp-stats")
let botStats = document.querySelector("#bot-stats")

let backBtn = document.querySelector("#back-btn")

let turnO = true
let count = 0

let moves = 0
let time = 0

let p1wins = 0
let p2wins = 0
let pvpGames = 0

let botWins = 0
let botLoss = 0
let botGames = 0

let timer
let botMode = false

let history = []
let redoStack = []

const winPatterns = [
[0,1,2],[0,3,6],[0,4,8],[1,4,7],
[2,5,8],[2,4,6],[3,4,5],[6,7,8]
]

/* START PVP */

pvpBtn.onclick = () => {

botMode = false

botStats.classList.add("hide")
pvpStats.classList.remove("hide")

startMenu.classList.add("hide")
gameArea.classList.remove("hide")

startTimer()

}

/* START BOT */

botBtn.onclick = () => {

botMode = true

startMenu.classList.add("hide")
levelMenu.classList.remove("hide")

}

easyBtn.onclick = startBot
mediumBtn.onclick = startBot
hardBtn.onclick = startBot

function startBot(){

pvpStats.classList.add("hide")
botStats.classList.remove("hide")

levelMenu.classList.add("hide")
gameArea.classList.remove("hide")

startTimer()

}

/* TIMER */

function startTimer(){

clearInterval(timer)

timer = setInterval(()=>{

time++
timeEl.innerText = time

},1000)

}

/* PLAYER CLICK */

boxes.forEach((box,index)=>{

box.addEventListener("click",()=>{

if(box.innerText!="") return

makeMove(index)

if(botMode && !turnO){

setTimeout(botMove,400)

}

})

})

/* MOVE */

function makeMove(index){

let box = boxes[index]

if(turnO){

box.innerText="O"
box.style.color="#00ffff"

}else{

box.innerText="X"
box.style.color="#ff2e63"

}

box.disabled=true

history.push(index)
redoStack=[]

turnO=!turnO

moves++
movesEl.innerText=moves

count++

let win=checkWinner()

if(count===9 && !win){

gameDraw()

}

}

/* BOT */

function botMove(){

let empty=[]

boxes.forEach((box,i)=>{

if(box.innerText==="") empty.push(i)

})

let move = empty[Math.floor(Math.random()*empty.length)]

makeMove(move)

}

/* UNDO */

undoBtn.onclick=()=>{

if(history.length===0) return

let last=history.pop()

redoStack.push(last)

boxes[last].innerText=""
boxes[last].disabled=false

turnO=!turnO

moves--
movesEl.innerText=moves

count--

}

/* REDO */

redoBtn.onclick=()=>{

if(redoStack.length===0) return

let move=redoStack.pop()

makeMove(move)

}

/* DRAW */

function gameDraw(){

msg.innerText="Game Draw"
msgContainer.classList.remove("hide")

disableBoxes()
clearInterval(timer)

if(botMode){

botGames++
botGamesEl.innerText=botGames

}else{

pvpGames++
pvpGamesEl.innerText=pvpGames

}

}

/* WINNER */

function showWinner(winner){

msg.innerText=`Winner is ${winner}`
msgContainer.classList.remove("hide")

disableBoxes()
clearInterval(timer)

if(botMode){

botGames++
botGamesEl.innerText=botGames

if(winner==="O"){

botWins++
winsEl.innerText=botWins

}else{

botLoss++
lossEl.innerText=botLoss

}

}else{

pvpGames++
pvpGamesEl.innerText=pvpGames

if(winner==="O"){

p1wins++
p1winsEl.innerText=p1wins

}else{

p2wins++
p2winsEl.innerText=p2wins

}

}

}

/* CHECK WINNER */

function checkWinner(){

for(let pattern of winPatterns){

let a=boxes[pattern[0]].innerText
let b=boxes[pattern[1]].innerText
let c=boxes[pattern[2]].innerText

if(a!=="" && a===b && b===c){

showWinner(a)
return true

}

}

return false

}

/* DISABLE */

function disableBoxes(){

boxes.forEach(box=>box.disabled=true)

}

/* ENABLE */

function enableBoxes(){

boxes.forEach(box=>{

box.disabled=false
box.innerText=""

})

}

/* RESET */

function resetGame(){

    turnO = true
    count = 0
    
    enableBoxes()
    
    msgContainer.classList.add("hide")
    
    moves = 0
    movesEl.innerText = 0
    
    time = 0
    timeEl.innerText = 0
    
    history = []
    redoStack = []
    
    clearInterval(timer)
    startTimer()
    
    }
/* BACK */

backBtn.onclick=()=>{

gameArea.classList.add("hide")
levelMenu.classList.add("hide")

startMenu.classList.remove("hide")

resetGame()

}

newGameBtn.onclick=resetGame
resetBtn.onclick=resetGame