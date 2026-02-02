document.addEventListener("DOMContentLoaded", function () {
    const popup = document.getElementById("cookie-popup");
    const acceptBtn = document.getElementById("accept-cookies");

    if (localStorage.getItem("cookiesAccepted") === "true") {
        popup.classList.add("hide");
    } else {
        popup.classList.remove("hide");
    }

    acceptBtn.addEventListener("click", function () {
        localStorage.setItem("cookiesAccepted", "true");
        popup.classList.add("hide");
    });
});