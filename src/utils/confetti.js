const COLORS = ["#E5352B", "#2447E0", "#FFD23F", "#0A7A3D", "#121212"];

/**
 * Zero-dependency confetti: colored paper squares fall from the top
 * of the viewport and are removed after the animation. Respects
 * prefers-reduced-motion by doing nothing.
 */
export default function confetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (document.getElementById("cvm-confetti-style")) {
    burst();
    return;
  }

  const style = document.createElement("style");
  style.id = "cvm-confetti-style";
  style.textContent = `
    .cvm-confetti-piece {
      position: fixed; top: -16px; z-index: 99999; pointer-events: none;
      width: 9px; height: 13px; border-radius: 1px;
      animation: cvm-confetti-fall linear forwards;
    }
    @keyframes cvm-confetti-fall {
      0% { transform: translateY(0) rotate(0deg); opacity: 1; }
      100% { transform: translateY(105vh) rotate(720deg); opacity: 0.9; }
    }
  `;
  document.head.appendChild(style);
  burst();
}

function burst() {
  const count = 90;
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("span");
    piece.className = "cvm-confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = COLORS[i % COLORS.length];
    const duration = 2.2 + Math.random() * 1.6;
    piece.style.animationDuration = `${duration}s`;
    piece.style.animationDelay = `${Math.random() * 0.5}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    window.setTimeout(() => piece.remove(), (duration + 1) * 1000);
    document.body.appendChild(piece);
  }
}
