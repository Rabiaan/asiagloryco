
        /**
         * JavaScript for triggering Scroll Animations using Intersection Observer.
         */
        document.addEventListener('DOMContentLoaded', () => {
            // Create a new Intersection Observer instance
            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    // Check if the element is intersecting (in the viewport)
                    if (entry.isIntersecting) {
                        // Add the 'show' class to trigger the CSS transition
                        entry.target.classList.add('show');
                        // Stop observing this element once it has been shown
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                // Options for the observer
                root: null, // relative to the viewport
                rootMargin: '0px',
                // Trigger when 10% of the item is visible
                threshold: 0.1
            });

            // Find all elements that have one of the animation classes
            const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');

            // Start observing each element
            animatedElements.forEach(element => {
                observer.observe(element);
            });
        });
  