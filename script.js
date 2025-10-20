let mybtn = document.getElementById("themeChanger");
const svg = mybtn.querySelector("svg");
mybtn.addEventListener('click', function() {
    if(document.body.style.backgroundColor === "black"){
       document.body.style.backgroundColor = "white";
       svg.style.transition = "0.3s ease all";
       svg.style.transform = "rotateZ(-180deg)";
    } else {
       document.body.style.backgroundColor = "black";
       svg.style.transition = "0.3s ease all";
       svg.style.transform = "rotateZ(180deg)";
    }
});

// Starting position layout
const startingLayout = {
    // Black pieces
    'A8': { piece: 'rook', color: 'black' },
    'B8': { piece: 'knight', color: 'black' },
    'C8': { piece: 'bishop', color: 'black' },
    'D8': { piece: 'queen', color: 'black' },
    'E8': { piece: 'king', color: 'black' },
    'F8': { piece: 'bishop', color: 'black' },
    'G8': { piece: 'knight', color: 'black' },
    'H8': { piece: 'rook', color: 'black' },
    'A7': { piece: 'pawn', color: 'black' },
    'B7': { piece: 'pawn', color: 'black' },
    'C7': { piece: 'pawn', color: 'black' },
    'D7': { piece: 'pawn', color: 'black' },
    'E7': { piece: 'pawn', color: 'black' },
    'F7': { piece: 'pawn', color: 'black' },
    'G7': { piece: 'pawn', color: 'black' },
    'H7': { piece: 'pawn', color: 'black' },
    // White pieces
    'A1': { piece: 'rook', color: 'white' },
    'B1': { piece: 'knight', color: 'white' },
    'C1': { piece: 'bishop', color: 'white' },
    'D1': { piece: 'queen', color: 'white' },
    'E1': { piece: 'king', color: 'white' },
    'F1': { piece: 'bishop', color: 'white' },
    'G1': { piece: 'knight', color: 'white' },
    'H1': { piece: 'rook', color: 'white' },
    'A2': { piece: 'pawn', color: 'white' },
    'B2': { piece: 'pawn', color: 'white' },
    'C2': { piece: 'pawn', color: 'white' },
    'D2': { piece: 'pawn', color: 'white' },
    'E2': { piece: 'pawn', color: 'white' },
    'F2': { piece: 'pawn', color: 'white' },
    'G2': { piece: 'pawn', color: 'white' },
    'H2': { piece: 'pawn', color: 'white' }
};

let place_layout = document.getElementById("Layout");
place_layout.addEventListener('click', function(){
    for (const [square, data] of Object.entries(startingLayout)) {
        PlacePiece(square, data.piece, data.color);
    }
});

function PlacePiece(squareId, PieceName, color){
    let sq = document.getElementById(squareId);
    console.log("Square ID:", squareId, "Element:", sq);
    sq.innerHTML = "";
    const image = document.createElement('img');
    image.src = PieceName + "-" + color + ".svg";
    image.style.height = '40px';
    image.style.width = '40px';
    sq.appendChild(image);
}

function Clear(squareId, PieceName, color){
    let sq = document.getElementById(squareId);
    sq.innerHTML = "";
    sq.innerHTML = squareId;
    // Remove the inline color style so CSS hover can work
    sq.style.removeProperty("color");
    // Remove any borders
    sq.style.removeProperty("border");
}

let clear = document.getElementById("Clear");
clear.addEventListener('click', function(){
    // Clear ALL squares on the board, not just starting positions
    const files = ["A", "B", "C", "D", "E", "F", "G", "H"];
    const ranks = ["1", "2", "3", "4", "5", "6", "7", "8"];
    
    for (let f of files) {
        for (let r of ranks) {
            Clear(f + r);
        }
    }
});