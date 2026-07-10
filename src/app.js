import { Progress } from './progress.js'

const progressElement = document.querySelector('#progress')
const valueInput = document.querySelector('#progress-value')
const animatedInput = document.querySelector('#progress-animated')
const hiddenInput = document.querySelector('#progress-hidden')
const controlsForm = document.querySelector('#controls')

if (
	!(progressElement instanceof HTMLElement) ||
	!(valueInput instanceof HTMLInputElement) ||
	!(animatedInput instanceof HTMLInputElement) ||
	!(hiddenInput instanceof HTMLInputElement) ||
	!(controlsForm instanceof HTMLFormElement)
) {
	throw new Error('Application markup is incomplete')
}

const progress = new Progress(progressElement, {
	value: valueInput.value,
	animated: animatedInput.checked,
	hidden: hiddenInput.checked,
})

function updateValue() {
	const value = Progress.normalizeValue(valueInput.value)

	valueInput.value = String(value)
	progress.setValue(value)
}

valueInput.addEventListener('keydown', event => {
	const blockedKeys = ['e', 'E', '+', '-', '.']

	if (blockedKeys.includes(event.key)) {
		event.preventDefault()
	}
})

valueInput.addEventListener('input', () => {
	if (valueInput.value === '') {
		return
	}

	progress.setValue(valueInput.value)
})

valueInput.addEventListener('change', updateValue)
valueInput.addEventListener('blur', updateValue)

animatedInput.addEventListener('change', () => {
	progress.setAnimated(animatedInput.checked)
})

hiddenInput.addEventListener('change', () => {
	progress.setHidden(hiddenInput.checked)
})

controlsForm.addEventListener('submit', event => {
	event.preventDefault()
})
