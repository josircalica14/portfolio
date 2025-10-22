document.addEventListener('DOMContentLoaded', function() {
    let currentIndex = 0;
    const images = document.querySelectorAll('.carousel img');
    const dots = document.querySelectorAll('.dot');
    const totalImages = images.length;
    let autoPlayInterval;

    function showImage(index) {
        images.forEach((img, i) => {
            img.classList.remove('active');
            dots[i].classList.remove('active');
            if (i === index) {
                img.classList.add('active');
                dots[i].classList.add('active');
            }
        });
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % totalImages;
        showImage(currentIndex);
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + totalImages) % totalImages;
        showImage(currentIndex);
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(nextImage, 3000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    document.getElementById('next').addEventListener('click', () => {
        nextImage();
        stopAutoPlay();
        startAutoPlay();
    });

    document.getElementById('prev').addEventListener('click', () => {
        prevImage();
        stopAutoPlay();
        startAutoPlay();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            showImage(currentIndex);
            stopAutoPlay();
            startAutoPlay();
        });
    });

    // Pause on hover
    const carousel = document.querySelector('.carousel');
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            nextImage();
            stopAutoPlay();
            startAutoPlay();
        } else if (e.key === 'ArrowLeft') {
            prevImage();
            stopAutoPlay();
            startAutoPlay();
        }
    });

    // Show the first image initially and start auto-play
    showImage(currentIndex);
    startAutoPlay();
});

