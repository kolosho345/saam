
const startBtn = document.getElementById("startBtn");

const welcome = document.getElementById("welcome");

const mainContent = document.getElementById("mainContent");

const loveSong = document.getElementById("loveSong");

const heartsContainer =
    document.querySelector(".hearts-container");

startBtn.addEventListener("click", function () {

    // Play the song
    loveSong.play().catch(error => {
        console.log("Audio could not play:", error);
    });

    // Hide opening screen
    welcome.style.display = "none";

    // Show love animation
    mainContent.classList.remove("hidden");

    // Start floating hearts
    createHearts();

});

function createHearts() {

    setInterval(function () {

        const heart = document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize =
            (Math.random() * 20 + 15) + "px";

        heart.style.animationDuration =
            (Math.random() * 4 + 4) + "s";

        heartsContainer.appendChild(heart);

        setTimeout(function () {
            heart.remove();
        }, 8000);

    }, 500);

}