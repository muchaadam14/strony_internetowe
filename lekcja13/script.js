"use strict";

let stickers = [
    "lew", "panda", "delfin", "tygrys", "lis", "wilk", "niedźwiedź", "koala", "królik", "kot", 
    "pies", "żyrafa", "zebra", "słoń", "hipopotam", "nosorożec", "wielbłąd", "kangur", "borsuk", "jeż", 
    "wydra", "leniwc", "wiewiórka", "flaming", "orzeł", "sowa", "kaczka", "pingwin", "żółw", "wąż", 
    "wieloryb", "rekin", "ośmiornica", "krab", "motyl", "pszczoła", "biedronka"
]

let emoji = [
    "🦁", "🐼", "🐬", "🐯", "🦊", "🐺", "🐻", "🐨", "🐰", "🐱", 
    "🐶", "🦒", "🦓", "🐘", "🦛", "🦏", "🐪", "🦘", "🦡", "🦔", 
    "🦦", "🦥", "🐿️", "🦩", "🦅", "🦉", "🦆", "🐧", "🐢", "🐍", 
    "🐳", "🦈", "🐙", "🦀", "🦋", "🐝", "🐞"
]

let adjectives = [
    "majestatyczny", "urocza", "bystry", "odważny", "sprytny", 
    "dziki", "milutki", "leniwy", "skoczny", "ciekawski", 
    "wierny", "dostojna", "szybka", "potężny", "gromadzki", 
    "pancerny", "wytrzymały", "skoczny", "czujny", "kolczasty", 
    "zwinny", "powolny", "ruchliwa", "barwny", "dumny", 
    "mądry", "wesoły"
];

console.log(stickers.length);

function drawStickers() {
    let index = Math.floor(Math.random() * stickers.length);
    let index2 = Math.floor(Math.random() * adjectives.length);
    let name = stickers[index] + " " + adjectives[index2] + " " + emoji[index];
    return name;
}

function drawRank() {
    let roll = Math.random() * 100;

    if (roll < 1) {
        return "Mityczna";
    }

    if (roll < 6) {
        return "Legendarna";
    }

    if (roll < 21) {
        return "Epicka";
    }

    if (roll < 51) {
        return "Rzadka";
    }

    return "Normalna";
}

let counter = 0;
let table = document.getElementById("album");

function addToAlbum() {
    let stickers = drawStickers();
    let rank = drawRank();
    counter = counter +1;
    let row = table.insertRow();
    row.insertCell().textContent = counter;
    row.insertCell().textContent = stickers;
    row.insertCell().textContent = rank;
    row.classList.add(rank);
}

let btn = document.getElementById("draw-btn");
btn.addEventListener("click", addToAlbum);