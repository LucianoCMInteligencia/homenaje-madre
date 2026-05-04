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

    // Crear overlay de zoom
    const zoomOverlay = document.createElement('div');
    zoomOverlay.className = 'zoom-overlay';
    zoomOverlay.innerHTML = '<img src="" alt="Zoom">';
    document.body.appendChild(zoomOverlay);

    const zoomImg = zoomOverlay.querySelector('img');
    let closeTimeout;

    // Función para mostrar zoom
    function showZoom(imageSrc) {
        clearTimeout(closeTimeout);
        zoomImg.src = imageSrc;
        zoomOverlay.classList.add('active');
    }

    // Función para cerrar zoom con delay
    function closeZoom() {
        closeTimeout = setTimeout(() => {
            zoomOverlay.classList.remove('active');
        }, 100);
    }

    // Agregar zoom a todas las imágenes del body (excepto las del overlay)
    document.querySelectorAll('img').forEach(img => {
        // Excluir la imagen del overlay
        if (img.parentElement === zoomOverlay) return;
        
        img.addEventListener('mouseenter', function() {
            showZoom(this.src);
        });
        img.addEventListener('mouseleave', closeZoom);
    });

    // Mantener zoom abierto mientras el ratón esté sobre el overlay
    zoomOverlay.addEventListener('mouseenter', function() {
        clearTimeout(closeTimeout);
    });

    zoomOverlay.addEventListener('mouseleave', closeZoom);

    // Cerrar zoom con la tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            clearTimeout(closeTimeout);
            zoomOverlay.classList.remove('active');
        }
    });
});