(function(){
	'use strict';

	var CONFIG = (window && window.TRANSLATE_CONFIG) ? window.TRANSLATE_CONFIG : {
		defaultLanguage: 'en',
		labelText: 'Language',
		navbarSelector: '.navbar',
		linksSelector: '.links',
		languages: []
	};

	var STORAGE_KEY = 'site_lang_code';
	var RTL_LANGS = new Set(['ar','fa','ur','he']);
	var currentCode = null;
	var googleLoaded = false;
	var pendingApplyCode = null;

	function getSavedLanguage(){
		try{ return localStorage.getItem(STORAGE_KEY) || CONFIG.defaultLanguage; }catch(e){ return CONFIG.defaultLanguage; }
	}
	function saveLanguage(code){
		try{ localStorage.setItem(STORAGE_KEY, code); }catch(e){}
	}

	function setDirForLang(code){
		var html = document.documentElement;
		if(!html) return;
		if(RTL_LANGS.has(code)){
			html.setAttribute('dir','rtl');
		}else{
			html.setAttribute('dir','ltr');
		}
	}

	function buildSwitcher(){
		var container = document.createElement('div');
		container.className = 'translate-switcher';

		var label = document.createElement('span');
		label.className = 'label';
		label.textContent = CONFIG.labelText || 'Language';
		label.setAttribute('role','button');
		label.tabIndex = 0;
		container.appendChild(label);

		var current = document.createElement('button');
		current.type = 'button';
		current.className = 'current';
		current.setAttribute('aria-haspopup','listbox');
		current.setAttribute('aria-expanded','false');
		container.appendChild(current);

		var dropdown = document.createElement('div');
		dropdown.className = 'dropdown';
		container.appendChild(dropdown);

		function renderCurrent(){
			var sel = CONFIG.languages.find(function(l){return l.code===currentCode;}) || CONFIG.languages[0];
			current.innerHTML = '';
			if(sel){
				var img = document.createElement('img');
				img.alt = sel.label;
				img.src = sel.flag;
				current.appendChild(img);
			}
		}

		function renderOptions(){
			dropdown.innerHTML = '';
			CONFIG.languages.forEach(function(lang){
				var opt = document.createElement('div');
				opt.className = 'option';
				opt.setAttribute('role','option');
				var img = document.createElement('img');
				img.alt = lang.label;
				img.src = lang.flag;
				var name = document.createElement('span');
				name.className = 'name';
				name.textContent = lang.label;
				opt.appendChild(img);
				opt.appendChild(name);
				opt.addEventListener('click', function(){ selectLanguage(lang.code); });
				dropdown.appendChild(opt);
			});
		}

		function toggle(){
			var open = container.classList.contains('open');
			if(open){
				container.classList.remove('open');
				current.setAttribute('aria-expanded','false');
			}else{
				container.classList.add('open');
				current.setAttribute('aria-expanded','true');
			}
		}

		current.addEventListener('click', function(e){ e.stopPropagation(); toggle(); });
		label.addEventListener('click', function(e){ e.stopPropagation(); toggle(); });
		label.addEventListener('keydown', function(e){ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); toggle(); }});
		document.addEventListener('click', function(){ container.classList.remove('open'); current.setAttribute('aria-expanded','false'); });

		renderCurrent();
		renderOptions();
		return { container: container, refresh: renderCurrent };
	}

	function injectIntoNavbar(widgetEl){
		var navbar = document.querySelector(CONFIG.navbarSelector);
		if(!navbar){ return false; }
		var links = navbar.querySelector(CONFIG.linksSelector);
		if(links){
			// Append inside links so it collapses with the mobile menu
			links.appendChild(widgetEl);
			return true;
		}
		// Fallback: append to navbar itself
		navbar.appendChild(widgetEl);
		return true;
	}

	function ensureGoogleContainer(){
		var host = document.getElementById('google_translate_element');
		if(!host){
			host = document.createElement('div');
			host.id = 'google_translate_element';
			document.body.appendChild(host);
		}
	}

	function loadGoogleScript(){
		if(window.google && window.google.translate){ googleLoaded = true; return; }
		if(document.getElementById('google-translate-script')){ return; }
		var s = document.createElement('script');
		s.id = 'google-translate-script';
		s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
		document.head.appendChild(s);
	}

	window.googleTranslateElementInit = function(){
		googleLoaded = true;
		ensureGoogleContainer();
		try{
			new window.google.translate.TranslateElement({
				pageLanguage: CONFIG.defaultLanguage || 'en',
				autoDisplay: false,
				includedLanguages: CONFIG.languages.map(function(l){return l.code;}).join(',')
			}, 'google_translate_element');
		}catch(e){}
		if(pendingApplyCode){
			applyGoogleTranslation(pendingApplyCode);
			pendingApplyCode = null;
		}
	};

	function applyGoogleTranslation(code){
		var selectEl = document.querySelector('select.goog-te-combo');
		if(selectEl){
			selectEl.value = code;
			var event = document.createEvent('HTMLEvents');
			event.initEvent('change', true, true);
			selectEl.dispatchEvent(event);
			return;
		}
		pendingApplyCode = code;
	}

	function selectLanguage(code){
		if(!code || code===currentCode){ return; }
		currentCode = code;
		saveLanguage(code);
		setDirForLang(code);
		applyGoogleTranslation(code);
		if(widgetRef && widgetRef.refresh){ widgetRef.refresh(); }
	}

	var widgetRef = null;
	function init(){
		if(!CONFIG.languages || !CONFIG.languages.length){ return; }
		currentCode = getSavedLanguage();
		setDirForLang(currentCode);
		widgetRef = buildSwitcher();
		injectIntoNavbar(widgetRef.container);
		ensureGoogleContainer();
		loadGoogleScript();
		if(currentCode && currentCode !== (CONFIG.defaultLanguage||'en')){
			applyGoogleTranslation(currentCode);
		}
	}

	if(document.readyState === 'loading'){
		document.addEventListener('DOMContentLoaded', init);
	}else{
		init();
	}

})();
