document.addEventListener('DOMContentLoaded', () => {
    // Reveal Animations using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Number Counter Animation
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasCounted = false;

    const countOptions = {
        threshold: 0.5
    };

    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                hasCounted = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps
                    let current = 0;

                    const updateCount = () => {
                        current += increment;
                        if (current < target) {
                            stat.innerText = Math.ceil(current).toLocaleString();
                            requestAnimationFrame(updateCount);
                        } else {
                            stat.innerText = target.toLocaleString() + (target === 10000 ? '+' : (target === 100 ? '%' : ''));
                        }
                    };
                    updateCount();
                });
                observer.disconnect();
            }
        });
    }, countOptions);

    if (statNumbers.length > 0) {
        countObserver.observe(statNumbers[0].parentElement);
    }

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-dark-900/90', 'shadow-lg');
            navbar.querySelector('.glass-nav').classList.remove('border-white/5');
            navbar.querySelector('.glass-nav').classList.add('border-emerald-500/20');
        } else {
            navbar.classList.remove('bg-dark-900/90', 'shadow-lg');
            navbar.querySelector('.glass-nav').classList.add('border-white/5');
            navbar.querySelector('.glass-nav').classList.remove('border-emerald-500/20');
        }
    });

    // 3D Card Hover Effect (Hero Section)
    const card3d = document.querySelector('.perspective-1000');
    if (card3d) {
        card3d.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            const card = card3d.querySelector('.glass-card');
            if (card) {
                card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
            }
        });

        card3d.addEventListener('mouseleave', () => {
            const card = card3d.querySelector('.glass-card');
            if (card) {
                card.style.transform = `rotateY(-15deg) rotateX(10deg)`;
            }
        });
    }
});
