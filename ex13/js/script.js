const digitImages = document.querySelectorAll(".digit");
const greeting = document.getElementById("greeting");

function getGreeting(hour) {
    if (hour < 12) return "Chào buổi sáng";
    if (hour < 18) return "Chào buổi chiều";
    return "Chào buổi tối";
}

function showNumber(n, tensImage, unitsImage) {
    const tens = Math.floor(n / 10);
    const units = n % 10;

    tensImage.src = `images/0${tens}.gif`;
    tensImage.alt = tens;
    unitsImage.src = `images/0${units}.gif`;
    unitsImage.alt = units;
}

function capNhat() {
    const now = new Date();

    showNumber(now.getHours(), digitImages[0], digitImages[1]);
    showNumber(now.getMinutes(), digitImages[2], digitImages[3]);
    showNumber(now.getSeconds(), digitImages[4], digitImages[5]);
    greeting.textContent = getGreeting(now.getHours());
}

capNhat();
setInterval(capNhat, 1000);
