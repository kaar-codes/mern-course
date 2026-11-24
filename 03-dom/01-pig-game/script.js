"use strict";

// TODO LIST

// ROLL DICE
// TODO : 1. Roll Dice is getting clicked, I want the dice should me different faces as random, also get the current score added up with the value of the dice face.
// TODO : 2. If the face of the dice is 1, the current should swapped also the current score also needs to be wiped out.

// HOLD BUTTON
// TODO : 3. Whatever the current score is present for the current player should move towards the total score of the respective player, and switch the player to the opposite one until the total score of that current player is less than 100.
// TODO : 4. If the total score of the current player is less than 100 , hold button switch player along with adding the current score to the total score.

// TODO : 5. Make the stats of each player on the Game Application updated along the way.

// DOM ELEMENTS
let currentPlayer = 1;
const rollBtn = document.querySelector(".btn-roll");
const holdBtn = document.querySelector(".btn-hold");

const diceImg = document.querySelector(".dice-image");
const scoreValue = document.querySelector(".score-value");
const playerProfile = document.querySelector(".player-profile");

function switchPlayer() {
  document.querySelector(`.player-${currentPlayer} .score`).textContent = "000";
  currentPlayer = currentPlayer === 1 ? 2 : 1;
  playerProfile.textContent = `Player ${currentPlayer}`;
  scoreValue.textContent = document.querySelector(
    `.player-${currentPlayer} .total`,
  ).textContent;
}

function rollBtnAction() {
  const rand = Math.trunc(Math.random() * 6) + 1;
  console.log(rand);
  diceImg.setAttribute("src", `./media/dice-${rand}.png`);
  if (rand > 1) {
    let currentScore = Number(
      document.querySelector(`.player-${currentPlayer} .score`).textContent,
    );
    currentScore += rand;
    document.querySelector(`.player-${currentPlayer} .score`).textContent =
      currentScore;
    scoreValue.textContent = currentScore;
  } else {
    switchPlayer();
  }
}

function holdBtnAction() {
  // Code Here for Hold Btn
  const currentScore = Number(
    document.querySelector(`.player-${currentPlayer} .score`).textContent,
  );
  const totalScore =
    Number(
      document.querySelector(`.player-${currentPlayer} .total`).textContent,
    ) + currentScore;
  document.querySelector(`.player-${currentPlayer} .total`).textContent =
    totalScore;
  if (totalScore < 10) {
    switchPlayer();
  } else {
    console.log(`${playerProfile.textContent} Wins`);
  }
}

rollBtn.addEventListener("click", rollBtnAction);

holdBtn.addEventListener("click", holdBtnAction);
