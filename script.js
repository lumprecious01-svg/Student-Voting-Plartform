
    document.addEventListener('DOMContentLoaded', function () {
        // Navigation and Page Management
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page-content').forEach(page => page.classList.remove('active'));

            // Show selected page
            const targetPage = document.getElementById(pageId);
            if (targetPage) targetPage.classList.add('active');

            // Update URL without refresh
            if (pageId !== 'home') {
                history.pushState({ page: pageId }, '', `#${pageId}`);
            } else {
                history.pushState({ page: 'home' }, '', '/');
            }

            // Close mobile menu if open
            const mobileMenu = document.getElementById('navMenu');
            const toggleBtn = document.querySelector('.mobile-toggle');
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                toggleBtn.textContent = '☰';
            }
        }

                                function setActiveLink(activeLink) {
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
                                }

    function toggleMobileMenu() {
                                    const mobileMenu = document.getElementById('navMenu');
    const toggleBtn = document.querySelector('.mobile-toggle');
    mobileMenu.classList.toggle('active');
    toggleBtn.textContent = mobileMenu.classList.contains('active') ? '✕' : '☰';
                                }

                                // Handle browser back/forward
                                window.addEventListener('popstate', (event) => {
                                    if (event.state && event.state.page) {
        showPage(event.state.page);
                                    } else {
        showPage('home');
                                    }
                                });

    // Initialize from hash
    const hash = window.location.hash.substring(1);
    if (hash) {
        showPage(hash);
                                    document.querySelectorAll('.nav-link').forEach(link => {
                                        const href = link.getAttribute('onclick').match(/'([^']+)'/)[1];
    if (href === hash) setActiveLink(link);
                                    });
                                }

    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const loading = document.getElementById('loginLoading');
            const success = document.getElementById('loginSuccess');
            const submitBtn = this.querySelector('button[type="submit"]');
            loading.style.display = 'inline-block';
            submitBtn.disabled = true;
            submitBtn.textContent = 'Signing In...';
            setTimeout(() => {
                loading.style.display = 'none';
                submitBtn.disabled = false;
                submitBtn.textContent = 'Sign In';
                success.classList.add('show');
                setTimeout(() => {
                    showPage('dashboard');
                    success.classList.remove('show');
                }, 2000);
            }, 1500);
        });
                                }

    // Register Form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('registerConfirmPassword').value;
            if (password !== confirmPassword) return alert('Passwords do not match!');
            const loading = document.getElementById('registerLoading');
            const success = document.getElementById('registerSuccess');
            const submitBtn = this.querySelector('button[type="submit"]');
            loading.style.display = 'inline-block';
            submitBtn.disabled = true;
            submitBtn.textContent = 'Creating Account...';
            setTimeout(() => {
                loading.style.display = 'none';
                submitBtn.disabled = false;
                submitBtn.textContent = 'Create Account';
                success.classList.add('show');
                this.reset();
                setTimeout(() => {
                    showPage('login');
                    success.classList.remove('show');
                }, 2000);
            }, 2000);
        });
                                }

    // Voting Form
    const votingForm = document.getElementById('votingForm');
    if (votingForm) {
        votingForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const selectedCandidate = document.querySelector('.candidate-card.selected');
            if (!selectedCandidate) return alert('Please select a candidate before voting.');
            const loading = document.getElementById('voteLoading');
            const success = document.getElementById('voteSuccess');
            const submitBtn = document.getElementById('submitVote');
            loading.style.display = 'inline-block';
            submitBtn.disabled = true;
            submitBtn.textContent = 'Processing Vote...';
            document.querySelectorAll('.candidate-card').forEach(card => {
                card.style.pointerEvents = 'none';
                card.style.opacity = '0.7';
            });
            setTimeout(() => {
                loading.style.display = 'none';
                submitBtn.textContent = 'Vote Submitted ✓';
                submitBtn.style.background = '#48bb78';
                success.classList.add('show');
                setTimeout(() => {
                    showPage('results');
                    success.classList.remove('show');
                }, 3000);
            }, 2000);
        });
                                }

                                // Candidate selection
                                document.querySelectorAll('.candidate-card').forEach(card => {
        card.addEventListener('click', function () {
            document.querySelectorAll('.candidate-card').forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
        });
                                });

    // Animate home stats
    function animateStats() {
                                    const stats = document.querySelectorAll('.stat-number');
                                    stats.forEach(stat => {
                                        const target = parseInt(stat.textContent.replace(/[^\d]/g, ''));
    let current = 0;
    const increment = target / 50;
                                        const timer = setInterval(() => {
        current += increment;
                                            if (current >= target) {
        stat.textContent = target + (stat.textContent.includes('+') ? '+' : '');
    clearInterval(timer);
                                            } else {
        stat.textContent = Math.floor(current) + (stat.textContent.includes('+') ? '+' : '');
                                            }
                                        }, 20);
                                    });
                                }

                                // Re-animate when returning to home
                                const observer = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
            if (mutation.target.id === 'home' && mutation.target.classList.contains('active')) {
                setTimeout(animateStats, 100);
            }
        });
                                });
    observer.observe(document.body, {attributes: true, subtree: true });

                                // Keyboard shortcut: Esc → Home
                                document.addEventListener('keydown', e => {
                                    if (e.key === 'Escape') showPage('home');
                                });

                                // Smooth scroll
                                document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
                                });

    // Page transition animation
    const originalShowPage = showPage;
    showPage = function (pageId) {
                                    const active = document.querySelector('.page-content.active');
    if (active) active.style.opacity = '0';
                                    setTimeout(() => {
        originalShowPage(pageId);
    const newActive = document.querySelector('.page-content.active');
    if (newActive) newActive.style.opacity = '1';
                                    }, 200);
                                };

    // Expose globally for inline HTML onclick
    window.showPage = showPage;
    window.setActiveLink = setActiveLink;
    window.toggleMobileMenu = toggleMobileMenu;
                            });

                                // Example: show announcement on page load
                                window.addEventListener('load', () => {
        showAnnouncement("Welcome to StudentVote! Make your voice count!");
                                });
    // Auto-update year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Simple newsletter submission message
    document.getElementById('newsletterForm').addEventListener('submit', function (e) {
        e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    if (email === '') {
        alert('Please enter your email address.');
    return;
      }
    alert('🎉 Thank you for subscribing, ' + email + '!');
    this.reset();
    });
