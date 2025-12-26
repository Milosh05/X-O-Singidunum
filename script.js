let player_1 = inputPlayer(xOr0 = 'X'); // poziva funkciju da promptuje naziv igraca
let player_2 = inputPlayer(xOr0 = 'O'); // poziva funkciju da promptuje naziv igraca


function inputPlayer(xOrO) {

    if (xOrO === 'X') {
        let player_1 = prompt('Unesi ime igraca X: ');
        if (player_1 !== null) {
            return player_1.toUpperCase(); // ako input ima unos, unesi string
        } else {
            return 'X';
        }
    } else if (xOrO === 'O') {
        let player_2 = prompt('Unesi ime igraca O: ');
        if (player_2 !== null) {
            return player_2.toUpperCase(); // ako input ima unos, unesi string
        } else {
            return 'O';
        }
    }
}

let step = "";

//ovo zapisuje ko je na redu 
let spanKorak = document.getElementById("spanKorak")
//ovaj prazan let oznacava pobednika tj pobednik  se zapisuje u njega
let winner = "";


//ovo opredeljuje ciji je koprak tj da li su 
// na redu iksici ili nule(dodeljuje vrednost gornjoj funkciji) 
const who = (player_1,player_2) => {
    if (step == 'x') {
        step = 'o';
        spanKorak.innerText = `${player_2} je na redu`
    }
    else {
        step = "x"
        spanKorak.innerText = `${player_1} je na redu`
    }
}

//ko igra
who(player_1,player_2);

let item = document.querySelectorAll('.item');
let counter = 0;

item.forEach((item) => {
    //ako je izabran x ne mozemo da klikenmo o i obrnuto
    item.addEventListener('click', () => {
        // Main if
        if (!item.classList.contains('o') && !item.classList.contains('x')) {
            //dodeljujemo korak
            item.classList.add(step)
            //ovo if petljom nam pokazuju nam se X i O u blokovima
            if (step == 'x') {
                item.innerText = "X"
            }

            if (step == 'o') {
                item.innerText = "O"
            }

            counter++;
            //razdavaja ko je na redu 
            who(player_1,player_2)
            krestWin(player_1)
            circleWin(player_2)
            draw(player_1,player_2)

        } else {
            if (item.classList.contains('o')) {
                item.innerHTML = '<div>O</div>';
            } else {
                item.innerHTML = '<div>X</div>';
            }
        }
    })
})
//u ovom nizu napravili smo dobitne kombinacije 
let win = [
    [0, 1, 2],
    [0, 4, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8]
];

//funkcija dobitnika(kada 'o' ispuni uslove i dobitne kombinacije, pobedjuje)    
function circleWin(player_2) {
    for (let i = 0; i < win.length; i++) {
        if (
            item[win[i][0]].classList.contains('o') &&
            item[win[i][1]].classList.contains('o') &&
            item[win[i][2]].classList.contains('o')
        ) {
            item[win[i][0]].classList.add('winColor') 
            item[win[i][1]].classList.add('winColor') 
            item[win[i][2]].classList.add('winColor')


            winner = `${player_2} je pobednik`
            endGame(winner)
            return 1
        }
    }
}


//ista fja kao prethodna samo za X
function krestWin(player_1) {
    for (let i = 0; i < win.length; i++) {
        if (
            item[win[i][0]].classList.contains('x') &&
            item[win[i][1]].classList.contains('x') &&
            item[win[i][2]].classList.contains('x')
        ) {
            item[win[i][0]].classList.add('winColor') 
            item[win[i][1]].classList.add('winColor') 
            item[win[i][2]].classList.add('winColor')


            winner = `${player_1} je pobednik`
            endGame(winner)
            return 1
        }
    }
}

//fja za neresen rezultat

function draw(player_1,player_2) {
    if(!krestWin(player_1) && !circleWin(player_2) && (counter >= 9)){
        winner = 'Nereseno!'
        endGame(winner)
    }
}


let blockWinner = document.getElementById('blockWinner')
let spanWin = document.getElementById('spanWin')
let button = document.getElementById('button')
let blockArea = document.getElementById('blockArea')


//funkcija za zavrsavanje igre
function endGame(winner) {
    // uklanjanje DOM-a igraca na redu: 
    spanKorak.innerText = '';
    //ovim posle kraja igre blokiramo kontakt sa misem
    blockArea.style.pointerEvents = 'none';
    //pokazuje se pobednik
    blockWinner.style.display = 'flex';
    //tekst pobednika
    spanWin.innerText = winner
}

button.addEventListener('click',()=>{
    spanKorak.innerHTML = `${player_1} je na redu`
    document.location.reload()
})
