function generateRandom() {
    // Generates a random number between 1 and 100
    let randomNumber = Math.floor(Math.random() * 100) + 1;

    document.getElementById("result").textContent =
        "Your random number is: " + randomNumber;
}
