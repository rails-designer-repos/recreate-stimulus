export function wireValues(controller, identifier) {
  for (const [name, type] of Object.entries(controller.constructor.values)) {
    wireValue(controller, identifier, name, type)
  }
}

function wireValue(controller, identifier, name, type) {
  const attributeName = `data-${identifier}-${dasherize(name)}-value`
  const propertyName = `${camelize(name)}Value`
  const existenceName = `has${pascalize(name)}Value`

  let stored = read(controller.element.getAttribute(attributeName), type)

  Object.defineProperty(controller, propertyName, {
    get() {
      return stored
    },

    set(value) {
      const previous = stored

      if (value === previous) return

      stored = value
      controller.element.setAttribute(attributeName, serialize(value, type))

      const changedCallback = `${camelize(name)}ValueChanged`

      if (typeof controller[changedCallback] === "function") {
        controller[changedCallback](value, previous)
      }
    }
  })

  Object.defineProperty(controller, existenceName, {
    get() {
      return controller.element.hasAttribute(attributeName)
    }
  })
}

function read(raw, type) {
  if (type === Number) return raw === "" || raw === null ? null : Number(raw)
  if (type === Boolean) return raw === "true" || raw === "1"
  if (type === Array || type === Object) {
    try { return JSON.parse(raw) } catch { return raw }
  }

  return raw
}

function serialize(value, type) {
  if (type === Array || type === Object) return JSON.stringify(value)

  return String(value)
}

function camelize(value) {
  return value.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())
}

function pascalize(value) {
  return camelize(value).charAt(0).toUpperCase() + camelize(value).slice(1)
}

function dasherize(value) {
  return value.replace(/([A-Z])/g, (_, letter) => `-${letter.toLowerCase()}`)
}
