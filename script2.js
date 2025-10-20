console.log("script2.js loaded");
const arr1 = ["@", "A", "B", "C", "D", "E", "F", "G", "H", "%"];
const arr2 = ["#", "1", "2", "3", "4", "5", "6", "7", "8", "$"];

function welcomeFunction() {
    console.log("Hi !! Welcome to Chess World ");
}

function availableKnightMoves(position) {
    const arr3 = ["&", "@", "A", "B", "C", "D", "E", "F", "G", "H", "%", "?"];
    const arr4 = [":", "#", "1", "2", "3", "4", "5", "6", "7", "8", "$", "*"];

    if (position === null) {
        return null;
    } else if (position.length !== 2) {
        return null;
    }

    const validMoves = [];
    for (let i = 2; i < arr3.length - 2; i++) {
        for (let j = 2; j < arr4.length - 2; j++) {
            validMoves.push(arr3[i] + arr4[j]);
        }
    }

    const pos1 = position.charAt(0);
    const pos2 = position.charAt(1);

    let indexPos1 = 0;
    for (let i = 0; i < arr3.length; i++) {
        if (arr3[i].toUpperCase() === pos1.toUpperCase()) {
            indexPos1 = i;
            break;
        }
    }

    let indexPos2 = 0;
    for (let i = 0; i < arr4.length; i++) {
        if (arr4[i].toUpperCase() === pos2.toUpperCase()) {
            indexPos2 = i;
        }
    }

    const move1 = arr3[indexPos1 - 2] + arr4[indexPos2 - 1];
    const move2 = arr3[indexPos1 - 2] + arr4[indexPos2 + 1];
    const move3 = arr3[indexPos1 + 2] + arr4[indexPos2 - 1];
    const move4 = arr3[indexPos1 + 2] + arr4[indexPos2 + 1];
    const move5 = arr3[indexPos1 - 1] + arr4[indexPos2 - 2];
    const move6 = arr3[indexPos1 - 1] + arr4[indexPos2 + 2];
    const move7 = arr3[indexPos1 + 1] + arr4[indexPos2 - 2];
    const move8 = arr3[indexPos1 + 1] + arr4[indexPos2 + 2];

    const last = [];
    if (validMoves.includes(move1)) {
        last.push(move1);
    }
    if (validMoves.includes(move2)) {
        last.push(move2);
    }
    if (validMoves.includes(move3)) {
        last.push(move3);
    }
    if (validMoves.includes(move4)) {
        last.push(move4);
    }
    if (validMoves.includes(move5)) {
        last.push(move5);
    }
    if (validMoves.includes(move7)) {
        last.push(move7);
    }
    if (validMoves.includes(move6)) {
        last.push(move6);
    }
    if (validMoves.includes(move8)) {
        last.push(move8);
    }

    return last;
}

function availableKingMoves(position) {
    if (position === null) {
        return null;
    } else if (position.length !== 2) {
        return null;
    }

    const validMoves = [];
    for (let i = 1; i < arr1.length - 1; i++) {
        for (let j = 1; j < arr2.length - 1; j++) {
            validMoves.push(arr1[i] + arr2[j]);
        }
    }

    const pos1 = position.charAt(0);
    const pos2 = position.charAt(1);

    let indexPos1 = 0;
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i].toUpperCase() === pos1.toUpperCase()) {
            indexPos1 = i;
            break;
        }
    }

    let indexPos2 = 0;
    for (let i = 0; i < arr2.length; i++) {
        if (arr2[i].toUpperCase() === pos2.toUpperCase()) {
            indexPos2 = i;
        }
    }

    const move1 = pos1 + arr2[indexPos2 + 1];
    const move2 = pos1 + arr2[indexPos2 - 1];
    const move3 = arr1[indexPos1 + 1] + arr2[indexPos2 + 1];
    const move4 = arr1[indexPos1 + 1] + arr2[indexPos2 - 1];
    const move5 = arr1[indexPos1 - 1] + arr2[indexPos2 + 1];
    const move6 = arr1[indexPos1 - 1] + arr2[indexPos2 - 1];
    const move7 = arr1[indexPos1 - 1] + pos2;
    const move8 = arr1[indexPos1 + 1] + pos2;

    const last = [];
    if (validMoves.includes(move1)) {
        last.push(move1);
    }
    if (validMoves.includes(move2)) {
        last.push(move2);
    }
    if (validMoves.includes(move3)) {
        last.push(move3);
    }
    if (validMoves.includes(move4)) {
        last.push(move4);
    }
    if (validMoves.includes(move5)) {
        last.push(move5);
    }
    if (validMoves.includes(move6)) {
        last.push(move6);
    }
    if (validMoves.includes(move7)) {
        last.push(move7);
    }
    if (validMoves.includes(move8)) {
        last.push(move8);
    }

    return last;
}

