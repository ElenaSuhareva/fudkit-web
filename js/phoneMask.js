document.addEventListener('DOMContentLoaded', () => {
	initializePhoneMask();
});

function initializePhoneMask() {
	const phoneInput = document.getElementById('client_phone');

	if (!phoneInput) return;

	setupPhoneMask(phoneInput);
}

function setupPhoneMask(input) {
	input.addEventListener('input', (e) => {
		let value = e.target.value.replace(/\D/g, '');

		if (value.length === 0) {
			e.target.value = '';
			return;
		}

		if (value.length > 0 && value[0] === '8') {
			value = '7' + value.substring(1);
		}

		if (value.length > 0 && value[0] !== '7') {
			value = '7' + value;
		}

		if (value.length > 11) {
			value = value.substring(0, 11);
		}

		let formattedValue = '';

		if (value.length > 0) {
			formattedValue = '+7';
		}

		if (value.length > 1) {
			formattedValue += ' (' + value.substring(1, 4);
		}

		if (value.length > 4) {
			formattedValue += ') ' + value.substring(4, 7);
		}

		if (value.length > 7) {
			formattedValue += ' ' + value.substring(7, 9);
		}

		if (value.length > 9) {
			formattedValue += '-' + value.substring(9, 11);
		}

		e.target.value = formattedValue;
	});

	input.addEventListener('keydown', (e) => {
		if (e.key === 'Backspace') {
			const cursorPosition = e.target.selectionStart;
			const value = e.target.value;

			if (value[cursorPosition - 1] && /[()\s\-]/.test(value[cursorPosition - 1])) {
				e.preventDefault();
				const newValue = value.substring(0, cursorPosition - 2) + value.substring(cursorPosition);
				e.target.value = newValue;
				e.target.setSelectionRange(cursorPosition - 2, cursorPosition - 2);
			}
		}
	});
}
