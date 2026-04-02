document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animations (from about.js)
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    });

    const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
    animatedElements.forEach(element => {
        scrollObserver.observe(element);
    });

    // Stats Counter Animation (from index.js)
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const animateCounter = (counter) => {
        const targetString = counter.getAttribute('data-target');
        const isTemperature = targetString.includes('°F');
        const target = isTemperature ? parseInt(targetString.replace('°F', '')) : parseInt(targetString);
        let count = 0;
        const increment = Math.abs(target) / speed;

        const updateCounter = () => {
            if (count > target) {
                count -= increment;
                counter.textContent = isTemperature ? Math.floor(count) + '°F' : Math.ceil(count);
                if (count > target) {
                    setTimeout(updateCounter, 10);
                } else {
                    counter.textContent = targetString;
                }
            } else if (count < target) {
                count += increment;
                counter.textContent = isTemperature ? Math.ceil(count) + '°F' : Math.ceil(count);
                if (count < target) {
                    setTimeout(updateCounter, 10);
                } else {
                    counter.textContent = targetString;
                }
            } else {
                counter.textContent = targetString;
            }
        };
        updateCounter();
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target.querySelector('.counter');
                if (!counter.classList.contains('animated')) {
                    animateCounter(counter);
                    counter.classList.add('animated');
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stats-card').forEach(card => {
        counterObserver.observe(card);
    });
});