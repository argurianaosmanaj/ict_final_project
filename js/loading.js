document.addEventListener("DOMContentLoaded", function () {
    const loadingProgress = document.querySelector(".loading-progress");
    const loadingPage = document.getElementById("loading-page");

    loadingProgress.addEventListener("animationend", () => {
        console.log("Loading animation ended.");

        document.body.classList.add("loaded");

        loadingPage.style.display = "none";
    });
});