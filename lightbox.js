/**
 * HIMERA - Menu Lightbox
 * Click to enlarge menu images in a modal overlay
 */

(function() {
    'use strict';

    // Initialize lightbox when DOM is loaded
    document.addEventListener('DOMContentLoaded', function() {
        initLightbox();
    });

    function initLightbox() {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxCaption = document.getElementById('lightbox-caption');
        const closeBtn = document.querySelector('.lightbox-close');
        const menuItems = document.querySelectorAll('.menu-item');

        if (!lightbox || menuItems.length === 0) {
            return; // Exit if lightbox elements don't exist
        }

        // Open lightbox when menu item is clicked
        menuItems.forEach(function(item) {
            item.addEventListener('click', function() {
                const menuSrc = this.getAttribute('data-menu');
                const imgAlt = this.querySelector('.menu-image').getAttribute('alt');

                openLightbox(menuSrc, imgAlt);
            });

            // Keyboard accessibility
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', 'Открыть меню в полном размере');

            item.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const menuSrc = this.getAttribute('data-menu');
                    const imgAlt = this.querySelector('.menu-image').getAttribute('alt');
                    openLightbox(menuSrc, imgAlt);
                }
            });
        });

        // Close lightbox when close button is clicked
        if (closeBtn) {
            closeBtn.addEventListener('click', closeLightbox);
        }

        // Close lightbox when clicking outside the image
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Close lightbox with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && lightbox.style.display === 'block') {
                closeLightbox();
            }
        });

        // Functions
        function openLightbox(src, caption) {
            lightbox.style.display = 'block';
            lightboxImg.src = src;
            lightboxCaption.textContent = caption || '';

            // Prevent body scroll when lightbox is open
            document.body.style.overflow = 'hidden';

            // Focus management for accessibility
            closeBtn.focus();

            // Add fade-in animation
            lightbox.style.opacity = '0';
            setTimeout(function() {
                lightbox.style.transition = 'opacity 0.3s ease';
                lightbox.style.opacity = '1';
            }, 10);
        }

        function closeLightbox() {
            // Add fade-out animation
            lightbox.style.opacity = '0';

            setTimeout(function() {
                lightbox.style.display = 'none';
                lightboxImg.src = '';
                lightboxCaption.textContent = '';

                // Restore body scroll
                document.body.style.overflow = 'auto';
            }, 300);
        }

        // Preload images for faster display
        menuItems.forEach(function(item) {
            const menuSrc = item.getAttribute('data-menu');
            const img = new Image();
            img.src = menuSrc;
        });
    }

})();
