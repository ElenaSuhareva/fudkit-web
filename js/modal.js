document.addEventListener('DOMContentLoaded', () => {
	const backdrop = document.querySelector('#backdrop_over_all');

	const demoAccessButtons = Array.from(document.querySelectorAll('#demo_access_button'));
	const demoAccessModal = document.querySelector('#demo_access_modal');

	const closeModalButton = demoAccessModal.querySelector('#close_button');
	const demoForm = demoAccessModal.querySelector('.demo-form');

	demoAccessButtons.map((demoAccessButton) => demoAccessButton.addEventListener('pointerup', openModal));

	closeModalButton.addEventListener('pointerup', closeModal);

	backdrop.addEventListener('pointerup', closeModal);

	demoAccessModal.addEventListener('pointerup', (event) => {
		if (event.target === demoAccessModal) closeModal();
	});

	//Предотвращаем автоматическое закрытие окна
	demoForm.addEventListener('submit', (event) => event.preventDefault());

	demoAccessModal.addEventListener('keydown', (event) => {
		if (event.keyCode === 27) closeModal();
	});

	function openModal() {
		demoAccessModal.showModal();
		backdrop.classList.add('active');
	}

	function closeModal() {
		demoAccessModal.close();
		backdrop.classList.remove('active');
	}
});
