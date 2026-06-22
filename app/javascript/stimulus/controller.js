import { wireTargets } from "stimulus/target"
import { wireValues } from "stimulus/value"

class Controller {
  #element

  static targets = []
  static values = {}

  constructor(element) {
    this.#element = element

    this.initialize()
    this.#rig()
  }

  get element() {
    return this.#element
  }

  initialize() {}
  connect() {}
  disconnect() {}

  // private

  #rig() {
    const identifier = this.element.getAttribute("data-controller")

    wireTargets(this, identifier)
    wireValues(this, identifier)
  }
}

export default Controller
