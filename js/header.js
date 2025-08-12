const MOBILE_BREAKPOINT = 768;

document.addEventListener('DOMContentLoaded', () => {
	initializeMobileNavigation();
});

function initializeMobileNavigation() {
	const backdrop = document.querySelector('#backdrop');
	const burgerButton = document.querySelector('#header_burger_button');
	const mobileNavigation = document.querySelector('#navigation_mobile');
	const navigationLinks = Array.from(mobileNavigation.querySelectorAll('.link'));

	if (!backdrop || !burgerButton || !mobileNavigation) return;

	const state = initializeNavigationState(mobileNavigation);
	const controls = initializeNavigationControls(backdrop, burgerButton, mobileNavigation, navigationLinks);

	setupNavigationEventHandlers(controls, state);
	setActiveNavigationLink(navigationLinks);
	setupScrollTracking(navigationLinks);
}

function initializeNavigationState(mobileNavigation) {
	return {
		isOpen: mobileNavigation.classList.contains('open')
	};
}

function initializeNavigationControls(backdrop, burgerButton, mobileNavigation, navigationLinks) {
	return {
		backdrop,
		burgerButton,
		mobileNavigation,
		navigationLinks
	};
}

function setupNavigationEventHandlers(controls, state) {
	const { backdrop, burgerButton, navigationLinks } = controls;

	backdrop.addEventListener('pointerup', () => toggleMenu(false, controls, state));
	burgerButton.addEventListener('pointerup', () => toggleMenu(!state.isOpen, controls, state));

	navigationLinks.forEach((link) => {
		link.addEventListener('pointerdown', (e) => handleNavigationClick(e, link, controls, state));
	});
}

function setActiveNavigationLink(navigationLinks) {
	if (!location.hash) return;

	const activeLink = navigationLinks.find((link) => {
		const targetId = link.getAttribute('href')?.substring(1);
		return targetId && location.hash.includes(targetId);
	});

	if (activeLink) {
		activeLink.classList.add('active');
	}
}

function setupScrollTracking(navigationLinks) {
	const sections = navigationLinks
		.map((link) => {
			const targetId = link.getAttribute('href')?.substring(1);
			return targetId ? document.getElementById(targetId) : null;
		})
		.filter(Boolean);

	if (sections.length === 0) return;

	let ticking = false;

	function updateOnScroll() {
		if (!ticking) {
			requestAnimationFrame(() => {
				updateActiveNavigationLink(sections, navigationLinks);
				ticking = false;
			});
			ticking = true;
		}
	}

	window.addEventListener('scroll', updateOnScroll, { passive: true });
	window.addEventListener('touchmove', updateOnScroll, { passive: true });
}

function updateActiveNavigationLink(sections, navigationLinks) {
	const headerOffset = 100;

	let activeSectionId = null;

	for (let i = 0; i < sections.length; i++) {
		const section = sections[i];
		const rect = section.getBoundingClientRect();

		const isInViewport = rect.top <= headerOffset && rect.bottom > headerOffset;

		if (isInViewport) {
			activeSectionId = section.id;
			break;
		}
	}

	navigationLinks.forEach((link) => {
		const linkHash = link.getAttribute('href')?.substring(1);
		const isActive = linkHash === activeSectionId;

		if (!link.classList.contains('filled')) link.classList.toggle('active', isActive);
	});
}

function handleNavigationClick(event, navigationLink, controls, state) {
	event.preventDefault();

	const targetId = navigationLink.getAttribute('href')?.substring(1);
	if (!targetId) return;

	const targetElement = document.getElementById(targetId);
	if (!targetElement) return;

	scrollToTarget(targetElement);
	updateActiveLink(navigationLink, controls.navigationLinks);
	toggleMenu(false, controls, state);
}

function scrollToTarget(targetElement) {
	if (!targetElement) return;

	targetElement.style.scrollMarginTop = '60px';

	targetElement.scrollIntoView({
		behavior: 'smooth',
		block: 'start'
	});
}

function updateActiveLink(newActiveLink, navigationLinks) {
	navigationLinks
		.filter((link) => link.classList.contains('active'))
		.forEach((link) => link.classList.remove('active'));

	if (!newActiveLink.classList.contains('filled')) newActiveLink.classList.add('active');
}

function toggleMenu(shouldOpen, controls, state) {
	const { burgerButton, backdrop, mobileNavigation } = controls;

	if (shouldOpen) {
		burgerButton.classList.add('active');
		backdrop.classList.add('active');
		if (window.innerWidth < MOBILE_BREAKPOINT) {
			mobileNavigation.classList.add('open');
		}
		state.isOpen = true;
	} else {
		burgerButton.classList.remove('active');
		backdrop.classList.remove('active');
		if (window.innerWidth < MOBILE_BREAKPOINT) {
			mobileNavigation.classList.remove('open');
		}
		state.isOpen = false;
	}
}
