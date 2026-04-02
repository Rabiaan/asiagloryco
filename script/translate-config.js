(function () {
	// Global configuration for the language switcher/translator
	window.TRANSLATE_CONFIG = {
		defaultLanguage: 'en',
		labelText: 'Language',
		// Navbar hooks: adapt if your site differs
		navbarSelector: '.navbar',
		linksSelector: '.links',
		// If your flags live elsewhere, set absolute or relative paths here in each item
		languages: [
			{ code: 'en', label: 'English', flag: 'flag images/Flag-United-States-of-America.webp' },
			{ code: 'ar', label: 'العربية', flag: 'flag images/Flag-Saudi-Arabia.webp' },
			{ code: 'bn', label: 'বাংলা', flag: 'flag images/bengal.png' },
			{ code: 'hi', label: 'हिन्दी', flag: 'flag images/indian.png' },
			{ code: 'ur', label: 'اردو', flag: 'flag images/pakistan.png' },
			{ code: 'fr', label: 'Français', flag: 'flag images/france.png' },
			{ code: 'es', label: 'Español', flag: 'flag images/spain.jpg' }
		]
	};
})();



