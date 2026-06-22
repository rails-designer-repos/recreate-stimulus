import Controller from "stimulus/controller"

class HelloController extends Controller {
  static targets = ["name", "output"]

  connect() {
    console.log("[Stimulus] Hello controller connected")
  }

  disconnect() {
    console.log("[Stimulus] Hello controller disconnected")
  }

  greet(event) {
    const name = this.nameTarget.value || "Stranger"
    const greeting = `Hello, ${name}!`

    this.outputTarget.textContent = greeting
  }
}

export default HelloController
