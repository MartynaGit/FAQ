document.querySelectorAll('.faq-question').forEach(button => {
	button.addEventListener('click', () => {
		const answer = button.nextElementSibling
		const icon = button.querySelector('.icon')

		// Zamykamy wszystkie inne odpowiedzi przed otwarciem nowej
		document.querySelectorAll('.faq-answer').forEach(item => {
			if (item !== answer) {
                item.style.maxHeight = "0px"
				item.classList.remove('active')
				let otherIcon = item.previousElementSibling.querySelector('.icon')
                otherIcon.textContent = "+"
                otherIcon.style.backgroundColor  = "";
			}
		})

		// Przełączanie aktywnej klasy i zmiana ikony
		if (answer.classList.contains('active')) {
            answer.style.maxHeight = "0px";
			answer.classList.remove('active')
			icon.textContent = '+'
			icon.style.backgroundColor = ''
		} else {
			answer.classList.add('active')
            answer.style.maxHeight = answer.scrollHeight + "px";
			icon.textContent = '−'
			icon.style.backgroundColor = 'black'
		}
	})
})
