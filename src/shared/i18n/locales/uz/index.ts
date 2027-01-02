import type { LocaleModule } from "../types"
import meta from "./meta"
import commentary from "./commentary"
import engine from "./engine"
import intl from "./intl"
import ui from "./ui"
import { mergeMessages } from "../merge"

const uz: LocaleModule = {
  ...meta,
  messages: mergeMessages(ui, engine),
  commentary,
  intl,
}

export default uz
