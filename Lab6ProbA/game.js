// ----- Global variables -----
let started = false;                 // has the game been started?
let wins = 0, losses = 0, draws = 0; // scores
let results = [];                    // stores "Win", "Lose" or "Draw" for each round
const HEADER_ROW = "<tr><th>Round</th><th>You</th><th>Computer</th><th>Result</th></tr>";

// ----- Start the game: validate the name -----
function startGame() {
  let name = document.getElementById("playerName").value.trim();
  if (name === "") {
    alert("Please enter your name.");
    return;
  }
  document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";
  document.getElementById("startTime").innerHTML = "Game started: " + new Date();
  started = true;
}

// ----- Computer picks randomly from an array -----
function getComputerChoice() {
  let choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

// ----- Play one round -----
function playRound(playerChoice) {
  if (!started) {
    alert("Click Start Game first.");
    return;
  }
  let computerChoice = getComputerChoice();
  let outcome;

  // Decide the result
  if (playerChoice === computerChoice) {
    outcome = "Draw";
  } else if ((playerChoice === "rock" && computerChoice === "scissors") ||
             (playerChoice === "scissors" && computerChoice === "paper") ||
             (playerChoice === "paper" && computerChoice === "rock")) {
    outcome = "Win";
  } else {
    outcome = "Lose";
  }

  // Change the images
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  // Show the result with colour
  let resultEl = document.getElementById("result");
  resultEl.innerHTML = "You " + outcome + "!";
  if (outcome === "Win") resultEl.style.color = "green";
  else if (outcome === "Lose") resultEl.style.color = "red";
  else resultEl.style.color = "grey";

  // Update the score
  if (outcome === "Win") wins++;
  else if (outcome === "Lose") losses++;
  else draws++;
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Store the result and add a history row
  results.push(outcome);
  document.getElementById("history").innerHTML +=
    "<tr><td>" + results.length + "</td><td>" + playerChoice + "</td><td>" +
    computerChoice + "</td><td>" + outcome + "</td></tr>";
}

// ----- Summary: count wins with a for loop -----
function showSummary() {
  let winCount = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") winCount++;
  }
  let percent = results.length === 0 ? 0 : Math.round(winCount / results.length * 100);
  document.getElementById("summary").innerHTML =
    "You played " + results.length + " rounds and won " + percent + "%";
}

// ----- Reset everything -----
function resetGame() {
  wins = 0; losses = 0; draws = 0;
  results = [];
  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("history").innerHTML = HEADER_ROW; // keep header row only
  document.getElementById("result").innerHTML = "";
  document.getElementById("summary").innerHTML = "";
}