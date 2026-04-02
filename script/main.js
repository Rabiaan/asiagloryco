document.addEventListener('DOMContentLoaded', () => {
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        const dropdownMenu = dropdown.querySelector('.dropdown-menu');

        // Toggle dropdown on click (for mobile)
        dropdown.addEventListener('click', (e) => {
            e.preventDefault();
            const isActive = dropdown.classList.contains('active');
            // Close all other dropdowns
            document.querySelectorAll('.dropdown.active').forEach(otherDropdown => {
                if (otherDropdown !== dropdown) {
                    otherDropdown.classList.remove('active');
                    otherDropdown.querySelector('.dropdown-menu').style.display = 'none';
                }
            });
            // Toggle current dropdown
            dropdown.classList.toggle('active');
            dropdownMenu.style.display = isActive ? 'none' : 'block';
        });

        // Prevent closing mobile menu when clicking dropdown
        dropdownMenu.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown')) {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
                const dropdownMenu = dropdown.querySelector('.dropdown-menu');
                dropdownMenu.style.display = 'none';
            });
        }
    });

    // Close dropdowns on resize to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
                const dropdownMenu = dropdown.querySelector('.dropdown-menu');
                dropdownMenu.style.display = '';
            });
        }
    });
});