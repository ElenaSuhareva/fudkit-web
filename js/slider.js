document.addEventListener('DOMContentLoaded', () => {
	initializeSlider('.first-screen', { hasPagination: true, disablePrevButtonWhenEmpty: false });
	initializeSlider('.cases-section', { hasPagination: false, disablePrevButtonWhenEmpty: true });
});

/**
 * Инициализация слайдера
 * @param {string} containerSelector - селектор контейнера слайдера
 * @param {Object} options - опции слайдера
 * @param {boolean} options.hasPagination - есть ли пагинация
 * @param {boolean} options.disablePrevButtonWhenEmpty - скрывать ли кнопку "назад" на первом слайде
 */
function initializeSlider(containerSelector, options) {
	const container = document.querySelector(containerSelector);
	if (!container) return;

	const slider = container.querySelector('#slider');
	const slidesContainer = slider.querySelector('#slides');
	const slideItems = Array.from(slidesContainer.querySelectorAll('.slide'));

	if (slideItems.length === 0) return;

	const controls = initializeControls(container, options);

	const state = initializeSliderState(slideItems);

	updateSliderPosition(slidesContainer, state.currentPosition, state);
	setActiveSlide(state.activeSlideIndex, slideItems, controls, state);

	setupEventHandlers(container, slidesContainer, slideItems, controls, state, options);

	setupResizeHandler(slidesContainer, slideItems, state);
}

function initializeControls(container, options) {
	const prevButton = container.querySelector('#prev_slide_button');
	const nextButton = container.querySelector('#next_slide_button');

	let pagination = null;
	let paginationDots = [];

	if (options.hasPagination) {
		pagination = container.querySelector('#pagination');
		paginationDots = Array.from(pagination.querySelectorAll('.dot'));
	}

	if (options.disablePrevButtonWhenEmpty) prevButton.classList.add('invisible');

	return {
		prevButton,
		nextButton,
		pagination,
		paginationDots
	};
}

function initializeSliderState(slideItems) {
	const slideSize = slideItems[0].offsetWidth;
	const positionCoefficient = Math.round(slideItems.length / 2) - 1;
	const initialPosition = getFirstSlidePosition(slideSize, positionCoefficient);

	return {
		slideSize,
		positionCoefficient,
		currentPosition: initialPosition,
		activeSlideIndex: 0,
		totalSlides: slideItems.length
	};
}

function setupEventHandlers(container, slidesContainer, slideItems, controls, state, options) {
	const { prevButton, nextButton, paginationDots } = controls;

	prevButton.addEventListener('pointerup', () =>
		changeSlide(-1, slidesContainer, slideItems, controls, state, options)
	);
	nextButton.addEventListener('pointerup', () =>
		changeSlide(1, slidesContainer, slideItems, controls, state, options)
	);

	paginationDots.forEach((dot, index) => {
		dot.addEventListener('pointerup', () => {
			const newPosition = -index * state.slideSize + state.slideSize;
			updateSliderPosition(slidesContainer, newPosition, state);
			setActiveSlide(index, slideItems, controls, state);
		});
	});
}

function setupResizeHandler(slidesContainer, slideItems, state) {
	window.addEventListener('resize', () => {
		state.slideSize = slideItems[0].offsetWidth;
		const newPosition = getFirstSlidePosition(state.slideSize, state.positionCoefficient);
		updateSliderPosition(slidesContainer, newPosition, state);
	});
}

function changeSlide(direction, slidesContainer, slideItems, controls, state, options) {
	let newPosition = state.currentPosition;
	let newActiveSlideIndex = state.activeSlideIndex;

	if (direction === 1) {
		newPosition -= state.slideSize;
		newActiveSlideIndex++;
	} else {
		newPosition += state.slideSize;
		newActiveSlideIndex--;
	}

	if (newActiveSlideIndex === -1) {
		newActiveSlideIndex = state.totalSlides - 1;
		newPosition = getSliderContainerPosition(
			newActiveSlideIndex,
			state.slideSize,
			state.positionCoefficient,
			state.totalSlides
		);
	} else if (newActiveSlideIndex === state.totalSlides) {
		newPosition = getFirstSlidePosition(state.slideSize, state.positionCoefficient);
		newActiveSlideIndex = 0;
	}

	if (options.disablePrevButtonWhenEmpty) updatePrevButtonVisibility(newActiveSlideIndex, controls.prevButton);

	updateSliderPosition(slidesContainer, newPosition, state);
	setActiveSlide(newActiveSlideIndex, slideItems, controls, state);
}

function updateSliderPosition(slidesContainer, position, state) {
	state.currentPosition = position;
	slidesContainer.style.transform = `translateX(${position}px)`;
}

function setActiveSlide(activeIndex, slideItems, controls, state) {
	state.activeSlideIndex = activeIndex;

	slideItems.forEach((slide) => slide.classList.remove('active'));

	slideItems[activeIndex].classList.add('active');

	if (controls.paginationDots.length > 0) {
		controls.paginationDots.forEach((dot) => dot.classList.remove('active'));
		controls.paginationDots[activeIndex].classList.add('active');
	}
}

function updatePrevButtonVisibility(activeSlideIndex, prevButton) {
	if (activeSlideIndex === 0) prevButton.classList.add('invisible');
	else prevButton.classList.remove('invisible');
}

function getSliderContainerPosition(activeSlideIndex, slideSize, positionCoefficient, totalSlides) {
	return activeSlideIndex === totalSlides - 1
		? -activeSlideIndex * slideSize + slideSize * positionCoefficient
		: -activeSlideIndex * slideSize;
}

function getFirstSlidePosition(slideSize, positionCoefficient) {
	return positionCoefficient > 1 ? positionCoefficient * slideSize : slideSize;
}
