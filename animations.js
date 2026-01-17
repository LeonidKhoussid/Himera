/**
 * HIMERA - Cinematic Scroll Animations
 * Parallax, depth-based transitions, staggered reveals
 */

(function() {
    'use strict';

    let rafId = null;
    let scrollY = 0;
    let lastScrollY = 0;

    // Initialize all animations
    document.addEventListener('DOMContentLoaded', function() {
        initParallax();
        initScrollReveal();
        initDepthTransitions();
        initSmoothScroll();
        startScrollListener();
    });

    // Smooth scroll listener with RAF
    function startScrollListener() {
        function onScroll() {
            scrollY = window.pageYOffset || document.documentElement.scrollTop;

            if (Math.abs(scrollY - lastScrollY) > 1) {
                updateParallax();
                updateScrollReveal();
                updateDepthTransitions();
                lastScrollY = scrollY;
            }

            rafId = requestAnimationFrame(onScroll);
        }

        rafId = requestAnimationFrame(onScroll);
    }

    // ============================================
    // PARALLAX EFFECTS
    // ============================================

    let parallaxElements = [];

    function initParallax() {
        // Hero parallax layers
        const heroOverlay = document.querySelector('.hero-overlay');
        const heroContent = document.querySelector('.hero-content');
        const scrollIndicator = document.querySelector('.scroll-indicator');

        if (heroOverlay) {
            parallaxElements.push({
                el: heroOverlay,
                speed: 0.5,
                type: 'opacity'
            });
        }

        if (heroContent) {
            parallaxElements.push({
                el: heroContent,
                speed: 0.3,
                type: 'transform'
            });
        }

        if (scrollIndicator) {
            parallaxElements.push({
                el: scrollIndicator,
                speed: 0.8,
                type: 'opacity'
            });
        }

        // Section headers parallax
        const sectionHeaders = document.querySelectorAll('.section-header');
        sectionHeaders.forEach(function(header) {
            parallaxElements.push({
                el: header,
                speed: 0.15,
                type: 'transform'
            });
        });
    }

    function updateParallax() {
        parallaxElements.forEach(function(item) {
            const rect = item.el.getBoundingClientRect();
            const elementTop = rect.top;
            const elementHeight = rect.height;
            const windowHeight = window.innerHeight;

            // Only apply parallax when element is in viewport
            if (elementTop < windowHeight && elementTop + elementHeight > 0) {
                const scrollProgress = (windowHeight - elementTop) / (windowHeight + elementHeight);

                if (item.type === 'transform') {
                    const translateY = (scrollProgress - 0.5) * 100 * item.speed;
                    item.el.style.transform = `translateY(${translateY}px)`;
                } else if (item.type === 'opacity') {
                    const opacity = 1 - (scrollProgress * item.speed);
                    item.el.style.opacity = Math.max(0, Math.min(1, opacity));
                }
            }
        });
    }

    // ============================================
    // SCROLL REVEAL - STAGGERED TEXT & ELEMENTS
    // ============================================

    let revealElements = [];

    function initScrollReveal() {
        // Feature cards - staggered reveal
        const featureCards = document.querySelectorAll('.feature-compact, .feature-large');
        featureCards.forEach(function(card, index) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(60px)';
            card.style.transition = 'opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            card.style.transitionDelay = (index * 0.12) + 's';

            revealElements.push({
                el: card,
                revealed: false,
                threshold: 0.15
            });
        });

        // About highlights - staggered
        const highlights = document.querySelectorAll('.highlight-item');
        highlights.forEach(function(item, index) {
            item.style.opacity = '0';
            item.style.transform = 'translateY(40px) scale(0.95)';
            item.style.transition = 'opacity 0.7s ease-out, transform 0.7s ease-out';
            item.style.transitionDelay = (index * 0.15) + 's';

            revealElements.push({
                el: item,
                revealed: false,
                threshold: 0.2
            });
        });

        // Contact cards - staggered from sides
        const contactCards = document.querySelectorAll('.contact-card');
        contactCards.forEach(function(card, index) {
            const direction = index % 2 === 0 ? -40 : 40;
            card.style.opacity = '0';
            card.style.transform = `translateX(${direction}px)`;
            card.style.transition = 'opacity 0.7s ease-out, transform 0.7s ease-out';
            card.style.transitionDelay = (index * 0.1) + 's';

            revealElements.push({
                el: card,
                revealed: false,
                threshold: 0.15
            });
        });

        // Menu items - cascading reveal
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(function(item, index) {
            item.style.opacity = '0';
            item.style.transform = 'translateY(50px) rotateX(10deg)';
            item.style.transition = 'opacity 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
            item.style.transitionDelay = (index * 0.1) + 's';

            revealElements.push({
                el: item,
                revealed: false,
                threshold: 0.1
            });
        });

        // Info cards
        const infoCards = document.querySelectorAll('.info-card');
        infoCards.forEach(function(card, index) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            card.style.transitionDelay = (index * 0.12) + 's';

            revealElements.push({
                el: card,
                revealed: false,
                threshold: 0.2
            });
        });
    }

    function updateScrollReveal() {
        const windowHeight = window.innerHeight;

        revealElements.forEach(function(item) {
            if (item.revealed) return;

            const rect = item.el.getBoundingClientRect();
            const elementTop = rect.top;
            const revealPoint = windowHeight * (1 - item.threshold);

            if (elementTop < revealPoint) {
                item.el.style.opacity = '1';
                item.el.style.transform = 'translateY(0) translateX(0) scale(1) rotateX(0)';
                item.revealed = true;
            }
        });
    }

    // ============================================
    // DEPTH-BASED TRANSITIONS
    // ============================================

    let depthElements = [];

    function initDepthTransitions() {
        // Review cards depth motion
        const reviewCards = document.querySelectorAll('.review-card');
        reviewCards.forEach(function(card) {
            depthElements.push({
                el: card,
                baseScale: 1,
                baseBlur: 0
            });
        });

        // Map container depth
        const mapContainer = document.querySelector('.map-container');
        if (mapContainer) {
            depthElements.push({
                el: mapContainer,
                baseScale: 1,
                baseBlur: 0
            });
        }
    }

    function updateDepthTransitions() {
        const windowHeight = window.innerHeight;

        depthElements.forEach(function(item) {
            const rect = item.el.getBoundingClientRect();
            const elementTop = rect.top;
            const elementCenter = elementTop + (rect.height / 2);
            const viewportCenter = windowHeight / 2;

            // Calculate distance from center
            const distanceFromCenter = Math.abs(elementCenter - viewportCenter);
            const maxDistance = windowHeight;
            const normalizedDistance = Math.min(distanceFromCenter / maxDistance, 1);

            // Scale based on depth (closer to center = larger)
            const scale = 1 - (normalizedDistance * 0.08);

            // Subtle blur for depth (further from center = more blur)
            const blur = normalizedDistance * 2;

            item.el.style.transform = `scale(${scale})`;
            item.el.style.filter = `blur(${blur}px)`;
        });
    }

    // ============================================
    // SMOOTH SCROLL TO ANCHOR
    // ============================================

    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(function(link) {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');

                // Skip empty anchors
                if (href === '#') return;

                const target = document.querySelector(href);
                if (!target) return;

                e.preventDefault();

                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 1200;
                let start = null;

                function animation(currentTime) {
                    if (start === null) start = currentTime;
                    const timeElapsed = currentTime - start;
                    const progress = Math.min(timeElapsed / duration, 1);

                    // Easing function: easeInOutCubic
                    const ease = progress < 0.5
                        ? 4 * progress * progress * progress
                        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

                    window.scrollTo(0, startPosition + (distance * ease));

                    if (timeElapsed < duration) {
                        requestAnimationFrame(animation);
                    }
                }

                requestAnimationFrame(animation);
            });
        });
    }

    // ============================================
    // MOUSE PARALLAX ON HOVER
    // ============================================

    // Large feature card mouse parallax
    const featureLarge = document.querySelector('.feature-large');
    if (featureLarge) {
        featureLarge.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;

            const rotateX = deltaY * -5;
            const rotateY = deltaX * 5;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(0)`;
        });

        featureLarge.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    }

    // Menu items tilt on hover
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(function(item) {
        item.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;

            const rotateX = deltaY * -3;
            const rotateY = deltaX * 3;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // ============================================
    // CLEANUP
    // ============================================

    window.addEventListener('beforeunload', function() {
        if (rafId) {
            cancelAnimationFrame(rafId);
        }
    });

})();
