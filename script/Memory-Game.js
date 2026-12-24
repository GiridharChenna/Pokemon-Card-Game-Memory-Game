const cardList = [
  "articuno",
  "bulbasur",
  "charizard",
  "eevee",
  "gyarados",
  "houndoom",
  "mewtwo",
  "pikachu",
  "squirtle",
  "wigglytuff",
];

let board = [];
let rows = 4;
let columns = 5;

let card1selected;
let card1SelectedImg;
let card2selected;
let card2selectedImg;

let score = 0;
let matched = [];

let isClickable = true;

let cardSet = cardList.concat(cardList);

function restartGame() {
  window.location.reload();
}

window.onload = function () {
  introMusic();
  backgroundMusic();
  shuffelCards();
  startGame();
};

function shuffelCards() {
  for (i = 0; i < cardSet.length; i++) {
    let j = Math.floor(Math.random() * cardSet.length);
    let temp = cardSet[i];
    cardSet[i] = cardSet[j];
    cardSet[j] = temp;
  }
}

function startGame() {
  for (r = 0; r < rows; r++) {
    let row = [];
    for (c = 0; c < columns; c++) {
      let cardImg = cardSet.pop();
      row.push(cardImg);

      let container = document.createElement("div");
      container.classList.add("container");
      let card = document.createElement("div");
      card.classList.add("card");
      let frontImg = document.createElement("img");
      frontImg.classList.add("front");
      let backImg = document.createElement("img");
      backImg.classList.add("back");

      card.id = r.toString() + "-" + c.toString();

      backImg.src = "pokemons/" + cardImg + ".png";
      frontImg.src = "back.jpg";

      card.append(frontImg);
      card.append(backImg);
      container.append(card);

      card.addEventListener("click", selected);
      document.getElementById("board").append(container);
    }
    board.push(row);
  }
  showCards();
  setTimeout(hideCards, 500);
}

function selected() {
  if (!isClickable || matched.includes(this.id)) return;

  this.parentElement.classList.add("flipped");

  if (!card1selected) {
    clickSoundEffect();

    card1selected = this;
    card1SelectedImg = this.querySelector(".back").src;
  } else if (!card2selected && this != card1selected) {
    clickSoundEffect();

    card2selected = this;
    card2selectedImg = this.querySelector(".back").src;

    isClickable = false;
    setTimeout(update, 1000);
  }
}

function update() {
  if (card1SelectedImg != card2selectedImg) {
    card1selected.parentElement.classList.remove("flipped");
    card2selected.parentElement.classList.remove("flipped");
    score++;
    document.getElementById("score").innerText = score;
  } else {
    matched.push(card1selected.id);
    matched.push(card2selected.id);
    document.getElementById("matched-sound").play();
  }
  card1selected = null;
  card1SelectedImg = null;
  card2selected = null;
  card2selectedImg = null;
  isClickable = true;

  if (matched.length === 20) {
    gameOver();
  }
}

// --- Game Over Function ---
function gameOver() {
  let GameOver = document.createElement("div");
  gameOver.innerText = `
  <div class="game-over-board">
      <button class="restart-game">
        <svg xmlns="http://www.w3.org/20/svg" viewBox="0 0 512 512">
          <path
            d="M463.5 224l8.5 0c13.3 0 24-10.7 24-24l0-128c0-9.7-5.8-18.5-14.8-22.2s-19.3-1.7-26.2 5.2L413.4 96.6c-87.6-86.5-228.7-86.2-315.8 1c-87.5 87.5-87.5 229.3 0 316.8s229.3 87.5 316.8 0c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0c-62.5 62.5-163.8 62.5-226.3 0s-62.5-163.8 0-226.3c62.2-62.2 162.7-62.5 225.3-1L327 183c-6.9 6.9-8.9 17.2-5.2 26.2s12.5 14.8 22.2 14.8l119.5 0z"
          />
        </svg>
        Restart
      </button>
    </div>`;
  document.getElementById("background-sound").pause();
  document.getElementById("game-over-sound").play();
  document.querySelector(".game-over-board").style.display = "flex";
  document.getElementById("final-score").innerText = score;
  document.getElementById("board").append(GameOver);
}

// --- Card animation ---
function showCards() {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      let card = document.getElementById(r.toString() + "-" + c.toString());
      card.classList.add("card-show-for-a-second");
    }
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function hideCards() {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      let card = document.getElementById(r.toString() + "-" + c.toString());
      await sleep(75);
      card.classList.remove("card-show-for-a-second");
    }
  }
}

// --- Music ---
function clickSoundEffect() {
  const clickSound = document.getElementById("click-sound").play();
}

function backgroundMusic() {
  const bgsong = document.getElementById("background-sound");
  bgsong.volume = 0.3;
  setTimeout(() => {
    bgsong.play().catch((err) => console.log("Autoplay Failed", err));
  }, 2000);
}

function introMusic() {
  const intro = document.getElementById("intro-sound").play();
}
