let area = document.querySelector('.area');
let box = document.querySelectorAll('.box');
let result = document.querySelector('.result');
let btnNewGame = document.querySelector('.new-game');
let records = document.querySelector('.records');
let move = 0;
let winX = ``;
let winO = ``;
let draw = ``;
const gameResultsKey = 'gameResults';

function getCurrentResults() {
    let storrageResults = JSON.parse(localStorage.getItem(gameResultsKey));
    return storrageResults ? storrageResults : [];
}

window.onload = records.innerText = getCurrentResults();

function xStep(target) {
    target.innerHTML = 'X';
    let xAudio = new Audio('./audio/x.mp3');
    xAudio.playbackRate = 2;
    xAudio.play();
}

function oStep(target) {
    target.innerHTML = 'O';
    let oAudio = new Audio('./audio/o.mp3');
    oAudio.playbackRate = 2;
    oAudio.play();
}

function init(e) {
    if (move % 2 === 0) {
        xStep(e.target);
    } else {
        oStep(e.target);
    }
    move++;
    check();
}



function check() {
    let arrBoxes = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];


    for (i = 0; i < arrBoxes.length; i++) {
        if (
            box[arrBoxes[i][0]].innerHTML == 'X' &&
            box[arrBoxes[i][1]].innerHTML == 'X' &&
            box[arrBoxes[i][2]].innerHTML == 'X'
        ) {
            result.innerText = `Поздравляю X, вы победили за ${move} ходов!`;
            winX = `Победили X за ${move} ходов`;
            localStorage.setItem(gameResultsKey, JSON.stringify(winX));
            records.innerText = getCurrentResults();

            area.removeEventListener('click', init);
        } else if (
            box[arrBoxes[i][0]].innerHTML == 'O' &&
            box[arrBoxes[i][1]].innerHTML == 'O' &&
            box[arrBoxes[i][2]].innerHTML == 'O'
        ) {
            result.innerText = `Поздравляю O, вы победили за ${move} ходов!`;
            winO = `Победили O за ${move} ходов`;
            // records.innerText = winO;
            localStorage.setItem(gameResultsKey, JSON.stringify(winO));
            records.innerText = getCurrentResults();
            area.removeEventListener('click', init);
        } else if (move == 9) {
            result.innerText = `Ничья за ${move} ходов. Попробуйте ещё раз!`;
            draw = `Ничья за ${move} ходов`;
            // records.innerText = draw;
            localStorage.setItem(gameResultsKey, JSON.stringify(draw));
            records.innerText = getCurrentResults();
            area.removeEventListener('click', init);
        }
    }
}

function newGame() {
    location.reload();
}


btnNewGame.addEventListener('click', newGame)
area.addEventListener('click', init);