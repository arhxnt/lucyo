const messages1 = [
    "Are you sure?",
    "Really sure??",
    "Are you positive?",
    "Pookie please...",
    "Just think about it!",
    "If you say no, I will be really sad...",
    "I will be very sad...",
    "I will be very very very sad...",
    "Ok fine, I will stop asking...",
    "Just kidding, say yes please! ❤️"
];

let messageIndex = 0;
let yesClickCount = 0;
let titleReset = false;
let noButtonPressed = false;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    const title = document.querySelector('h1');

    noButton.textContent = messages1[messageIndex];
    messageIndex = (messageIndex + 1) % messages1.length;

    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;

    if (yesClickCount > 0 && !titleReset) {
        title.textContent = "Will you be my valentine?";
        titleReset = true;
    }

    noButtonPressed = true;
}

function handleYesClick() {
    const title = document.querySelector('h1');

    if (noButtonPressed) {
        window.location.href = "yes_page.html";
        return;
    }

    yesClickCount++;

    if (yesClickCount === 1) {
        title.textContent = "Are you sure?";
        titleReset = false;
    } else if (yesClickCount === 2) {
        title.textContent = "Really sure?";
    } else if (yesClickCount === 3) {
        title.textContent = "Promise? ❤️";
    } else if (yesClickCount === 4) {
        title.textContent = "Pinky promise? 💕";
    } else {
        window.location.href = "yes_page.html";
    }
}
