class ServicesPage {
    constructor() {
        this.serviceCards = document.querySelectorAll('.service-card');
        this.buttons = document.querySelectorAll('.glass-button');
        this.init();
    }

    init() {
        this.setupCardMouseTracking();
        this.setupButtonsAccessibility();
        this.handleTelegramLink();
    }

    setupCardMouseTracking() {
        this.serviceCards.forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const xPercent = (x / rect.width) * 100;
                const yPercent = (y / rect.height) * 100;

                card.style.setProperty('--pointer-x', `${xPercent}%`);
                card.style.setProperty('--pointer-y', `${yPercent}%`);
            });

            card.addEventListener('mouseleave', () => {
                card.style.setProperty('--pointer-x', '50%');
                card.style.setProperty('--pointer-y', '50%');
            });
        });
    }

    setupButtonsAccessibility() {
        this.buttons.forEach((button) => {
            button.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    button.click();
                }
            });
        });
    }

    handleTelegramLink() {
        const telegramButton = document.querySelector('.secondary-button');

        if (telegramButton) {
            telegramButton.addEventListener('click', (e) => {
                const href = telegramButton.getAttribute('href');

                if (href && href.includes('t.me')) {
                    console.log('Opening Telegram:', href);
                } else {
                    console.warn('Telegram link is not properly configured');
                }
            });
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ServicesPage();
});
