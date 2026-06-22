class Controller {
  #element

  constructor(element) {
    this.#element = element

    this.initialize()
  }

  get element() {
    return this.#element
  }

  initialize() {}
  connect() {}
  disconnect() {}
}

export default Controller
