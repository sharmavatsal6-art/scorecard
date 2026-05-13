let homeScore = 12;
let guestScore = 5;

const homeScoreEl = document.getElementById("home-score");
const guestScoreEl = document.getElementById("guest-score");

// Add score buttons
document.querySelectorAll("button[data-team]").forEach((button) => {
  button.addEventListener("click", () => {
    const team = button.dataset.team;
    const points = parseInt(button.dataset.points);

    if (team === "home") {
      homeScore += points;
      homeScoreEl.textContent = homeScore;
    } else {
      guestScore += points;
      guestScoreEl.textContent = guestScore;
    }
  });
});

// New Game button
document.getElementById("new-game").addEventListener("click", () => {
  homeScore = 0;
  guestScore = 0;
  homeScoreEl.textContent = 0;
  guestScoreEl.textContent = 0;
});
