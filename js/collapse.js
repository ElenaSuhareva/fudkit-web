document.addEventListener('DOMContentLoaded', () => {
	initializeCollapsibleElements();
});

function initializeCollapsibleElements() {
	const collapsibleButtons = document.querySelectorAll('.collapsible');

	if (collapsibleButtons.length === 0) return;

	collapsibleButtons.forEach((button) => {
		setupCollapsibleEventHandlers(button);
	});
}

function setupCollapsibleEventHandlers(button) {
	button.addEventListener('pointerup', () => toggleCollapsibleContent(button));
}

function toggleCollapsibleContent(button) {
	const content = button.querySelector('.collapsible-content');
	const arrow = button.querySelector('.arrow');

	if (!content || !arrow) return;

	const isExpanded = content.style.height;

	if (isExpanded) {
		collapseContent(content, arrow);
	} else {
		expandContent(content, arrow);
	}
}

function expandContent(content, arrow) {
	content.style.marginTop = '10px';
	content.style.height = content.scrollHeight + 'px';

	arrow.classList.remove('down');
	arrow.classList.add('up');
}

function collapseContent(content, arrow) {
	content.style = null;

	arrow.classList.remove('up');
	arrow.classList.add('down');
}
