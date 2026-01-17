/**
 * HIMERA - Reviews Carousel
 * Smooth continuous scrolling carousel with pause on hover
 */

(function() {
    'use strict';

    // Initialize carousel when DOM is loaded
    document.addEventListener('DOMContentLoaded', function() {
        initReviewsCarousel();
    });

    function initReviewsCarousel() {
        const carousel = document.querySelector('.reviews-carousel');

        if (!carousel) {
            return; // Exit if carousel doesn't exist on this page
        }

        // Clone review cards for seamless infinite loop
        const reviewCards = carousel.querySelectorAll('.review-card');
        const cardsArray = Array.from(reviewCards);

        // We already have duplicates in HTML, but ensure smooth loop
        // by checking if we have enough cards for continuous scroll
        const totalCards = reviewCards.length;

        // Adjust animation speed based on number of cards
        // More cards = slower animation for better readability
        const baseSpeed = 60; // seconds
        const speedAdjustment = totalCards > 15 ? baseSpeed * 1.5 : baseSpeed;

        carousel.style.animationDuration = speedAdjustment + 's';

        // Pause on hover - handled by CSS
        // But we can add additional touch/mobile support

        let isPaused = false;
        let touchStartX = 0;
        let touchEndX = 0;

        // Pause on mouse enter
        carousel.addEventListener('mouseenter', function() {
            isPaused = true;
        });

        // Resume on mouse leave
        carousel.addEventListener('mouseleave', function() {
            isPaused = false;
        });

        // Touch support for mobile
        carousel.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
            carousel.style.animationPlayState = 'paused';
        }, { passive: true });

        carousel.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;

            // Resume animation after a brief delay
            setTimeout(function() {
                if (!isPaused) {
                    carousel.style.animationPlayState = 'running';
                }
            }, 300);
        }, { passive: true });

        // Accessibility: Pause when any card receives focus
        const allCards = carousel.querySelectorAll('.review-card');
        allCards.forEach(function(card) {
            card.setAttribute('tabindex', '0');

            card.addEventListener('focus', function() {
                carousel.style.animationPlayState = 'paused';
            });

            card.addEventListener('blur', function() {
                if (!isPaused) {
                    carousel.style.animationPlayState = 'running';
                }
            });
        });

        // Performance optimization: Reduce animation when tab is not visible
        document.addEventListener('visibilitychange', function() {
            if (document.hidden) {
                carousel.style.animationPlayState = 'paused';
            } else {
                if (!isPaused) {
                    carousel.style.animationPlayState = 'running';
                }
            }
        });
    }

})();
