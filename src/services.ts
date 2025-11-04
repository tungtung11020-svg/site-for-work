interface MousePosition {
    x: number;
    y: number;
}

class ServicesPage {
    private serviceCards: NodeListOf<HTMLElement>;
    private buttons: NodeListOf<HTMLElement>;

    constructor() {
        this.serviceCards = document.querySelectorAll('.service-card');
        this.buttons = document.querySelectorAll('.glass-button');
        this.init();
    }

    private init(): void {
        this.setupCardMouseTracking();
        this.setupButtonsAccessibility();
        this.handleTelegramLink();
    }

    private setupCardMouseTracking(): void {
        this.serviceCards.forEach((card) => {
            card.addEventListener('mousemove', (e: MouseEvent) => {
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

    private setupButtonsAccessibility(): void {
        this.buttons.forEach((button) => {
            button.addEventListener('keydown', (e: KeyboardEvent) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    (button as HTMLAnchorElement).click();
                }
            });
        });
    }

    private handleTelegramLink(): void {
        const telegramButton = document.querySelector('.secondary-button') as HTMLAnchorElement;
        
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