function availablePawnMoves(position) {
    if (position === null) {
        return null;
    } else if (position.length !== 2) {
        return null;
    }

    const validMoves = [];
    for (let i = 1; i < arr1.length - 1; i++) {
        for (let j = 1; j < arr2.length - 1; j++) {
            validMoves.push(arr1[i] + arr2[j]);
        }
    }

    const pos1 = position.charAt(0);
    const pos2 = position.charAt(1);

    let indexPos2 = 0;
    for (let i = 0; i < arr2.length; i++) {
        if (arr2[i].toUpperCase() === pos2.toUpperCase()) {
            indexPos2 = i;
        }
    }

    const move1 = pos1 + arr2[indexPos2 + 1];
    const move2 = pos1 + arr2[indexPos2 - 1];

    const last = [];
    if (validMoves.includes(move1)) {
        last.push(move1);
    }
    if (validMoves.includes(move2)) {
        last.push(move2);
    }

    return last;
}

function filterPawnMovesByColor(position, color) {
    const allMoves = availablePawnMoves(position);
    if (!allMoves) return [];

    const pos1 = position.charAt(0);
    const pos2 = position.charAt(1);

    const indexPos2 = arr2.indexOf(pos2);

    let filteredMoves = [];

    if (color.toLowerCase() === "black") {
        filteredMoves = allMoves.filter(move => {
            const moveRank = arr2.indexOf(move.charAt(1));
            return moveRank < indexPos2;
        });
    } 
    else if (color.toLowerCase() === "white") {
        filteredMoves = allMoves.filter(move => {
            const moveRank = arr2.indexOf(move.charAt(1));
            return moveRank > indexPos2;
        });
    }

    return filteredMoves;
}

function availableBishopMoves(position) {
    if (position === null) {
        return null;
    } else if (position.length !== 2) {
        return null;
    }

    const validMoves = [];
    for (let i = 1; i < arr1.length - 1; i++) {
        for (let j = 1; j < arr2.length - 1; j++) {
            validMoves.push(arr1[i] + arr2[j]);
        }
    }

    const pos1 = position.charAt(0);
    const pos2 = position.charAt(1);
    const possibleMoves = [];

    if (validMoves.includes(position)) {
        let indexPos1 = 0;
        for (let i = 0; i < arr1.length; i++) {
            if (arr1[i].toUpperCase() === pos1.toUpperCase()) {
                indexPos1 = i;
                break;
            }
        }

        let indexPos2 = 0;
        for (let i = 0; i < arr2.length; i++) {
            if (arr2[i].toUpperCase() === pos2.toUpperCase()) {
                indexPos2 = i;
            }
        }

        let temp = 1;
        let temp3 = indexPos2 + 1;
        for (let i = indexPos2 + 1; i < arr2.length; i++) {
            const moveUp = arr1[indexPos1 - temp] + arr2[temp3];
            if (validMoves.includes(moveUp)) {
                possibleMoves.push(moveUp);
                temp++;
                temp3++;
            } else {
                break;
            }
        }

        let temp2 = 1;
        for (let i = indexPos2 + 1; i < arr2.length; i++) {
            const moveDown = arr1[indexPos1 + temp2] + arr2[i];
            if (validMoves.includes(moveDown)) {
                possibleMoves.push(moveDown);
                temp2++;
            } else {
                break;
            }
        }

        let varTemp = 1;
        for (let i = indexPos2 - 1; i > 0; i--) {
            const moveUp = arr1[indexPos1 - varTemp] + arr2[i];
            if (validMoves.includes(moveUp)) {
                possibleMoves.push(moveUp);
                varTemp++;
            } else {
                break;
            }
        }

        let var2 = 1;
        for (let i = indexPos2 - 1; i > 0; i--) {
            const moveDown = arr1[indexPos1 + var2] + arr2[i];
            if (validMoves.includes(moveDown)) {
                possibleMoves.push(moveDown);
                var2++;
            } else {
                break;
            }
        }

        const last = [];
        for (let i = 0; i < possibleMoves.length; i++) {
            if (possibleMoves[i] !== position.trim()) {
                if (!last.includes(possibleMoves[i])) {
                    last.push(possibleMoves[i]);
                }
            }
        }
        return last;
    }
    return null;
}

