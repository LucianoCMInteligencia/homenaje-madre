document.addEventListener('DOMContentLoaded', function() {
    const tributeSection = document.querySelector('.tribute');
    tributeSection.style.opacity = '0';
    tributeSection.style.transform = 'translateY(20px)';
    tributeSection.style.transition = 'opacity 1s ease, transform 1s ease';

    setTimeout(() => {
        tributeSection.style.opacity = '1';
        tributeSection.style.transform = 'translateY(0)';
    }, 500);

    // Agregar efecto de brillo a la imagen de la madre
    const heroImage = document.querySelector('.hero-image');
    heroImage.addEventListener('mouseenter', () => {
        heroImage.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.8)';
    });
    heroImage.addEventListener('mouseleave', () => {
        heroImage.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
    });
});