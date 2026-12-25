import type { LocaleModule } from "../types"
import meta from "./meta"
import engine from "./engine"
import ui from "./ui"
import { mergeMessages } from "../merge"

const en: LocaleModule = {
  ...meta,
  messages: mergeMessages(ui, engine),
}

export default en
