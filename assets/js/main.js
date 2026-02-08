const heartLayer = document.querySelector('.heart-layer');
const sparkleLayer = document.querySelector('.sparkle-layer');
const confettiLayer = document.querySelector('.confetti-layer');

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function spawnHeart() {
  if (!heartLayer) return;
  const heart = document.createElement('span');
  heart.className = 'floating-heart';
  heart.style.left = `${random(0, 100)}vw`;
  heart.style.animationDuration = `${random(4.5, 7.5)}s`;
  heart.style.opacity = `${random(0.3, 0.8)}`;
  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 7600);
}

function createSparkles() {
  if (!sparkleLayer || sparkleLayer.children.length > 0) return;
  for (let i = 0; i < 20; i += 1) {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.style.left = `${random(3, 97)}vw`;
    sparkle.style.top = `${random(5, 95)}vh`;
    sparkle.style.animationDelay = `${random(0, 3)}s`;
    sparkleLayer.appendChild(sparkle);
  }
}

function burstConfetti() {
  if (!confettiLayer) return;
  for (let i = 0; i < 42; i += 1) {
    const confetti = document.createElement('span');
    confetti.className = 'confetti';
    confetti.style.left = `${random(10, 90)}vw`;
    confetti.style.top = '-8px';
    confetti.style.background = i % 2 === 0 ? '#ffdce8' : '#ffb2cc';
    confetti.style.animationDelay = `${random(0, 0.4)}s`;
    confettiLayer.appendChild(confetti);
    setTimeout(() => confetti.remove(), 1500);
  }
}

function nextWithFade(url) {
  document.body.animate(
    [
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0.5, transform: 'translateY(4px)' },
    ],
    { duration: 220, easing: 'ease-out' }
  ).onfinish = () => {
    window.location.href = url;
  };
}

createSparkles();
setInterval(spawnHeart, 650);

window.ValentineUI = {
  burstConfetti,
  nextWithFade,
};
