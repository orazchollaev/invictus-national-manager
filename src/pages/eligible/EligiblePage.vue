<script setup lang="ts">
/**
 * Dual nationals who could still choose the manager's nation: playing for another
 * country's pool, never tied to it by a competitive match. Each shows how likely
 * he is to say yes, and the manager can make his case (domain/players/heritage.ts).
 */
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import { Globe } from "@lucide/vue"
import { AppButton, AppCard, AppEmptyState, AppPageShell, AppStatPill } from "@/shared/ui"
import NationFlag from "@/features/nations/components/NationFlag.vue"
import PlayerRow from "@/features/players/components/PlayerRow.vue"
import { showAlert } from "@/shared/composables/useDialog"
import { formatDate } from "@/shared/i18n/dates"
import { nationName } from "@/shared/i18n/text"
import { approachChance, eligibleFor, nextApproach } from "@/domain/players/heritage"
import { fullName } from "@/domain/players/ability"
import type { Player } from "@/domain/core/types"
import { useWorldStore } from "@/data/world/store"

const { t } = useI18n()
const world = useWorldStore()

/** The best fifty: enough to scout from, short enough to read. */
const SHOWN = 50

const rows = world.derive(
  (w) => {
    const me = w.state.career.nationId
    if (!me) return []
    return eligibleFor(w, me)
      .slice(0, SHOWN)
      .map((p) => ({
        player: p,
        chance: Math.round(approachChance(w, p, me) * 100),
        retry: nextApproach(w, p),
      }))
  },
  [] as { player: Player; chance: number; retry: string | null }[]
)

const me = computed(() => world.me)

async function makeCase(p: Player) {
  const name = fullName(p)
  const from = nationName(p.nationId)
  const out = world.approachPlayer(p.id)
  if (!out) return
  await showAlert(
    out.yes
      ? t("heritage.yes", { name, nation: nationName(me.value ?? "") })
      : t("heritage.no", { name, from })
  )
}
</script>

<template>
  <AppPageShell :title="t('heritage.title')" :subtitle="t('heritage.subtitle')" back>
    <AppCard v-if="!rows.length" padding="md">
      <AppEmptyState :icon="Globe" :description="t('heritage.empty')" />
    </AppCard>

    <AppCard v-else padding="none" class="list">
      <div v-for="r in rows" :key="r.player.id" class="row">
        <PlayerRow :player="r.player">
          <template #extra>
            <span class="from">
              <NationFlag :id="r.player.nationId" :size="14" />
              {{ t("heritage.playsFor", { nation: nationName(r.player.nationId) }) }}
            </span>
          </template>
          <template #trailing>
            <AppStatPill :value="`${r.chance}%`" />
          </template>
        </PlayerRow>
        <div class="action">
          <span v-if="r.retry" class="hint">
            {{ t("heritage.retry", { date: formatDate(r.retry) }) }}
          </span>
          <AppButton v-else variant="tonal" size="sm" @click="makeCase(r.player)">
            {{ t("heritage.approach") }}
          </AppButton>
        </div>
      </div>
    </AppCard>
  </AppPageShell>
</template>

<style scoped>
.list {
  overflow: hidden;
}

.row {
  border-bottom: 1px solid var(--border-light);
}

.row:last-child {
  border-bottom: none;
}

.row :deep(.prow) {
  border-bottom: none;
}

.from {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1);
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.action {
  display: flex;
  justify-content: flex-end;
  padding: 0 var(--sp-3) var(--sp-2);
}

.hint {
  font-size: var(--fs-xs);
  color: var(--text-muted);
}
</style>
