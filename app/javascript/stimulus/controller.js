import { mountTargets } from "stimulus/target"

class Controller {
  #element

  static targets = []

  constructor(element) {
    this.#element = element

    this.initialize()
    this.#apply()
  }

  get element() {
    return this.#element
  }

  initialize() {}
  connect() {}
  disconnect() {}

  // private

  #apply() {
    const identifier = this.element.getAttribute("data-controller")

    mountTargets(this, identifier)
  }
}

export default Controller
