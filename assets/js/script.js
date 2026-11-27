/**
 * Al Marfa Property Development W.L.L.
 * Main JavaScript Controller
 */

$(document).ready(function() {
    'use strict';

    // 1. Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 80,
            easing: 'ease-out-cubic'
        });
    }

    // 2. Sticky Header Behavior
    var $header = $('.main-header');
    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 60) {
            $header.addClass('scrolled');
        } else {
            $header.removeClass('scrolled');
        }

        // Back to top button visibility
        if ($(this).scrollTop() > 400) {
            $('.back-to-top').addClass('active');
        } else {
            $('.back-to-top').removeClass('active');
        }
    });

    // 3. Mobile Navigation Menu Toggle
    $('.menu-toggle').on('click', function(e) {
        e.stopPropagation();
        $(this).toggleClass('active');
        $('.nav-menu').slideToggle(280);
    });

    // Mobile Dropdown Click Toggle
    $('.nav-dropdown > a').on('click', function(e) {
        if ($(window).width() <= 768) {
            e.preventDefault();
            $(this).parent('.nav-dropdown').toggleClass('open');
            $(this).siblings('.dropdown-menu').slideToggle(200);
        }
    });

    // Close menu when clicking outside on mobile
    $(document).on('click', function(e) {
        if ($(window).width() <= 768) {
            if (!$(e.target).closest('.navbar').length) {
                $('.nav-menu').slideUp(200);
                $('.menu-toggle').removeClass('active');
            }
        }
    });

    // 4. Hero Carousel
    var $heroSlider = $('.hero-slider');
    var $slides = $heroSlider.find('.slide');
    var $dotsContainer = $('.hero-dots');
    var currentSlide = 0;
    var slideCount = $slides.length;
    var slideInterval = null;

    if (slideCount > 0) {
        // Build dots
        $dotsContainer.empty();
        $slides.each(function(index) {
            var $dot = $('<span></span>');
            if (index === 0) $dot.addClass('active');
            $dot.on('click', function() {
                stopAutoSlide();
                goToSlide(index);
                startAutoSlide();
            });
            $dotsContainer.append($dot);
        });

        function goToSlide(index) {
            $slides.removeClass('active');
            $dotsContainer.find('span').removeClass('active');

            currentSlide = (index + slideCount) % slideCount;
            $slides.eq(currentSlide).addClass('active');
            $dotsContainer.find('span').eq(currentSlide).addClass('active');
        }

        function nextSlide() {
            goToSlide(currentSlide + 1);
        }

        function prevSlide() {
            goToSlide(currentSlide - 1);
        }

        function startAutoSlide() {
            stopAutoSlide();
            if (slideCount > 1) {
                slideInterval = setInterval(nextSlide, 6000);
            }
        }

        function stopAutoSlide() {
            if (slideInterval) clearInterval(slideInterval);
        }

        $('.hero-nav-btn.next').on('click', function() {
            stopAutoSlide();
            nextSlide();
            startAutoSlide();
        });

        $('.hero-nav-btn.prev').on('click', function() {
            stopAutoSlide();
            prevSlide();
            startAutoSlide();
        });

        $heroSlider.on('mouseenter', stopAutoSlide).on('mouseleave', startAutoSlide);
        startAutoSlide();
    }

    // 5. Animated Number Counters
    var counted = false;
    var $statsSection = $('.hero-stats');

    function checkCounter() {
        if (!counted && $statsSection.length) {
            var oTop = $statsSection.offset().top - window.innerHeight;
            if ($(window).scrollTop() > oTop) {
                $('.stat-number').each(function() {
                    var $this = $(this);
                    var countTo = parseInt($this.text(), 10);
                    if (isNaN(countTo)) return;

                    $({ countNum: 0 }).animate({
                        countNum: countTo
                    }, {
                        duration: 1800,
                        easing: 'swing',
                        step: function() {
                            $this.text(Math.floor(this.countNum));
                        },
                        complete: function() {
                            $this.text(this.countNum);
                        }
                    });
                });
                counted = true;
            }
        }
    }

    $(window).on('scroll', checkCounter);
    checkCounter();

    // 6. Portfolio Filtering Tabs
    $('.portfolio-tabs .tab-btn').on('click', function() {
        var filter = $(this).data('filter');
        $('.portfolio-tabs .tab-btn').removeClass('active');
        $(this).addClass('active');

        if (filter === 'all') {
            $('.project-card').fadeIn(350);
        } else {
            $('.project-card').each(function() {
                if ($(this).data('category') === filter) {
                    $(this).fadeIn(350);
                } else {
                    $(this).fadeOut(200);
                }
            });
        }
    });

    // 7. Interactive Systemic FM Nodes hover effect
    $('.hub-node-card').on('mouseenter', function() {
        var nodeName = $(this).find('h4').text();
        $('.hub-center .hub-title').text(nodeName);
        $('.hub-center .hub-sub').text('CONNECTED & MONITORED');
    }).on('mouseleave', function() {
        $('.hub-center .hub-title').text('Al Marfa');
        $('.hub-center .hub-sub').text('SYSTEMIC FM HUB');
    });

    // 8. Contact Form Handling
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        var $form = $(this);
        var $btn = $form.find('button[type="submit"]');
        var originalBtnHtml = $btn.html();

        $btn.html('<i class="fas fa-spinner fa-spin"></i> Processing Request...').prop('disabled', true);

        setTimeout(function() {
            $btn.html(originalBtnHtml).prop('disabled', false);
            showToast('Thank you! Your inquiry has been sent to Al Marfa. Our Doha team will reach out shortly.');
            $form[0].reset();
        }, 1000);
    });

    // Toast notification function
    function showToast(message) {
        var $toast = $('#alertToast');
        if (!$toast.length) {
            $toast = $('<div id="alertToast" class="alert-toast"><i class="fas fa-check-circle"></i><span class="toast-msg"></span></div>');
            $('body').append($toast);
        }
        $toast.find('.toast-msg').text(message);
        $toast.addClass('show');

        setTimeout(function() {
            $toast.removeClass('show');
        }, 5000);
    }

    // 9. Back to Top Scroll
    $('.back-to-top').on('click', function(e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 600);
    });

    // Smooth scroll for anchor tags
    $('a[href^="#"]:not([href="#"])').on('click', function(e) {
        var target = $(this.hash);
        if (target.length) {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: target.offset().top - 85
            }, 600);
        }
    });

    // 10. Highlight Current Navigation Page
    var currentPath = window.location.pathname.split('/').pop() || 'index.html';
    $('.nav-menu > li > a').each(function() {
        var href = $(this).attr('href');
        if (href === currentPath || (currentPath === '' && href === 'index.html')) {
            $(this).addClass('active');
        }
    });

});
