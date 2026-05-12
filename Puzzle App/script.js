const upload = document.getElementById("upload");
const startBtn = document.getElementById("start");
const puzzle = document.getElementById("puzzle");
const difficulty = document.getElementById("difficulty");
const previewContainer = document.getElementById("previewContainer");
const previewImage = document.getElementById("previewImage");

let imageSrc = "";
let size = 3;
let pieces = [];

upload.addEventListener("change", function(e){
    const file = e.target.files[0];
    imageSrc = URL.createObjectURL(file);
});

startBtn.addEventListener("click", startGame);

function startGame(){
    if(!imageSrc){
        alert("Please upload an image first!");
        return;
    }

    previewImage.src = imageSrc;
    previewContainer.classList.add("show");

    setTimeout(() => {
        previewContainer.classList.remove("show");
        puzzle.innerHTML = "";
        size = parseInt(difficulty.value);

        puzzle.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

        createPieces();
        shufflePieces();
        renderPieces();    

    }, 2000);  
}

function createPieces(){
    pieces = [];

    for(let i = 0; i < size * size; i++){
        let piece = document.createElement("div");
        piece.classList.add("piece");

        let x = i % size;
        let y = Math.floor(i / size);
        let pieceSize = 300 / size;

        piece.style.backgroundImage = `url(${imageSrc})`;
        piece.style.backgroundPosition = `${-x * pieceSize}px ${-y * pieceSize}px`;

        piece.setAttribute("draggable", true);
        piece.dataset.index = i;

        addDragEvents(piece);

        pieces.push(piece);
    }
}

function shufflePieces(){
    pieces.sort(() => Math.random() - 0.5);
}

function renderPieces(){
    pieces.forEach(piece => puzzle.appendChild(piece));
}

let dragged = null;

function addDragEvents(piece){
    piece.addEventListener("dragstart", () => {
        dragged = piece;
    });

    piece.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    piece.addEventListener("drop", () => {
        if(dragged !== piece){
            let temp = piece.style.backgroundPosition;
            piece.style.backgroundPosition = dragged.style.backgroundPosition;
            dragged.style.backgroundPosition = temp;

            checkWin();
        }
    });
}

function checkWin(){
    let correct = 0;

    document.querySelectorAll(".piece").forEach((piece, index) => {
        let x = index % size;
        let y = Math.floor(index / size);
        let correctPos = `${-x * 100}px ${-y * 100}px`;

        if(piece.style.backgroundPosition === correctPos){
            correct++;
        }
    });

    if(correct === size * size){
        setTimeout(() => alert("Congrats Puzzle Completed!"), 200);
    }
}