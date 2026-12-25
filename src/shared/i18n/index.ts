import { i18n } from "./setup"
import { textHelpers } from "./text"

export * from "./setup"

// Installing the i18n plugin also gives every template `$tx`, `$comp` and `$stage`.
const install = i18n.install.bind(i18n)
i18n.install = (app, ...options) => {
  install(app, ...options)
  Object.assign(app.config.globalProperties, textHelpers)
}

export default i18n