function availableQueenMoves(position) {
    if (position === null) {
        return null;
    } else if (position.length !== 2) {
        return null;
    }

    const validMoves = [];
    for (let i = 1; i < arr1.length - 1; i++) {
        for (let j = 1; j < arr2.length - 1; j++) {
            validMoves.push(arr1[i] + arr2[j]);
        }
    }

    const pos1 = position.charAt(0);
    const pos2 = position.charAt(1);
    const possibleMoves = [];
    const row = [];

    if (validMoves.includes(position)) {
        let indexPos1 = 0;
        for (let i = 0; i < arr1.length; i++) {
            if (arr1[i].toUpperCase() === pos1.toUpperCase()) {
                indexPos1 = i;
                break;
            }
        }

        let indexPos2 = 0;
        for (let i = 0; i < arr2.length; i++) {
            if (arr2[i].toUpperCase() === pos2.toUpperCase()) {
                indexPos2 = i;
            }
        }

        for (let i = 0; i < arr2.length; i++) {
            const move = pos1 + arr2[i];
            if (validMoves.includes(move)) {
                possibleMoves.push(move);
                row.push(move);
            }
        }

        for (let i = 0; i < arr2.length; i++) {
            const move = arr1[i] + pos2;
            if (validMoves.includes(move)) {
                possibleMoves.push(move);
            }
        }

        let temp = 1;
        let temp3 = indexPos2 + 1;
        for (let i = indexPos2 + 1; i < arr2.length; i++) {
            const moveUp = arr1[indexPos1 - temp] + arr2[temp3];
            if (validMoves.includes(moveUp)) {
                possibleMoves.push(moveUp);
                temp++;
                temp3++;
            } else {
                break;
            }
        }

        let temp2 = 1;
        for (let i = indexPos2 + 1; i < arr2.length; i++) {
            const moveDown = arr1[indexPos1 + temp2] + arr2[i];
            if (validMoves.includes(moveDown)) {
                possibleMoves.push(moveDown);
                temp2++;
            } else {
                break;
            }
        }

        let varTemp = 1;
        for (let i = indexPos2 - 1; i > 0; i--) {
            const moveUp = arr1[indexPos1 - varTemp] + arr2[i];
            if (validMoves.includes(moveUp)) {
                possibleMoves.push(moveUp);
                varTemp++;
            } else {
                break;
            }
        }

        let var2 = 1;
        for (let i = indexPos2 - 1; i > 0; i--) {
            const moveDown = arr1[indexPos1 + var2] + arr2[i];
            if (validMoves.includes(moveDown)) {
                possibleMoves.push(moveDown);
                var2++;
            } else {
                break;
            }
        }

        const last = [];
        for (let i = 0; i < possibleMoves.length; i++) {
            if (possibleMoves[i] !== position.trim()) {
                if (!last.includes(possibleMoves[i])) {
                    last.push(possibleMoves[i]);
                }
            }
        }
        return last;
    }
    return null;
}

