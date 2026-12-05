;
const wins = document.getElementById("wins");
const death = document.getElementById("death");
const dealt = document.getElementById("dealt");
const taken = document.getElementById("taken");
const popup = document.getElementById("popup");
function showPopup(message) {
    popup.textContent = message;
    popup.classList.add("show");

    clearTimeout(popup.timer);

    popup.timer = setTimeout(() => {
        popup.classList.remove("show");
    }, 2000);
}
wins.textContent = "Wins: " + (localStorage.getItem("total_win") || 0);
death.textContent = "Deaths: " + (localStorage.getItem("total_lose") || 0);
dealt.textContent = " Damage Dealt: " +(localStorage.getItem("total_dealt") || 0);
taken.textContent = " Damage Taken: " +(localStorage.getItem("total_taken") || 0);