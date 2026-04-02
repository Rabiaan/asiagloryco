// Enhanced Mobile Navigation Toggle
// Handles mobile menu functionality with collapse/expand behavior

document.addEventListener('DOMContentLoaded', function() {
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileClose = document.getElementById('mobileMenuClose');
    
    // Ensure all elements exist before proceeding
    if (mobileToggle && mobileMenu) {
        
        // Initialize: Ensure menu is collapsed on load
        function initializeMenu() {
            mobileToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = ''; // Ensure body scroll is enabled
        }
        
        // Function to open the menu
        function openMenu() {
            mobileToggle.classList.add('active');
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scroll
        }
        
        // Function to close the menu
        function closeMenu() {
            mobileToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = ''; // Restore body scroll
        }
        
        // Initialize menu on load
        initializeMenu();

        // Toggle mobile menu when hamburger is clicked
        mobileToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            if (mobileMenu.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
        
        // Close menu when close button is clicked
        if (mobileClose) {
            mobileClose.addEventListener('click', function(e) {
                e.stopPropagation();
                closeMenu();
            });
        }

        // Close menu when clicking on navigation links
        const menuLinks = mobileMenu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                closeMenu();
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
                closeMenu();
            }
        });
        
        // Close menu when pressing Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                closeMenu();
            }
        });
        
        // Close menu when window is resized to desktop size
        window.addEventListener('resize', function() {
            if (window.innerWidth >= 768) {
                closeMenu();
            }
        });

        // Prevent event bubbling when interacting inside the menu
        mobileMenu.addEventListener('click', function(e){
            e.stopPropagation();
        });
    }
});
