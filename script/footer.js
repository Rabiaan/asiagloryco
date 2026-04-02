// Set current year
document.getElementById('year').textContent = new Date().getFullYear();

// Create snowflakes
function createSnowflake() {
    const footer = document.querySelector('footer');
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.innerHTML = '❄';
    snowflake.style.left = Math.random() * 100 + '%';
    snowflake.style.animationDuration = (Math.random() * 3 + 5) + 's';
    snowflake.style.fontSize = (Math.random() * 15 + 10) + 'px';
    footer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 8000);
}

// Create snowflakes periodically
setInterval(createSnowflake, 800);

// Add smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for animations
const footer = document.querySelector('footer');
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

observer.observe(footer);