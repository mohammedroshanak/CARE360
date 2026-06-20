/* ==========================================================================
   Care 360 - Premium Modern Healthcare Interactive Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. Mobile Navigation & Header Scroll State
    // ==========================================================================
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Header scroll background toggle
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile drawer toggle
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
        // Prevent body scrolling when menu is open
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu drawer on nav link selection
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('open');
            navMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });


    // ==========================================================================
    // 2. Scroll Reveal Animations (Intersection Observer)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-fade-up');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // ==========================================================================
    // 3. Card Mouse-Follow Radial Glow Coordinates
    // ==========================================================================
    const glowCards = document.querySelectorAll('.glow-card');

    glowCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });


    // ==========================================================================
    // 4. Magnetic CTA Buttons Hover Displacement
    // ==========================================================================
    const magneticBtns = document.querySelectorAll('.magnetic-btn');

    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            // Center of the button
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            // Mouse distance from center
            const distX = e.clientX - centerX;
            const distY = e.clientY - centerY;

            // Apply a fractional pull force
            const pullForce = 0.25;
            btn.style.transform = `translate(${distX * pullForce}px, ${distY * pullForce}px) scale(1.03)`;
            btn.style.transition = 'transform 0.1s ease-out';
        });

        btn.addEventListener('mouseleave', () => {
            // Smoothly ease back to rest
            btn.style.transform = 'translate(0, 0) scale(1)';
            btn.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        });
    });

    // Ripple effect on click for premium feedback
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn');
        if (!btn) return;

        const circle = document.createElement('span');
        const diameter = Math.max(btn.clientWidth, btn.clientHeight);
        const radius = diameter / 2;

        const rect = btn.getBoundingClientRect();
        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${e.clientX - rect.left - radius}px`;
        circle.style.top = `${e.clientY - rect.top - radius}px`;
        circle.classList.add('ripple');

        // Remove old ripples
        const ripple = btn.querySelector('.ripple');
        if (ripple) {
            ripple.remove();
        }

        btn.appendChild(circle);
    });


    // ==========================================================================
    // 5. Patient Journey Interactive Timeline & Scroll Height Tracker
    // ==========================================================================
    const journeySection = document.getElementById('journey');
    const timelineProgress = document.getElementById('timeline-progress');
    const timelineSteps = document.querySelectorAll('.timeline-step');

    window.addEventListener('scroll', () => {
        if (!journeySection || !timelineProgress) return;

        const sectionRect = journeySection.getBoundingClientRect();
        const sectionHeight = journeySection.offsetHeight;
        const windowHeight = window.innerHeight;

        // Calculate scroll progress percentage relative to the timeline section
        // Starts filling when the section top enters the bottom 30% of the screen
        const startPoint = windowHeight * 0.7;
        const scrolledDistance = startPoint - sectionRect.top;
        
        let progressPercent = 0;
        
        if (scrolledDistance > 0) {
            progressPercent = (scrolledDistance / (sectionHeight - windowHeight * 0.4)) * 100;
            progressPercent = Math.min(Math.max(progressPercent, 0), 100);
        }

        timelineProgress.style.height = `${progressPercent}%`;

        // Highlight timeline steps sequentially as they cross the center threshold
        timelineSteps.forEach(step => {
            const stepRect = step.getBoundingClientRect();
            const triggerPoint = windowHeight * 0.65; // Screen center trigger line

            if (stepRect.top < triggerPoint) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
    });


    // ==========================================================================
    // 6. Statistics Counter Scroll-Driven Numerical Animation
    // ==========================================================================
    const statsSection = document.getElementById('stats');
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersStarted = false;

    const startCounters = () => {
        statNumbers.forEach(num => {
            const target = parseInt(num.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds
            const startTime = performance.now();

            const updateCounter = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out quad formula for smooth decelerating counters
                const easeProgress = progress * (2 - progress);
                
                const currentValue = Math.floor(easeProgress * target);
                
                // Format with commas if >= 1000
                if (currentValue >= 1000) {
                    num.textContent = currentValue.toLocaleString();
                } else {
                    num.textContent = currentValue;
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    num.textContent = target >= 1000 ? target.toLocaleString() : target;
                }
            };

            requestAnimationFrame(updateCounter);
        });
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersStarted) {
                countersStarted = true;
                startCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }


    // ==========================================================================
    // 7. Book Test System Modal Popup Layout controls
    // ==========================================================================
    const modal = document.getElementById('book-test-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalTriggerBtns = document.querySelectorAll('.trigger-modal');
    const bookingServiceSelect = document.getElementById('booking-service');

    const openModal = (prefillService = '') => {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';

        // Pre-select service dropdown if requested from a context button
        if (prefillService && bookingServiceSelect) {
            for (let i = 0; i < bookingServiceSelect.options.length; i++) {
                if (bookingServiceSelect.options[i].value === prefillService) {
                    bookingServiceSelect.selectedIndex = i;
                    break;
                }
            }
        }
        
        // Trap keyboard focus for accessibility
        modalCloseBtn.focus();
    };

    const closeModal = () => {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    };

    // Bind triggers to open modal
    modalTriggerBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            // Look for service/package data parameters
            const service = btn.getAttribute('data-service') || btn.getAttribute('data-package') || '';
            openModal(service);
        });
    });

    modalCloseBtn.addEventListener('click', closeModal);

    // Close on overlay clicking
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });


    // ==========================================================================
    // 8. Testimonials Draggable Carousel Slider
    // ==========================================================================
    const slider = document.getElementById('testimonial-slider');
    const dotsContainer = document.getElementById('slider-dots');
    const slides = document.querySelectorAll('.testimonial-slide');
    
    if (slider && slides.length > 0) {
        let currentSlide = 0;
        let isDragging = false;
        let startX = 0;
        let currentTranslate = 0;
        let prevTranslate = 0;
        let animationID = 0;
        let autoPlayInterval;

        // Generate dots dynamically
        slides.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (idx === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(idx));
            dotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.dot');

        const updateDots = () => {
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentSlide);
            });
        };

        const goToSlide = (index) => {
            currentSlide = index;
            currentTranslate = -currentSlide * slider.offsetWidth;
            prevTranslate = currentTranslate;
            slider.style.transform = `translateX(${currentTranslate}px)`;
            slider.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
            updateDots();
        };

        // Drag/Swipe Functionality
        const dragStart = (e) => {
            isDragging = true;
            startX = getPositionX(e);
            slider.style.transition = 'none';
            clearInterval(autoPlayInterval); // Pause autoplay on drag
            animationID = requestAnimationFrame(animation);
        };

        const dragMove = (e) => {
            if (!isDragging) return;
            const currentPosition = getPositionX(e);
            const diffX = currentPosition - startX;
            currentTranslate = prevTranslate + diffX;
        };

        const dragEnd = () => {
            isDragging = false;
            cancelAnimationFrame(animationID);
            
            const movedBy = currentTranslate - prevTranslate;

            // Trigger slide transition threshold (100px)
            if (movedBy < -100 && currentSlide < slides.length - 1) {
                currentSlide++;
            } else if (movedBy > 100 && currentSlide > 0) {
                currentSlide--;
            }

            goToSlide(currentSlide);
            startAutoPlay(); // Resume autoplay
        };

        const getPositionX = (e) => {
            return e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        };

        const animation = () => {
            slider.style.transform = `translateX(${currentTranslate}px)`;
            if (isDragging) requestAnimationFrame(animation);
        };

        // Autoplay loop
        const startAutoPlay = () => {
            autoPlayInterval = setInterval(() => {
                currentSlide = (currentSlide + 1) % slides.length;
                goToSlide(currentSlide);
            }, 5000); // Rotate every 5 seconds
        };

        // Drag Event Bindings (Mouse & Touch)
        slider.addEventListener('mousedown', dragStart);
        slider.addEventListener('mousemove', dragMove);
        slider.addEventListener('mouseup', dragEnd);
        slider.addEventListener('mouseleave', () => {
            if (isDragging) dragEnd();
        });

        slider.addEventListener('touchstart', dragStart, { passive: true });
        slider.addEventListener('touchmove', dragMove, { passive: true });
        slider.addEventListener('touchend', dragEnd);

        // Responsive resize recalculation
        window.addEventListener('resize', () => {
            goToSlide(currentSlide);
        });

        // Initialize Slider
        startAutoPlay();
        // Pause slide rotation on hover
        slider.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
        slider.addEventListener('mouseleave', startAutoPlay);
    }


    // ==========================================================================
    // 9. Form Submission, Validation & Custom Success Toast Notifications
    // ==========================================================================
    const toast = document.getElementById('toast-notify');
    const toastCloseBtn = document.getElementById('toast-close-btn');
    const toastTitle = document.getElementById('toast-title');
    const toastMessage = document.getElementById('toast-message');
    
    let toastTimeout;

    const showToast = (title, message) => {
        toastTitle.textContent = title;
        toastMessage.textContent = message;
        toast.classList.add('active');
        
        // Auto-dismiss toast
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('active');
        }, 5000);
    };

    toastCloseBtn.addEventListener('click', () => {
        toast.classList.remove('active');
    });

    // Form Interceptions
    const bookingForm = document.getElementById('booking-form');
    const callbackForm = document.getElementById('quick-callback-form');
    const contactForm = document.getElementById('main-contact-form');

    // Utility: Validate 10 digit Indian mobile numbers
    const validatePhone = (phoneVal) => {
        const phoneRegex = /^[0-9]{10}$/;
        return phoneRegex.test(phoneVal.trim());
    };

    // Callback Request form binding
    const callbackBtn = document.querySelectorAll('.quick-callback-btn');
    callbackBtn.forEach(btn => {
        btn.addEventListener('click', () => {
            // Scroll user down to the callback form bar
            const callbackSection = document.querySelector('.callback-section');
            if (callbackSection) {
                callbackSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                document.getElementById('cb-name').focus();
            }
        });
    });

    // Handle test booking form
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('booking-name').value;
            const phone = document.getElementById('booking-phone').value;
            const service = document.getElementById('booking-service').value;

            if (!validatePhone(phone)) {
                alert('Please enter a valid 10-digit mobile number.');
                return;
            }

            closeModal();
            showToast(
                'Booking Submitted!', 
                `Thank you ${name}. Your reservation request for ${service} has been captured. We will confirm shortly.`
            );
            
            // Clear inputs
            bookingForm.reset();
        });
    }

    // Handle quick callback form
    if (callbackForm) {
        callbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('cb-name').value;
            const phone = document.getElementById('cb-phone').value;

            if (!validatePhone(phone)) {
                alert('Please enter a valid 10-digit mobile number.');
                return;
            }

            showToast(
                'Callback Registered!', 
                `Hello ${name}, our healthcare assistant will ring you at ${phone} within the next 5 minutes.`
            );

            callbackForm.reset();
        });
    }

    // Handle contact page form
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;

            showToast(
                'Enquiry Received!', 
                `Dear ${name}, we have sent a confirmation email to ${email}. Our coordinator will email a custom quote within 2 hours.`
            );

            contactForm.reset();
        });
    }

    // ==========================================================================
    // 10. Phone Mockup App Screen Rotation
    // ==========================================================================
    const phoneItems = document.querySelectorAll('.phone-list-item');
    if (phoneItems.length > 0) {
        let activeIndex = 0;
        setInterval(() => {
            phoneItems[activeIndex].classList.remove('active');
            activeIndex = (activeIndex + 1) % phoneItems.length;
            phoneItems[activeIndex].classList.add('active');
            
            // Scroll the active item into view smoothly if list container overflows
            const container = document.querySelector('.phone-list-container');
            if (container) {
                const activeItem = phoneItems[activeIndex];
                container.scrollTo({
                    top: activeItem.offsetTop - container.offsetTop - 10,
                    behavior: 'smooth'
                });
            }
        }, 3000);
    }

    // ==========================================================================
    // 11. Mouse Parallax for Floating Showcase Elements
    // ==========================================================================
    const appShowcase = document.getElementById('app-showcase');
    const floatingIcons = document.querySelectorAll('.app-floating-icon');
    const phoneFrame = document.querySelector('.phone-frame');
    
    if (appShowcase) {
        appShowcase.addEventListener('mousemove', (e) => {
            const rect = appShowcase.getBoundingClientRect();
            const mouseX = e.clientX - rect.left - rect.width / 2;
            const mouseY = e.clientY - rect.top - rect.height / 2;
            
            // Move floating icons subtly
            floatingIcons.forEach((icon, idx) => {
                const speed = (idx + 1) * 0.05;
                icon.style.transform = `translate(${mouseX * speed}px, ${mouseY * speed}px)`;
            });

            // Adjust phone perspective shift
            if (phoneFrame) {
                const speedX = 0.02;
                const speedY = 0.02;
                phoneFrame.style.transform = `rotateY(${-12 + mouseX * speedX}deg) rotateX(${8 - mouseY * speedY}deg)`;
            }
        });

        appShowcase.addEventListener('mouseleave', () => {
            floatingIcons.forEach((icon) => {
                icon.style.transform = 'translate(0, 0)';
                icon.style.transition = 'transform 0.5s ease-out';
            });
            if (phoneFrame) {
                phoneFrame.style.transform = 'rotateY(-12deg) rotateX(8deg)';
                phoneFrame.style.transition = 'transform 0.5s ease-out';
            }
        });
    }

    // Parallax for Family Health and Wellness images
    const familySection = document.getElementById('family-health');
    const familyImg = document.querySelector('.family-main-img');
    const familyBorder = document.querySelector('.family-gradient-border');

    if (familySection && familyImg && familyBorder) {
        familySection.style.transition = 'none'; // prevent lag
        familySection.addEventListener('mousemove', (e) => {
            const rect = familySection.getBoundingClientRect();
            const mouseX = e.clientX - rect.left - rect.width / 2;
            const mouseY = e.clientY - rect.top - rect.height / 2;

            familyImg.style.transform = `translate(${mouseX * 0.015}px, ${mouseY * 0.015}px)`;
            familyBorder.style.transform = `translate(${mouseX * -0.01}px, ${mouseY * -0.01}px)`;
        });

        familySection.addEventListener('mouseleave', () => {
            familyImg.style.transform = 'translate(0, 0)';
            familyImg.style.transition = 'transform 0.5s ease-out';
            familyBorder.style.transform = 'translate(0, 0)';
            familyBorder.style.transition = 'transform 0.5s ease-out';
        });
    }

    // ==========================================================================
    // 12. Scroll Parallax for Background Decorative SVG Graphics
    // ==========================================================================
    const parallaxItems = document.querySelectorAll('.parallax-item');
    
    if (parallaxItems.length > 0) {
        let isScrollScheduled = false;

        const handleParallax = () => {
            const scrollTop = window.scrollY;
            const windowHeight = window.innerHeight;

            parallaxItems.forEach((item, index) => {
                const parentSection = item.closest('section');
                if (!parentSection) return;

                const sectionRect = parentSection.getBoundingClientRect();
                
                // Only animate parallax if the section is visible on screen
                if (sectionRect.top < windowHeight && sectionRect.bottom > 0) {
                    // Calculate relative scroll position inside the section
                    const scrollProgress = (windowHeight - sectionRect.top) / (windowHeight + sectionRect.height);
                    
                    // Define custom speed factors for different items to create layered depth
                    const speed = (index % 3 + 1) * 20; // moves between 20px and 60px
                    const yTranslation = (scrollProgress - 0.5) * speed;

                    // Apply smooth translation
                    item.style.transform = `translateY(${yTranslation}px)`;
                }
            });

            isScrollScheduled = false;
        };

        window.addEventListener('scroll', () => {
            if (!isScrollScheduled) {
                isScrollScheduled = true;
                requestAnimationFrame(handleParallax);
            }
        }, { passive: true });

        // Trigger once on page load to initialize alignment
        handleParallax();
    }
});
