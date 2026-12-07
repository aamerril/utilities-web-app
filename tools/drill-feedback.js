class DrillFeedback {
  constructor(cardElement, confettiElement, summaryElement) {
    this.cardElement = cardElement;
    this.confettiElement = confettiElement;
    this.correctCount = summaryElement.querySelector("[data-correct-count]");
    this.incorrectCount = summaryElement.querySelector("[data-incorrect-count]");
    this.reset();
  }

  reset() {
    this.answers = [];
    this.clear();
    this.updateSummary();
  }

  record(index, correct) {
    this.answers[index] = correct;
    this.updateSummary();
    this.clear();
    if (correct) {
      this.burst();
    }
  }

  updateSummary() {
    this.correctCount.textContent = this.answers.filter((answer) => answer === true).length;
    this.incorrectCount.textContent = this.answers.filter((answer) => answer === false).length;
  }

  clear() {
    this.confettiElement.replaceChildren();
  }

  burst() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const bounds = this.cardElement.getBoundingClientRect();
    const radius = Math.min(280, window.innerWidth * 0.6);
    const pieceCount = 36;
    for (let index = 0; index < pieceCount; index += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${bounds.left + bounds.width / 2}px`;
      piece.style.top = `${bounds.top + bounds.height / 2}px`;
      this.confettiElement.appendChild(piece);

      const angle = (index / pieceCount) * Math.PI * 2;
      const distance = radius * (0.6 + Math.random() * 0.4);
      const animation = piece.animate([
        { transform: "translate(-50%, -50%) scale(0.4)", opacity: 1 },
        {
          transform: `translate(calc(-50% + ${Math.cos(angle) * distance}px), calc(-50% + ${Math.sin(angle) * distance + 72}px)) rotate(${Math.random() * 720 - 360}deg)`,
          opacity: 0
        }
      ], { duration: 900, easing: "cubic-bezier(0.15, 0.65, 0.35, 1)" });
      animation.onfinish = () => piece.remove();
    }
  }
}
