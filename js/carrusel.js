// Carrusel de imágenes en el hero
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 4000; // 4 segundos
    
    // Función para mostrar un slide específico
    function showSlide(index) {
        // Ocultar todos los slides
        slides.forEach(slide => {
            slide.classList.remove('active-slide');
        });
        
        // Remover clase active de todos los indicadores
        indicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        // Mostrar slide actual
        slides[index].classList.add('active-slide');
        indicators[index].classList.add('active');
        currentSlide = index;
    }
    
    // Función para avanzar al siguiente slide
    function nextSlide() {
        let nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }
    
    // Función para retroceder al slide anterior
    function prevSlide() {
        let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(prevIndex);
    }
    
    // Iniciar carrusel automático
    function startCarousel() {
        slideInterval = setInterval(nextSlide, slideDuration);
    }
    
    // Detener carrusel automático
    function stopCarousel() {
        clearInterval(slideInterval);
    }
    
    // Event listeners para botones de control
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            stopCarousel();
            nextSlide();
            startCarousel();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            stopCarousel();
            prevSlide();
            startCarousel();
        });
    }
    
    // Event listeners para indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            stopCarousel();
            showSlide(index);
            startCarousel();
        });
    });
    
    // Pausar carrusel al pasar el mouse
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', stopCarousel);
        carouselContainer.addEventListener('mouseleave', startCarousel);
    }
    
    // Iniciar carrusel
    if (slides.length > 0) {
        startCarousel();
    }
});