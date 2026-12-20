document.addEventListener('DOMContentLoaded', function () {
    // Dark/Light mode toggle
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const body = document.body;

    // Check for saved theme preference, otherwise detect system theme
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

    body.setAttribute('data-theme', initialTheme);
    updateThemeIcon(initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const currentTheme = body.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';

            body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        if (themeIcon) {
            themeIcon.className = theme === 'light' ? 'bi bi-moon' : 'bi bi-sun';
        }
    }

    // Smooth scroll for in-page anchors
    document.querySelectorAll('a[href*="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const hash = this.getAttribute('href').split('#')[1];
            if (hash && document.getElementById(hash) && window.location.pathname === this.pathname.replace(window.location.origin, '') || (hash && document.getElementById(hash) && this.getAttribute('href').startsWith('#'))) {
                const target = document.getElementById(hash);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                    const navMenu = document.getElementById('navMenu');
                    if (navMenu && navMenu.classList.contains('show')) {
                        new bootstrap.Collapse(navMenu).hide();
                    }
                }
            }
        });
    });

    // Navbar auto-hide on scroll
    const navbar = document.querySelector('.custom-navbar');
    let lastScrollTop = 0;
    let scrollTimeout;

    window.addEventListener('scroll', function () {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Clear previous timeout
        clearTimeout(scrollTimeout);

        // Hide navbar when scrolling down, show when scrolling up
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            navbar.classList.add('nav-hidden');
            navbar.classList.remove('nav-visible');
        } else {
            // Scrolling up or at top
            navbar.classList.remove('nav-hidden');
            navbar.classList.add('nav-visible');
        }

        // Add shadow when scrolled
        if (scrollTop > 30) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.25)';
        } else {
            navbar.style.boxShadow = 'none';
        }

        lastScrollTop = scrollTop;

        // Reset to visible after scrolling stops
        scrollTimeout = setTimeout(() => {
            if (scrollTop > 0) {
                navbar.classList.remove('nav-hidden');
                navbar.classList.add('nav-visible');
            }
        }, 1500);
    });

    // Animate skill progress bars when visible
    const bars = document.querySelectorAll('.progress-bar[data-width]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                bar.style.width = bar.getAttribute('data-width') + '%';
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });
    bars.forEach(bar => observer.observe(bar));

    // One-time session intro (3.3s cinematic reveal, 1% to 100%)
    const introOverlay = document.getElementById('introOverlay');
    const introBar = document.getElementById('introProgressBar');
    const introPercent = document.getElementById('introPercent');
    const introName = document.getElementById('introName');

    if (introOverlay && !sessionStorage.getItem('portfolioIntroSeen')) {
        // Hard-lock scroll (wheel, touch, trackpad, keyboard) during intro
        const blockScrollEvent = (e) => e.preventDefault();
        const blockScrollKeys = (e) => {
            if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
                e.preventDefault();
            }
        };
        document.documentElement.classList.add('intro-locked');
        document.body.classList.add('intro-locked');
        window.addEventListener('wheel', blockScrollEvent, { passive: false });
        window.addEventListener('touchmove', blockScrollEvent, { passive: false });
        window.addEventListener('keydown', blockScrollKeys, { passive: false });

        const unlockScroll = () => {
            document.documentElement.classList.remove('intro-locked');
            document.body.classList.remove('intro-locked');
            window.removeEventListener('wheel', blockScrollEvent);
            window.removeEventListener('touchmove', blockScrollEvent);
            window.removeEventListener('keydown', blockScrollKeys);
        };

        // Split name into individual letters for staggered reveal
        if (introName) {
            const text = introName.textContent.trim();
            introName.innerHTML = text.split('').map((ch) =>
                ch === ' ' ? '<span class="intro-letter">&nbsp;</span>' : `<span class="intro-letter">${ch}</span>`
            ).join('');
            introName.querySelectorAll('.intro-letter').forEach((span, idx) => {
                setTimeout(() => span.classList.add('is-visible'), 250 + idx * 85);
            });
        }

        requestAnimationFrame(() => introOverlay.classList.add('is-animating'));

        const duration = 5200;
        const start = performance.now();
        const step = (now) => {
            const elapsed = now - start;
            const pct = Math.min(100, Math.max(1, Math.round((elapsed / duration) * 100)));
            if (introBar) introBar.style.width = pct + '%';
            if (introPercent) introPercent.textContent = pct + '%';

            if (pct < 100) {
                requestAnimationFrame(step);
            } else {
                sessionStorage.setItem('portfolioIntroSeen', '1');
                setTimeout(() => {
                    introOverlay.classList.add('is-done');
                    setTimeout(() => {
                        introOverlay.style.display = 'none';
                        unlockScroll();
                    }, 600);
                }, 200);
            }
        };
        requestAnimationFrame(step);
    }

    // Reusable 2.2s "Kunal Gadgi" letter-by-letter page transition (refresh & internal navigation)
    const ptOverlay = document.getElementById('pageTransitionOverlay');
    const ptName = document.getElementById('pageTransitionName');
    const runPageTransition = () => {
        if (!ptOverlay || !sessionStorage.getItem('portfolioIntroSeen')) return;
        ptOverlay.style.display = 'flex';
        ptOverlay.classList.remove('is-hidden', 'is-animating');

        if (ptName) {
            const text = ptName.textContent.trim();
            ptName.innerHTML = text.split('').map((ch) =>
                ch === ' ' ? '<span class="pt-letter">&nbsp;</span>' : `<span class="pt-letter">${ch}</span>`
            ).join('');
            ptName.querySelectorAll('.pt-letter').forEach((span, idx) => {
                setTimeout(() => span.classList.add('is-visible'), 120 + idx * 85);
            });
        }

        requestAnimationFrame(() => ptOverlay.classList.add('is-animating'));

        setTimeout(() => {
            ptOverlay.classList.add('is-hidden');
            setTimeout(() => { ptOverlay.style.display = 'none'; }, 550);
        }, 1750);
    };

    if (ptOverlay && sessionStorage.getItem('portfolioIntroSeen')) {
        runPageTransition();
    }

    // Ensure clean state on browser back/forward navigation (bfcache)
    window.addEventListener('pageshow', (e) => {
        if (e.persisted && ptOverlay && sessionStorage.getItem('portfolioIntroSeen')) {
            runPageTransition();
        }
    });

    // Magnetic buttons on desktop
    if (window.matchMedia('(pointer: fine)').matches) {
        document.querySelectorAll('.btn-magnetic').forEach((btn) => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
                const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
                btn.style.transform = `translate(${x}px, ${y}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    }

    // Custom desktop cursor
    const cursor = document.getElementById('customCursor');
    if (cursor && window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            cursor.style.opacity = '1';
        });
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });
        document.querySelectorAll('a, button, .ai-project-card, .bento-card, .filter-btn').forEach((el) => {
            el.addEventListener('mouseenter', () => cursor.classList.add('is-active'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
        });
    }

    // Scroll progress indicator
    const scrollProgressBar = document.getElementById('scrollProgressBar');
    if (scrollProgressBar) {
        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
            scrollProgressBar.style.width = pct + '%';
        };
        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();
    }

    // Staggered delay for cards inside revealed grids
    document.querySelectorAll('.row').forEach((row) => {
        const items = row.querySelectorAll(':scope > .reveal');
        items.forEach((el, idx) => {
            el.style.transitionDelay = `${Math.min(idx * 65, 390)}ms`;
        });
    });

    // Rotating hero role titles
    const roleEl = document.getElementById('rotatingRole');
    if (roleEl) {
        const roles = [
            'Python & Django Backend',
            'ERPNext & Frappe Solutions',
            'React & JavaScript Apps',
            'REST APIs & AI Integration',
        ];
        let roleIndex = 0;
        setInterval(() => {
            roleEl.classList.add('is-fading');
            setTimeout(() => {
                roleIndex = (roleIndex + 1) % roles.length;
                roleEl.textContent = roles[roleIndex];
                roleEl.classList.remove('is-fading');
            }, 300);
        }, 2800);
    }

    // Reusable Click-to-Explore Detail Drawer
    const drawer = document.getElementById('detailDrawer');
    const drawerBackdrop = document.getElementById('detailDrawerBackdrop');
    const drawerClose = document.getElementById('drawerClose');
    const drawerBadge = document.getElementById('drawerBadge');
    const drawerTitle = document.getElementById('drawerTitle');
    const drawerDesc = document.getElementById('drawerDesc');
    const drawerFeaturesWrap = document.getElementById('drawerFeaturesWrap');
    const drawerFeatures = document.getElementById('drawerFeatures');
    const drawerTechWrap = document.getElementById('drawerTechWrap');
    const drawerTech = document.getElementById('drawerTech');
    const drawerCaseStudyLink = document.getElementById('drawerCaseStudyLink');

    const closeDrawer = () => {
        if (!drawer) return;
        drawer.classList.remove('is-open');
        drawerBackdrop.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        drawerBackdrop.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    const openDrawer = (el) => {
        if (!drawer) return;
        const badge = el.getAttribute('data-detail-badge') || 'Details';
        const title = el.getAttribute('data-detail-title') || '';
        const desc = el.getAttribute('data-detail-desc') || '';
        const featuresRaw = el.getAttribute('data-detail-features') || '';
        const techRaw = el.getAttribute('data-detail-tech') || '';
        const link = el.getAttribute('data-detail-link') || '';

        drawerBadge.textContent = badge;
        drawerTitle.textContent = title;
        drawerDesc.textContent = desc;

        const features = featuresRaw.split('|').map(s => s.trim()).filter(Boolean);
        if (features.length) {
            drawerFeatures.innerHTML = features.map(f => `<li><i class="bi bi-check2-circle me-2"></i>${f}</li>`).join('');
            drawerFeaturesWrap.style.display = 'block';
        } else {
            drawerFeaturesWrap.style.display = 'none';
        }

        const tech = techRaw.split(',').map(s => s.trim()).filter(Boolean);
        if (tech.length) {
            drawerTech.innerHTML = tech.map(t => `<span class="ai-tech-pill lg">${t}</span>`).join('');
            drawerTechWrap.style.display = 'block';
        } else {
            drawerTechWrap.style.display = 'none';
        }

        if (link) {
            drawerCaseStudyLink.setAttribute('href', link);
            drawerCaseStudyLink.style.display = 'inline-flex';
        } else {
            drawerCaseStudyLink.style.display = 'none';
        }

        drawer.classList.add('is-open');
        drawerBackdrop.classList.add('is-open');
        drawer.setAttribute('aria-hidden', 'false');
        drawerBackdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-detail-trigger]');
        if (trigger && !e.target.closest('a.direct-link')) {
            e.preventDefault();
            openDrawer(trigger);
        }
    });

    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
            closeDrawer();
        }
    });

    // Lightweight Screenshot Lightbox
    let lightbox = null;
    const closeLightbox = () => {
        if (!lightbox) return;
        lightbox.classList.remove('is-open');
        document.body.style.overflow = '';
    };
    const openLightbox = (src, alt) => {
        if (!lightbox) {
            lightbox = document.createElement('div');
            lightbox.className = 'img-lightbox';
            lightbox.innerHTML = '<button type="button" class="img-lightbox-close" aria-label="Close preview"><i class="bi bi-x-lg"></i></button><img src="" alt="">';
            document.body.appendChild(lightbox);
            lightbox.addEventListener('click', (ev) => {
                if (ev.target === lightbox || ev.target.closest('.img-lightbox-close')) {
                    closeLightbox();
                }
            });
            document.addEventListener('keydown', (ev) => {
                if (ev.key === 'Escape' && lightbox.classList.contains('is-open')) {
                    closeLightbox();
                }
            });
        }
        const img = lightbox.querySelector('img');
        img.src = src;
        img.alt = alt || 'Screenshot preview';
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden';
    };

    document.addEventListener('click', (e) => {
        const target = e.target.closest('[data-lightbox-img]');
        if (target) {
            e.preventDefault();
            openLightbox(target.getAttribute('data-lightbox-img') || target.src, target.getAttribute('alt'));
        }
    });
});
