import "@hotwired/turbo-rails"

import Engine from "stimulus/engine"
import HelloController from "controllers/hello_controller"

const engine = new Engine()

engine.register("hello", HelloController)
engine.start()
