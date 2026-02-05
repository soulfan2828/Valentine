let messageIndex = 0;

const messages = [
  "Rutu, are you sure? 🥺",
  "Please Rutu 😭",
  "Rutu don’t break my heart 💔",
  "Think again Rutu 🥹",
  "I’ll be very sad Rutu 😢",
  "Okay last chance Rutu 💕"
];

function handleNoClick() {
  const noButton = document.querySelector('.no-button');
  const yesButton = document.querySelector('.yes-button');

  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  const currentSize = parseFloat(
    window.getComputedStyle(yesButton).fontSize
  );

  yesButton.style.fontSize = `${currentSize * 1.4}px`;
}

function handleYesClick() {
  window.location.href = "yes_page.html";
}