function availableRookMoves(position) {
    if (position === null) {
        return null;
    } else if (position.length !== 2) {
        return null;
    }

    const validMoves = [];
    for (let i = 1; i < arr1.length - 1; i++) {
        for (let j = 1; j < arr2.length - 1; j++) {
            validMoves.push(arr1[i] + arr2[j]);
        }
    }

    const pos1 = position.charAt(0);
    const pos2 = position.charAt(1);
    const possibleMoves = [];

    for (let i = 0; i < arr2.length; i++) {
        const move = pos1 + arr2[i];
        if (validMoves.includes(move)) {
            possibleMoves.push(move);
        }
    }

    for (let i = 0; i < arr2.length; i++) {
        const move = arr1[i] + pos2;
        if (validMoves.includes(move)) {
            possibleMoves.push(move);
        }
    }

    const last = [];
    for (let i = 0; i < possibleMoves.length; i++) {
        if (possibleMoves[i] !== position.trim()) {
            if (!last.includes(possibleMoves[i])) {
                last.push(possibleMoves[i]);
            }
        }
    }
    return last;
}

const submitBTN = document.getElementById("action");
console.log("Submit button found:", submitBTN);
let piece_choice = document.getElementById("piece");
let color_choice = document.getElementById("color");
let position_choice = document.getElementById("position");

window.addEventListener("DOMContentLoaded", function () {
  console.log("script2.js loaded");

  const submitBTN = document.getElementById("action");
  const piece_choice = document.getElementById("piece");
  const color_choice = document.getElementById("color");
  const position_choice = document.getElementById("position");
  const textColor_choice = document.getElementById("textColor");
  
  // Store the currently visible moves
  let currentVisibleMoves = [];

  // Add event listener for real-time color change
  textColor_choice.addEventListener("input", function() {
    const newColor = textColor_choice.value;
    // Update all currently visible move squares
    for (let i = 0; i < currentVisibleMoves.length; i++) {
      const move_id = document.getElementById(currentVisibleMoves[i]);
      if (move_id) {
        move_id.style.color = newColor;
      }
    }
  });

  submitBTN.addEventListener("click", function (e) {
    e.preventDefault();

    clearBoard();

    const position = position_choice.value.trim().toUpperCase();
    const piece = piece_choice.value.trim().toLowerCase();
    const color = color_choice.value.trim().toLowerCase();
    const textColor = textColor_choice.value; // Get the selected color from color picker

    PlacePiece(position, piece, color);

    let moves = [];
    if (piece === "rook") moves = availableRookMoves(position);
    else if (piece === "bishop") moves = availableBishopMoves(position);
    else if (piece === "pawn") moves = filterPawnMovesByColor(position, color);
    else if (piece === "queen") moves = availableQueenMoves(position);
    else if (piece === "king") moves = availableKingMoves(position);
    else if (piece === "knight") moves = availableKnightMoves(position);

    // Store the moves so we can update them in real-time
    currentVisibleMoves = moves;

    // Make the text visible for valid move squares using the selected color
    for (let i = 0; i < moves.length; i++) {
      const move_id = document.getElementById(moves[i]);
      if (move_id) {
        move_id.style.color = textColor; // Use the color from the color picker
      }
    }
  });

  function clearBoard() {
    const files = ["A","B","C","D","E","F","G","H"];
    const ranks = ["1","2","3","4","5","6","7","8"];

    for (let f of files) {
      for (let r of ranks) {
        const square = document.getElementById(f + r);
        if (square) {
          // Reset the text color to transparent
          square.style.color = "transparent";
          // Remove any borders that might have been added
          square.style.border = "";
        }
        Clear(f + r);
      }
    }
  }
});