import { defineStore } from "pinia"
import { computed, ref } from "vue"
import { mergeRecords, recordOf, summarise, type LegacyRecord } from "@/engine/career/legacy"
import type { World } from "@/engine/world/world"

/** Careers kept; past it the oldest without a trophy or a challenge won goes first. */
const MOST = 200

/**
 * The manager's legacy across careers. Small, and saved by the persistence plugin, apart
 * from the save slots: deleting a save leaves it alone.
 */
export const useLegacyStore = defineStore("legacy", () => {
  const records = ref<LegacyRecord[]>([])
  const summary = computed(() => summarise(records.value))

  /** Bring the legacy up to date with a career. Called whenever that career is saved. */
  async function remember(world: World, modded: boolean) {
    const now = recordOf(world, modded)
    if (!now) return
    // Written before the stored records are in, it would be overwritten by them.
    await useLegacyStore().$persistedState?.isReady()
    const list = [...records.value]
    const at = list.findIndex((r) => r.id === now.id)
    if (at >= 0) list[at] = mergeRecords(list[at], now)
    else list.push(now)
    if (list.length > MOST) {
      const plain = list.findIndex(
        (r) => r.challenge?.status !== "won" && r.jobs.every((j) => !j.trophies.length)
      )
      list.splice(plain >= 0 ? plain : 0, 1)
    }
    records.value = list
  }

  return { records, summary, remember }
})
