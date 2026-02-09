// ========================================
// ГЕНЕРАЦИЯ ЧАСТИЦ НА ФОНЕ (отключена по умолчанию)
// ========================================

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // УПРАВЛЕНИЕ МОБИЛЬНЫМ МЕНЮ
    // ========================================
    
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
            menuBtn.setAttribute('aria-expanded', !isExpanded);
            navLinks.classList.toggle('active');
            document.body.style.overflow = isExpanded ? '' : 'hidden';
        });
    }

    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuBtn.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });
    });

    // ========================================
    // АНИМАЦИЯ ЭЛЕМЕНТОВ ПРИ СКРОЛЛЕ
    // ========================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    // Создаем наблюдатель для элементов с атрибутом data-animate
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Анимация чисел для статистики
                if (entry.target.classList.contains('stat-number')) {
                    animateNumber(entry.target);
                }
            }
        });
    }, observerOptions);

    // Наблюдаем за всеми анимируемыми элементами
    document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

    // Функция анимации чисел (счетчик)
    function animateNumber(element) {
        const text = element.textContent;
        const number = parseInt(text);
        if (isNaN(number)) return;
        
        const suffix = text.replace(/[0-9]/g, '');
        const duration = 2000; // 2 секунды
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Эasing функция для плавности
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(0 + (number - 0) * easeOut);
            
            element.textContent = current + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }

    // ========================================
    // ПЛАВНЫЙ СКРОЛЛ ДЛЯ ЯКОРНЫХ ССЫЛОК
    // ========================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
            }
        });
    });

    // ========================================
    // АКТИВНАЯ ССЫЛКА НАВИГАЦИИ ПРИ СКРОЛЛЕ
    // ========================================
    
    const sections = document.querySelectorAll('section[id]');
    const navLinksList = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        let current = '';
        const scrollPos = window.scrollY + 200; // Отступ сверху
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinksList.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    // Оптимизированный слушатель скролла (throttle)
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateActiveLink();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    // Устанавливаем активную ссылку при загрузке
    updateActiveLink();

    // ========================================
    // СБРОС ПОЗИЦИИ СКРОЛЛА ПРИ ОБНОВЛЕНИИ
    // ========================================
    
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    // Прокрутка наверх при загрузке страницы
    window.onload = function() {
        if (!window.location.hash) {
            window.scrollTo(0, 0);
        }
    };
});