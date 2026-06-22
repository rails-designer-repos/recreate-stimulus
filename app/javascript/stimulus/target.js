export function mountTargets(controller, identifier) {
  const targets = controller.constructor.targets

  if (!targets || targets.length === 0) return

  for (const name of targets) defineTargetGetters(controller, identifier, name)
}

function defineTargetGetters(controller, identifier, name) {
  const singularName = `${camelize(name)}Target`
  const pluralName = `${camelize(name)}Targets`
  const existenceName = `has${pascalize(name)}Target`

  Object.defineProperty(controller, singularName, {
    get() {
      return this.element.querySelector(`[data-${identifier}-target="${name}"]`)
    }
  })

  Object.defineProperty(controller, pluralName, {
    get() {
      return this.element.querySelectorAll(`[data-${identifier}-target="${name}"]`)
    }
  })

  Object.defineProperty(controller, existenceName, {
    get() {
      return this.element.querySelector(`[data-${identifier}-target="${name}"]`) !== null
    }
  })
}

function camelize(value) {
  return value.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())
}

function pascalize(value) {
  return camelize(value).charAt(0).toUpperCase() + camelize(value).slice(1)
}
