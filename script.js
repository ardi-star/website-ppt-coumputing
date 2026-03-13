// Slide Navigation
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

// Initialize presentation
document.addEventListener('DOMContentLoaded', function() {
    updateSlides();
    initTextAnimation(); // Inisialisasi animasi teks slide 1
});

// Next Slide
function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
        updateSlides();
    }
}

// Previous Slide
function prevSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlides();
    }
}

// Update slide visibility
function updateSlides() {
    slides.forEach((slide, index) => {
        if (index === currentSlide) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });
    updateNavButtons();
}

// Update navigation button states
function updateNavButtons() {
    const prevBtn = document.querySelector('.nav button:first-child');
    const nextBtn = document.querySelector('.nav button:last-child');
    
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === totalSlides - 1;
    
    prevBtn.style.opacity = currentSlide === 0 ? '0.5' : '1';
    nextBtn.style.opacity = currentSlide === totalSlides - 1 ? '0.5' : '1';
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        prevSlide();
    }
});

// Text Animation untuk Slide 1
function initTextAnimation() {
    const cyberSpans = document.querySelectorAll('.cyber-title span');
    cyberSpans.forEach((span, index) => {
        span.style.animationDelay = `${index * 0.05}s`;
        span.classList.add('animate');
    });
}

// Restart animasi saat kembali ke slide 1
function restartTextAnimation() {
    const cyberSpans = document.querySelectorAll('.cyber-title span');
    cyberSpans.forEach(span => {
        span.classList.remove('animate');
        void span.offsetWidth; // Trigger reflow
        span.classList.add('animate');
    });
}

// Monitor slide change untuk restart animasi
const observer = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
            const slide = mutation.target;
            if (slide.classList.contains('active') && slide.classList.contains('intro')) {
                setTimeout(restartTextAnimation, 100);
            }
        }
    });
});

slides.forEach(slide => {
    observer.observe(slide, { attributes: true });
});

// Tambahkan di akhir script.js yang sudah ada:
function handleSlide2Scroll() {
    const slide2 = document.querySelector('.slide:nth-child(2)');
    if (slide2 && slide2.classList.contains('active')) {
        setTimeout(() => {
            slide2.scrollTop = 0;
        }, 300);
    }
}

// Update fungsi updateSlides()
function updateSlides() {
    slides.forEach((slide, index) => {
        if (index === currentSlide) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });
    
    // Auto scroll untuk slide 2
    if (currentSlide === 1) {
        handleSlide2Scroll();
    }
    
    updateNavButtons();
}