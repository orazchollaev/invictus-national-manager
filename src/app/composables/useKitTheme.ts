import { watch } from "vue"
import { useSettingsStore } from "@/data/settings/store"
import { useWorldStore } from "@/data/world/store"
import { setStatusBar } from "@/app/composables/useStatusBar"
import { actVars, HOUSE_KIT, kitOf, kitVars } from "@/features/kits/utils/kits"

/** The whole app wears the shirt of the nation he manages. */
export function useKitTheme() {
  const world = useWorldStore()
  const settings = useSettingsStore()
  const kit = world.derive(
    (w) => (w.state.career.nationId ? kitOf(w.state.career.nationId) : HOUSE_KIT),
    HOUSE_KIT
  )
  watch(
    [kit, () => settings.theme],
    ([k, theme]) => {
      const root = document.documentElement.style
      for (const [name, value] of Object.entries({ ...kitVars(k), ...actVars(k, theme) }))
        root.setProperty(name, value)
      void setStatusBar(k.base)
    },
    { immediate: true }
  )
}
