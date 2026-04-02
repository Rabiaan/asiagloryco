  document.addEventListener('DOMContentLoaded', () => {
            const cards = document.querySelectorAll('.service-card');
            
            // Function to check if an element is in the viewport
            const isInViewport = (element) => {
                const rect = element.getBoundingClientRect();
                // Check if the element is visible with a slight offset (e.g., 50px)
                const offset = 50; 
                return (
                    rect.top < (window.innerHeight - offset) &&
                    rect.bottom > offset
                );
            };

            const animateOnScroll = () => {
                cards.forEach(card => {
                    // Only run animation if it hasn't been run yet and is in viewport
                    if (isInViewport(card) && !card.classList.contains('is-visible')) {
                        // Use CSS fadeIn keyframe animation
                        card.style.opacity = 0; 
                        card.style.animation = `fadeIn 0.7s ease-out forwards ${card.style.animationDelay}`;
                        card.classList.add('is-visible'); // Mark as animated
                    }
                });
                
                // Also trigger fade in for the image showcase if visible
                const imageSection = document.querySelector('.image-showcase');
                // Since the image showcase is now centered, we use a simple opacity check 
                // in the JS to trigger the animation, as the CSS sets opacity: 0 initially.
                if (imageSection && isInViewport(imageSection) && imageSection.style.opacity === '0') {
                    imageSection.style.animation = `fadeIn 1.2s ease-out 0.5s forwards`;
                    imageSection.style.opacity = '1';
                }
            };

            // Set initial state for cards to be invisible before animation runs
            cards.forEach(card => {
                card.style.opacity = 0;
            });
            
            // Run on load and scroll
            animateOnScroll(); 
            window.addEventListener('scroll', animateOnScroll);
            window.addEventListener('resize', animateOnScroll);
        });
