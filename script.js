document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('name-form');
    const inputCard = document.getElementById('input-card');
    const welcomeCard = document.getElementById('welcome-card');
    const nameInput = document.getElementById('name-input');
    const displayName = document.getElementById('display-name');
    const resetBtn = document.getElementById('reset-btn');

    // Make sure we start with focus
    nameInput.focus();

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = nameInput.value.trim();
        if (!name) return;

        // Animate button
        const submitBtn = document.getElementById('submit-btn');
        submitBtn.style.transform = 'scale(0.95)';
        setTimeout(() => submitBtn.style.transform = '', 150);

        // Update the display name
        displayName.textContent = name;

        // Transition out the input card
        inputCard.classList.add('hide');

        // Wait for the outgoing animation, then show welcome card
        setTimeout(() => {
            inputCard.style.display = 'none';
            welcomeCard.style.display = 'block';

            // Force reflow
            void welcomeCard.offsetWidth;

            // Transition in
            welcomeCard.classList.remove('hide');

            // Trigger the confetti splash
            setTimeout(fireConfetti, 300);

            // Maybe a second burst
            setTimeout(fireConfetti, 800);
        }, 500);
    });

    resetBtn.addEventListener('click', () => {
        // Transition back
        welcomeCard.classList.add('hide');

        setTimeout(() => {
            welcomeCard.style.display = 'none';
            inputCard.style.display = 'block';

            // Force reflow
            void inputCard.offsetWidth;

            inputCard.classList.remove('hide');

            // Reset the form
            nameInput.value = '';
            setTimeout(() => nameInput.focus(), 600);
        }, 500);
    });

    function fireConfetti() {
        if (typeof confetti === 'undefined') return;

        // A realistic confetti explosion
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            // since particles fall down, start a bit higher than random
            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
                colors: ['#ec4899', '#8b5cf6', '#f472b6', '#c084fc', '#fdf2f8']
            }));
            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
                colors: ['#ec4899', '#8b5cf6', '#f472b6', '#c084fc', '#fdf2f8']
            }));
        }, 250);

        // Initial big burst
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#ec4899', '#8b5cf6', '#f472b6', '#c084fc', '#ffffff']
        });
    }
});
