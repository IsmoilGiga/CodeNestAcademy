document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. DARK MODE TOGGLE (Saved in localStorage) --- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggleBtn.querySelector('i');

    // Check for saved theme
    const savedTheme = localStorage.getItem('codenest-theme') || 'light';
    setTheme(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('codenest-theme', theme);
        if (theme === 'dark') {
            themeIcon.classList.replace('ph-moon', 'ph-sun');
        } else {
            themeIcon.classList.replace('ph-sun', 'ph-moon');
        }
    }


    /* --- 2. MOBILE MENU --- */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    const mobileCta = document.querySelector('.mobile-cta');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if(mobileCta) {
            mobileCta.style.display = navLinks.classList.contains('active') ? 'block' : 'none';
        }
    });


    /* --- 3. PURE JS CAROUSEL (Home Page Only) --- */
    const track = document.getElementById('carousel-track');
    if (track) {
        const slides = document.querySelectorAll('.carousel-slide');
        const prevBtn = document.getElementById('carousel-prev');
        const nextBtn = document.getElementById('carousel-next');
        const dots = document.querySelectorAll('.dot');
        let currentSlide = 0;

        function updateCarousel() {
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
            dots.forEach(dot => dot.classList.remove('active'));
            dots[currentSlide].classList.add('active');
        }

        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % slides.length;
            updateCarousel();
        });

        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            updateCarousel();
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                updateCarousel();
            });
        });

        // Auto advance
        setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            updateCarousel();
        }, 5000);
    }


    /* --- 4. PAGINATION LOGIC (Mentors Page Only) --- */
    const mentorsPagination = document.getElementById('mentors-pagination');
    if (mentorsPagination) {
        const mentorItems = document.querySelectorAll('.mentor-item');
        const mentorsPerPage = 3;

        function setupPagination(items, itemsPerPage, paginationContainer) {
            const pageCount = Math.ceil(items.length / itemsPerPage);
            paginationContainer.innerHTML = '';

            if (pageCount <= 1) return;

            for (let i = 1; i <= pageCount; i++) {
                const btn = document.createElement('button');
                btn.classList.add('page-btn');
                btn.innerText = i;
                if (i === 1) btn.classList.add('active');

                btn.addEventListener('click', function() {
                    // Update active class on buttons
                    paginationContainer.querySelectorAll('.page-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');

                    // Show/Hide items
                    const start = (i - 1) * itemsPerPage;
                    const end = start + itemsPerPage;

                    items.forEach((item, index) => {
                        if (index >= start && index < end) {
                            item.style.display = 'flex';
                        } else {
                            item.style.display = 'none';
                        }
                    });
                });

                paginationContainer.appendChild(btn);
            }

            // Initial display
            items.forEach((item, index) => {
                item.style.display = index < itemsPerPage ? 'flex' : 'none';
            });
        }

        setupPagination(Array.from(mentorItems), mentorsPerPage, mentorsPagination);
    }


    /* --- 5. PORTFOLIO FILTERING (Portfolio Page Only) --- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length > 0) {
        const portfolioItems = document.querySelectorAll('.portfolio-item');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                // Filter items
                portfolioItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('hidden');
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });
        });
    }

});