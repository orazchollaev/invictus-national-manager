import { computed, toValue, type ComputedRef, type MaybeRefOrGetter } from "vue"
import type { Player } from "@/domain/core/types"
import { useWorldStore } from "@/data/world/store"
import { squadNumbers } from "@/features/kits/utils/numbers"

/** Shirt numbers of a nation's named squad, by player id. */
export function useSquadNumbers(
  nation: MaybeRefOrGetter<string | null | undefined>
): ComputedRef<Map<string, number>> {
  const world = useWorldStore()
  const squad = world.derive(
    (w) => (id: string) =>
      (w.state.nations[id]?.squad ?? [])
        .map((p) => w.state.players[p])
        .filter((p): p is Player => !!p),
    () => [] as Player[]
  )
  return computed(() => squadNumbers(squad.value(toValue(nation) ?? "")))
}
