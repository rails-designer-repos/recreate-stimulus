class Engine {
  #controllers = new Map()
  #connections = new WeakMap()
  #observer = null

  register(name, controllerClass) {
    this.#controllers.set(name, controllerClass)
  }

  start() {
    this.#observer = new MutationObserver(mutations => {
      for (const { addedNodes, removedNodes } of mutations) {
        for (const node of addedNodes)  if (node.nodeType === Node.ELEMENT_NODE) this.#wireUp(node)

        for (const node of removedNodes)  if (node.nodeType === Node.ELEMENT_NODE) this.#wireDown(node)
      }
    })

    this.#observer.observe(document.body, { childList: true, subtree: true })

    this.#wireUp(document.body)
  }

  stop() {
    this.#observer?.disconnect()

    this.#observer = null
  }

  controllerFor(element) {
    return this.#connections.get(element) ?? null
  }

  // private

  #wireUp(root) {
    const isElement = root.nodeType === Node.ELEMENT_NODE

    if (isElement && root.hasAttribute("data-controller")) this.#wire(root)

    for (const element of root.querySelectorAll?.("[data-controller]") ?? []) this.#wire(element)
  }

  #wireDown(root) {
    const isElement = root.nodeType === Node.ELEMENT_NODE

    if (isElement && root.hasAttribute("data-controller")) this.#unwire(root)

    for (const element of root.querySelectorAll?.("[data-controller]") ?? []) this.#unwire(element)
  }

  #wire(element) {
    if (this.#connections.has(element)) return

    const name = element.getAttribute("data-controller")
    const ControllerClass = this.#controllers.get(name)
    if (!ControllerClass) return

    const controller = new ControllerClass(element)

    this.#connections.set(element, controller)

    controller.connect()
  }

  #unwire(element) {
    const controller = this.#connections.get(element)

    if (!controller) return

    controller.disconnect()

    this.#connections.delete(element)
  }
}

export default Engine
