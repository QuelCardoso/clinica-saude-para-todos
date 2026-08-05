document.addEventListener('DOMContentLoaded', () => {
    const btnIncreaseFont = document.getElementById('btn-increase-font');
    const btnDecreaseFont = document.getElementById('btn-decrease-font');
    const btnToggleContrast = document.getElementById('btn-toggle-contrast');

    let currentFontSize = 18;
    const minFontSize = 14;
    const maxFontSize = 26;

    // Aumentar Fonte
    if (btnIncreaseFont) {
        btnIncreaseFont.addEventListener('click', () => {
            if (currentFontSize < maxFontSize) {
                currentFontSize += 2;
                document.documentElement.style.fontSize = `${currentFontSize}px`;
            }
        });
    }

    // Diminuir Fonte
    if (btnDecreaseFont) {
        btnDecreaseFont.addEventListener('click', () => {
            if (currentFontSize > minFontSize) {
                currentFontSize -= 2;
                document.documentElement.style.fontSize = `${currentFontSize}px`;
            }
        });
    }

    // Alternar Alto Contraste
    if (btnToggleContrast) {
        btnToggleContrast.addEventListener('click', () => {
            document.body.classList.toggle('high-contrast');
            const isHighContrast = document.body.classList.contains('high-contrast');
            btnToggleContrast.setAttribute('aria-pressed', isHighContrast);
        });
    }
});