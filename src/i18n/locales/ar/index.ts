import type { LocaleModule } from "../types"
import meta from "./meta"
import commentary from "./commentary"
import engine from "./engine"
import ui from "./ui"
import { mergeMessages } from "../merge"

const ar: LocaleModule = {
  ...meta,
  messages: mergeMessages(ui, engine),
  commentary,
}

export default ar
