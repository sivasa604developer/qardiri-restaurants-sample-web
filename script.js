/* ========================================
   QADIRI GARDEN RESTAURANT — SCRIPTS
   Premium Indian Garden Dining Website
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ========== Preloader ==========
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1200);
    });
    // Fallback: hide preloader after 3s even if load hasn't fired
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 3000);

    // ========== Navbar Scroll Effect ==========
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    function handleScroll() {
        const scrollY = window.scrollY;

        // Navbar background
        if (scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top button
        if (scrollY > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        // Active nav link based on scroll position
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === currentSection) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Back to top click
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ========== Mobile Navigation ==========
    const navToggle = document.getElementById('nav-toggle');
    const mobileOverlay = document.getElementById('mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta');

    function toggleMobileMenu() {
        navToggle.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = mobileOverlay.classList.contains('active') ? 'hidden' : '';
    }

    navToggle.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileOverlay.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    // ========== Hero Particles ==========
    const particlesContainer = document.getElementById('hero-particles');
    
    function createParticles() {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'hero-particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (6 + Math.random() * 6) + 's';
            particle.style.width = (2 + Math.random() * 3) + 'px';
            particle.style.height = particle.style.width;
            particle.style.opacity = (0.2 + Math.random() * 0.5).toString();
            particlesContainer.appendChild(particle);
        }
    }
    createParticles();

    // ========== Counter Animation ==========
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');

        counters.forEach(counter => {
            if (counter.dataset.animated) return;

            const target = parseFloat(counter.getAttribute('data-count'));
            const isDecimal = target % 1 !== 0;
            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out quad
                const eased = 1 - (1 - progress) * (1 - progress);
                const current = eased * target;

                if (isDecimal) {
                    counter.textContent = current.toFixed(1);
                } else {
                    counter.textContent = Math.floor(current).toLocaleString();
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    if (isDecimal) {
                        counter.textContent = target.toFixed(1);
                    } else {
                        counter.textContent = target.toLocaleString();
                    }
                }
            }

            counter.dataset.animated = 'true';
            requestAnimationFrame(updateCounter);
        });
    }

    // ========== Scroll Animations ==========
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger counter animation when hero stats become visible
                if (entry.target.querySelector('.stat-number')) {
                    animateCounters();
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // ========== Menu Data & Tabs ==========
    const menuData = {
        starters: [
            { name: 'Chicken 65', desc: 'Crispy deep-fried chicken marinated in vibrant spices and curry leaves', price: '₹180', badge: 'Popular' },
            { name: 'Paneer Tikka', desc: 'Cottage cheese cubes marinated in tandoori spices, grilled to perfection', price: '₹160', badge: 'Veg', badgeClass: 'veg' },
            { name: 'Mutton Seekh Kebab', desc: 'Minced mutton skewers with aromatic herbs, charcoal grilled', price: '₹220', badge: '' },
            { name: 'Gobi Manchurian', desc: 'Crispy cauliflower florets tossed in a tangy Indo-Chinese sauce', price: '₹140', badge: 'Veg', badgeClass: 'veg' },
            { name: 'Fish Fry', desc: 'Fresh fish fillets coated in masala spices and pan-fried golden', price: '₹200', badge: 'Chef\'s Pick' },
            { name: 'Mushroom Pepper Fry', desc: 'Button mushrooms sautéed with black pepper and aromatic spices', price: '₹150', badge: 'Veg', badgeClass: 'veg' },
        ],
        biryani: [
            { name: 'Chicken Biryani', desc: 'Fragrant basmati rice layered with tender chicken and saffron, dum-cooked', price: '₹220', badge: 'Signature' },
            { name: 'Mutton Biryani', desc: 'Slow-cooked mutton pieces with aromatic rice and whole spices', price: '₹280', badge: 'Best Seller' },
            { name: 'Egg Biryani', desc: 'Perfectly spiced rice with boiled eggs and caramelized onions', price: '₹160', badge: '' },
            { name: 'Veg Biryani', desc: 'Garden-fresh vegetables cooked with fragrant basmati and mint', price: '₹150', badge: 'Veg', badgeClass: 'veg' },
            { name: 'Prawn Biryani', desc: 'Juicy prawns layered with saffron-infused rice and coastal spices', price: '₹320', badge: 'Premium' },
            { name: 'Special Family Biryani', desc: 'Our signature family-size biryani, serves 4–5 guests generously', price: '₹750', badge: 'For Sharing' },
        ],
        mains: [
            { name: 'Butter Chicken', desc: 'Tender chicken in a rich, creamy tomato-butter sauce', price: '₹240', badge: 'Popular' },
            { name: 'Mutton Curry', desc: 'Slow-simmered mutton in a deeply spiced gravy with whole spices', price: '₹280', badge: 'Chef\'s Pick' },
            { name: 'Paneer Butter Masala', desc: 'Soft paneer cubes in a luscious tomato-cashew cream gravy', price: '₹200', badge: 'Veg', badgeClass: 'veg' },
            { name: 'Chicken Chettinad', desc: 'A fiery South Indian specialty with freshly ground Chettinad masala', price: '₹240', badge: 'Spicy' },
            { name: 'Dal Makhani', desc: 'Black lentils slow-cooked overnight with cream and butter', price: '₹160', badge: 'Veg', badgeClass: 'veg' },
            { name: 'Fish Curry', desc: 'Fresh catch simmered in tangy tamarind and coconut curry', price: '₹260', badge: '' },
        ],
        tandoori: [
            { name: 'Tandoori Chicken', desc: 'Half chicken marinated in yogurt-spice blend, clay-oven roasted', price: '₹280', badge: 'Signature' },
            { name: 'Tandoori Prawns', desc: 'King prawns marinated in tandoori masala, grilled over charcoal', price: '₹350', badge: 'Premium' },
            { name: 'Chicken Malai Tikka', desc: 'Creamy, mildly spiced chicken pieces with a melt-in-mouth texture', price: '₹220', badge: 'Popular' },
            { name: 'Paneer Malai Tikka', desc: 'Rich and creamy paneer tikka with cashew and cream marinade', price: '₹200', badge: 'Veg', badgeClass: 'veg' },
            { name: 'Tangdi Kebab', desc: 'Juicy chicken drumsticks marinated and roasted in the tandoor', price: '₹240', badge: '' },
            { name: 'Stuffed Naan Platter', desc: 'Assorted stuffed naans — garlic, cheese, keema & aloo', price: '₹180', badge: 'For Sharing' },
        ],
        desserts: [
            { name: 'Gulab Jamun', desc: 'Soft milk-solid dumplings soaked in rose-cardamom sugar syrup', price: '₹80', badge: 'Classic' },
            { name: 'Phirni', desc: 'Creamy ground rice pudding with saffron and crushed pistachios', price: '₹90', badge: '' },
            { name: 'Ice Cream Falooda', desc: 'Rose-flavored vermicelli dessert with basil seeds and ice cream', price: '₹120', badge: 'Popular' },
            { name: 'Rasmalai', desc: 'Delicate cottage cheese patties in sweetened, saffron-infused milk', price: '₹100', badge: '' },
            { name: 'Jalebi with Rabri', desc: 'Crispy golden spirals served warm with thickened sweetened milk', price: '₹110', badge: 'Chef\'s Pick' },
            { name: 'Kulfi', desc: 'Traditional dense Indian ice cream with pistachio and cardamom', price: '₹80', badge: 'Veg', badgeClass: 'veg' },
        ]
    };

    const menuGrid = document.getElementById('menu-grid');
    const menuTabs = document.querySelectorAll('.menu-tab');

    function renderMenu(category) {
        const items = menuData[category];
        menuGrid.innerHTML = '';

        items.forEach((item, index) => {
            const menuItem = document.createElement('div');
            menuItem.className = 'menu-item';
            menuItem.style.animationDelay = `${index * 0.08}s`;

            let badgeHTML = '';
            if (item.badge) {
                badgeHTML = `<span class="menu-item-badge ${item.badgeClass || ''}">${item.badge}</span>`;
            }

            menuItem.innerHTML = `
                <div class="menu-item-info">
                    <div class="menu-item-header">
                        <span class="menu-item-name">${item.name}</span>
                        ${badgeHTML}
                    </div>
                    <p class="menu-item-desc">${item.desc}</p>
                </div>
                <span class="menu-item-price">${item.price}</span>
            `;
            menuGrid.appendChild(menuItem);
        });
    }

    // Initialize menu
    renderMenu('starters');

    // Tab switching
    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderMenu(tab.getAttribute('data-category'));
        });
    });

    // ========== Testimonials Slider ==========
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testNavBtns = document.querySelectorAll('.test-nav-btn');
    let currentTestimonial = 0;
    let testimonialInterval;

    function showTestimonial(index) {
        testimonialCards.forEach((card, i) => {
            card.classList.remove('active');
            card.style.transform = i < index ? 'translateX(-60px)' : 'translateX(60px)';
        });
        testNavBtns.forEach(btn => btn.classList.remove('active'));

        testimonialCards[index].classList.add('active');
        testimonialCards[index].style.transform = 'translateX(0)';
        testNavBtns[index].classList.add('active');
        currentTestimonial = index;
    }

    function nextTestimonial() {
        const next = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(next);
    }

    // Nav dots click
    testNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            clearInterval(testimonialInterval);
            showTestimonial(parseInt(btn.getAttribute('data-index')));
            testimonialInterval = setInterval(nextTestimonial, 5000);
        });
    });

    // Auto-rotate
    testimonialInterval = setInterval(nextTestimonial, 5000);

    // ========== Reservation Form ==========
    const reservationForm = document.getElementById('reservation-form');
    const successModal = document.getElementById('success-modal');
    const modalClose = document.getElementById('modal-close');

    // Set minimum date to today
    const dateInput = document.getElementById('res-date');
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    dateInput.setAttribute('min', `${yyyy}-${mm}-${dd}`);

    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Show success modal
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Reset form
        reservationForm.reset();
    });

    modalClose.addEventListener('click', () => {
        successModal.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close modal on overlay click
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ========== Smooth Scroll for Anchor Links ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                const offset = navbar.offsetHeight + 20;
                const targetPosition = targetEl.offsetTop - offset;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== Parallax Effect on Scroll ==========
    const parallaxImg = document.querySelector('.parallax-img');

    function handleParallax() {
        if (!parallaxImg) return;
        const rect = parallaxImg.closest('.parallax-cta').getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight && rect.bottom > 0) {
            const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
            const yOffset = (progress - 0.5) * 60;
            parallaxImg.style.transform = `translateY(${yOffset}px) scale(1.1)`;
        }
    }

    window.addEventListener('scroll', handleParallax, { passive: true });

    // ========== Navbar hide/show on scroll direction ==========
    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateNavbar() {
        const currentScrollY = window.scrollY;

        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollY = currentScrollY;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    }, { passive: true });

    // ========== Hover Effect for Menu Items ==========
    document.addEventListener('mouseover', (e) => {
        const menuItem = e.target.closest('.menu-item');
        if (menuItem) {
            menuItem.style.transition = 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
        }
    });

    // ========== Image Loading Enhancement ==========
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
        // If already loaded (cached)
        if (img.complete) {
            img.style.opacity = '1';
        }
    });

    // ========== Keyboard Accessibility ==========
    document.addEventListener('keydown', (e) => {
        // Close modal on Escape
        if (e.key === 'Escape') {
            if (successModal.classList.contains('active')) {
                successModal.classList.remove('active');
                document.body.style.overflow = '';
            }
            if (mobileOverlay.classList.contains('active')) {
                toggleMobileMenu();
            }
        }
    });

    console.log('%c🌿 Qadiri Garden Restaurant', 'color: #c8952e; font-size: 16px; font-weight: bold;');
    console.log('%cWhere Nature Meets Authentic Flavors', 'color: #2d7a3f; font-size: 12px;');
});
