import "@hotwired/turbo-rails"

import Engine from "stimulus/engine"
import { energize } from "stimulus/action"
import HelloController from "controllers/hello_controller"

const engine = new Engine()

engine.register("hello", HelloController)

energize(element => engine.controllerFor(element))

engine.start()
