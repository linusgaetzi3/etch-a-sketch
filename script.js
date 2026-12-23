function populateBoard(size) {
    let board = document.querySelector(".board")
    let squares = board.querySelectorAll("div")
    squares.forEach((div) => div.remove());
    board.style.gridTemplateColumns = `repeat(${size}, 1fr)`
    board.style.gridTemplateRows = `repeat(${size}, 1fr)`

    let amount = size * size

    for (let i = 0; i < amount; i++) {
        let square = document.createElement("div")
        square.addEventListener("mouseover", colorSquare)
        square.style.backgroundColor = "white"
        board.insertAdjacentElement("beforeend", square)
    }
}

populateBoard(16)

function changeSize(input) {
    if (input >= 2 && input <= 200) {
        populateBoard(input)
    } else {
        console.log("too many squares")
    }
}

function randomRgb(){
    let rgb1 = Math.floor(Math.random() * 256)
    let rgb2 = Math.floor(Math.random() * 256)
    let rgb3 = Math.floor(Math.random() * 256)
    return `rgb(${rgb1},${rgb2},${rgb3})`
}
function colorSquare(){
    this.style.backgroundColor = randomRgb()
}

function resetBoard(){
    let board = document.querySelector(".board")
    let squares = board.querySelectorAll("div")
    squares.forEach((div) => div.style.backgroundColor = "white");
}





