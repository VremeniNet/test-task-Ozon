const DEFAULT_OPTIONS = {
	value: 0,
	animated: false,
	hidden: false,
}

export class Progress {
	#element
	#valueCircle
	#radius
	#circumference

	#state = {
		value: DEFAULT_OPTIONS.value,
		animated: DEFAULT_OPTIONS.animated,
		hidden: DEFAULT_OPTIONS.hidden,
	}

	constructor(element, options = {}) {
		if (!(element instanceof HTMLElement)) {
			throw new TypeError('Progress requires a valid HTML element')
		}

		const valueCircle = element.querySelector('.progress__value')

		if (!(valueCircle instanceof SVGCircleElement)) {
			throw new Error('Progress element must contain ".progress__value" circle')
		}

		this.#element = element
		this.#valueCircle = valueCircle

		this.#radius = this.#readRadius()
		this.#circumference = 2 * Math.PI * this.#radius

		this.#prepareCircle()
		this.setState({
			...DEFAULT_OPTIONS,
			...options,
		})
	}

	get value() {
		return this.#state.value
	}

	get animated() {
		return this.#state.animated
	}

	get hidden() {
		return this.#state.hidden
	}

	get state() {
		return { ...this.#state }
	}

	setValue(value) {
		const normalizedValue = Progress.normalizeValue(value)

		this.#state.value = normalizedValue
		this.#renderValue()

		return this
	}

	setAnimated(animated) {
		this.#state.animated = Boolean(animated)
		this.#renderAnimated()

		return this
	}

	setHidden(hidden) {
		this.#state.hidden = Boolean(hidden)
		this.#renderHidden()

		return this
	}

	setState(state = {}) {
		if ('value' in state) {
			this.setValue(state.value)
		}

		if ('animated' in state) {
			this.setAnimated(state.animated)
		}

		if ('hidden' in state) {
			this.setHidden(state.hidden)
		}

		return this
	}

	static normalizeValue(value) {
		const numericValue = Number(value)

		if (!Number.isFinite(numericValue)) {
			return 0
		}

		return Math.round(Math.min(100, Math.max(0, numericValue)))
	}

	#readRadius() {
		const radius = Number(this.#valueCircle.getAttribute('r'))

		if (!Number.isFinite(radius) || radius <= 0) {
			throw new Error('Progress circle must have a positive radius')
		}

		return radius
	}

	#prepareCircle() {
		this.#valueCircle.style.strokeDasharray = `${this.#circumference} ${this.#circumference}`

		this.#valueCircle.style.strokeDashoffset = String(this.#circumference)
	}

	#renderValue() {
		const offset =
			this.#circumference - (this.#state.value / 100) * this.#circumference

		this.#valueCircle.style.strokeDashoffset = String(offset)

		this.#element.setAttribute('aria-valuenow', String(this.#state.value))
	}

	#renderAnimated() {
		this.#element.classList.toggle('progress--animated', this.#state.animated)
	}

	#renderHidden() {
		this.#element.classList.toggle('progress--hidden', this.#state.hidden)

		this.#element.setAttribute('aria-hidden', String(this.#state.hidden))
	}
}
