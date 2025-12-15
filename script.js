document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('start-screen');
    const gameScreen = document.getElementById('game-screen');
    const randomNumberDisplay = document.getElementById('random-number');
    
    // Buttons
    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-btn');
    const homeBtn = document.getElementById('home-btn');

    // Function to generate random number 0-100
    const generateNumber = () => {
        return Math.floor(Math.random() * 101); // 0 to 100
    };

    // Show Game Screen and Generate Number
    const showGame = () => {
        const number = generateNumber();
        startScreen.classList.remove('active');
        startScreen.classList.add('hidden');
        
        gameScreen.classList.remove('hidden');
        gameScreen.classList.add('active'); // Triggers fade in

        // Simple animation effect for numbers
        animateNumber(number);
    };

    // Animate the number roll
    const animateNumber = (finalNumber) => {
        let current = 0;
        const duration = 500; // ms
        const steps = 20;
        const intervalTime = duration / steps;
        
        randomNumberDisplay.classList.remove('pop'); 
        // Trigger reflow
        void randomNumberDisplay.offsetWidth;
        
        const interval = setInterval(() => {
            randomNumberDisplay.textContent = Math.floor(Math.random() * 101);
        }, intervalTime);

        setTimeout(() => {
            clearInterval(interval);
            randomNumberDisplay.textContent = finalNumber;
            // Add pop effect if we had a css class for it, using inline style mostly handled by initial bounce
        }, duration);
    };

    // Reset to Title
    const resetGame = () => {
        gameScreen.classList.remove('active');
        gameScreen.classList.add('hidden');
        
        startScreen.classList.remove('hidden');
        startScreen.classList.add('active');
    };

    // Event Listeners
    startBtn.addEventListener('click', showGame);
    
    nextBtn.addEventListener('click', () => {
        // Re-generate without leaving screen
        // Add a small fade out/in effect
        randomNumberDisplay.style.opacity = '0';
        setTimeout(() => {
            animateNumber(generateNumber());
            randomNumberDisplay.style.opacity = '1';
        }, 200);
    });

    homeBtn.addEventListener('click', resetGame);
});
