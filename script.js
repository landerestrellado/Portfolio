// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Certificate image lightbox
document.querySelectorAll('.cert-image').forEach(img => {
    img.addEventListener('click', function() {
        // Create lightbox overlay
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="close-lightbox">&times;</span>
                <img src="${this.src}" alt="${this.alt}">
            </div>
        `;
        document.body.appendChild(lightbox);
        
        // Close lightbox on click
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox || e.target.className === 'close-lightbox') {
                document.body.removeChild(lightbox);
            }
        });
    });
});

// Project slideshow functionality
function changeSlide(button, direction) {
    const slideshow = button.closest('.project-slideshow');
    const slides = slideshow.querySelectorAll('.slide');
    let currentIndex = Array.from(slides).findIndex(slide => slide.classList.contains('active'));
    
    slides[currentIndex].classList.remove('active');
    
    currentIndex += direction;
    
    if (currentIndex >= slides.length) {
        currentIndex = 0;
    } else if (currentIndex < 0) {
        currentIndex = slides.length - 1;
    }
    
    slides[currentIndex].classList.add('active');
    updateDots(slideshow, currentIndex);
}

function updateDots(slideshow, activeIndex) {
    const dots = slideshow.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index === activeIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function goToSlide(slideshow, index) {
    const slides = slideshow.querySelectorAll('.slide');
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
    updateDots(slideshow, index);
}

// Initialize dots for each project slideshow
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.project-slideshow').forEach(slideshow => {
        const slides = slideshow.querySelectorAll('.slide');
        const dotsContainer = slideshow.querySelector('.slide-dots');
        
        slides.forEach((slide, index) => {
            const dot = document.createElement('span');
            dot.className = 'dot';
            if (index === 0) dot.classList.add('active');
            
            dot.addEventListener('click', function() {
                goToSlide(slideshow, index);
            });
            
            dotsContainer.appendChild(dot);
        });
    });
});