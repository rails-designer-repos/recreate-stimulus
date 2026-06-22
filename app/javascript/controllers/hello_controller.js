import Controller from "stimulus/controller"

class HelloController extends Controller {
  static targets = ["name", "output"]
  static values = { count: Number }

  connect() {
    console.log("[Stimulus] Hello controller connected")
  }

  disconnect() {
    console.log("[Stimulus] Hello controller disconnected")
  }

  greet() {
    this.countValue = this.countValue + 1

    const name = this.nameTarget.value || "Stranger"
    const greeting = `Hello, ${name}! (count: ${this.countValue})`

    this.outputTarget.textContent = greeting
  }

  // private

  countValueChanged(current, previous) {
    console.log(`[Stimulus] count changed from ${previous} to ${current}`)
  }
}

export default HelloController
