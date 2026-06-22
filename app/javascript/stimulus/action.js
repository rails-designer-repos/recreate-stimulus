const DELEGATED_EVENTS = ["click", "submit", "change", "input", "keydown", "keyup"]

let controllerLookup = null

export function energize(lookup) {
  controllerLookup = lookup

  for (const eventType of DELEGATED_EVENTS) document.addEventListener(eventType, spark)
}

function spark(event) {
  const actionElement = event.target.closest("[data-action]")
  if (!actionElement) return

  const raw = actionElement.getAttribute("data-action")
  const descriptors = raw.split(" ").map(part => part.trim()).filter(Boolean)

  for (const descriptor of descriptors) {
    const route = deconstruct(descriptor, event.type)
    if (!route) continue

    const controllerElement = actionElement.closest(`[data-controller~="${route.identifier}"]`)
    if (!controllerElement) continue

    const controller = controllerLookup(controllerElement)
    if (!controller) continue

    if (typeof controller[route.methodName] === "function") controller[route.methodName](event)
  }
}

function deconstruct(descriptor, eventType) {
  const parts = descriptor.split("->")

  if (parts.length === 2) {
    const eventPart = parts[0].trim()
    if (eventPart !== eventType) return null

    const rest = parts[1].split("#")
    if (rest.length !== 2) return null

    return {
      identifier: rest[0].trim(),
      methodName: rest[1].trim()
    }
  }

  if (parts.length === 1) {
    const rest = parts[0].split("#")
    if (rest.length !== 2) return null

    return {
      identifier: rest[0].trim(),
      methodName: rest[1].trim()
    }
  }

  return null
}
