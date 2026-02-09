document.getElementById("checkBtn").addEventListener("click", function () {

    let score = Number(document.getElementById("scoreInput").value);
    let card = document.getElementById("resultCard");
    let title = document.getElementById("resultTitle");
    let message = document.getElementById("resultMessage");

    if (score < 0 || score > 100 || isNaN(score)) {
        alert("Fadlan geli score u dhexeeya 0 ilaa 100");
        return;
    }

    card.classList.remove("hidden", "good", "average", "poor");

    if (score >= 70) {
        card.classList.add("good");
        title.innerText = "Excellent Result 🎉";
        message.innerText = "Score-kaagu waa sare. Shaqo fiican!";
    } 
    else if (score >= 40) {
        card.classList.add("average");
        title.innerText = "Average Result 👍";
        message.innerText = "Waxaad u baahan tahay dadaal yar.";
    } 
    else {
        card.classList.add("poor");
        title.innerText = "Poor Result ⚠️";
        message.innerText = "Fadlan dib u dadaal.";
    }
});