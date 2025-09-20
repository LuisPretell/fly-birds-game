let ranking = JSON.parse(localStorage.getItem("ranking")) || [];

function saveHistory(name, score) {
  let existing = ranking.find(p => p.name === name);
  if (existing) {
    if (score > existing.score) {
      existing.score = score;
    }
  } else {
    ranking.push({ name, score });
  }
  ranking.sort((a, b) => b.score - a.score);
  localStorage.setItem("ranking", JSON.stringify(ranking));
  updateRanking();
}

function updateRanking() {
  let list = document.getElementById("rankingList");
  list.innerHTML = "";
  ranking.forEach((p, i) => {
    let li = document.createElement("li");
    li.textContent = `${i + 1}. ${p.name}: ${p.score}`;
    list.appendChild(li);
  });
}

function resetRanking() {
  localStorage.removeItem("ranking");
  ranking = [];
  updateRanking();
}

document.addEventListener("DOMContentLoaded", () => {
  const btnReset = document.getElementById("resetRanking");
  if (btnReset) {
    btnReset.addEventListener("click", resetRanking);
  }
  updateRanking();
});
