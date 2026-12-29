const learnMoreBtn = document.getElementById("learnMoreBtn");
const message = document.getElementById("message");

learnMoreBtn.addEventListener("click", function () {
    message.textContent =
        "Thank you for visiting my portfolio! More projects are coming soon.";
});