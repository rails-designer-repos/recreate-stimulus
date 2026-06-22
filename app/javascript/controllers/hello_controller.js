import Controller from "stimulus/controller"

class HelloController extends Controller {
  connect() {
    console.log("[Stimulus] Hello controller connected", this.element)

    this.element.textContent = "Hello from the Stimulus recreation 👋"
  }

  disconnect() {
    console.log("[Stimulus] Hello controller disconnected")
  }
}

export default HelloController
