<script setup lang="ts">
import { AppStatPill } from "@/shared/ui"
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import { Ban, Cross, TrendingDown, TrendingUp } from "@lucide/vue"
import type { Player } from "@/domain/core/types"
import PersonFace from "@/features/players/components/PersonFace.vue"
import { abilityTone, age, positionTone } from "@/features/players/utils/format"
import { useWorldStore } from "@/data/world/store"

const props = defineProps<{
  player: Player
  /** Hide the club line in tight lists. */
  compact?: boolean
  /** Not clickable (selection lists handle their own taps). */
  static?: boolean
}>()

const { t } = useI18n()
const world = useWorldStore()
const date = computed(() => world.date)
const club = computed(() => world.world?.clubs.get(props.player.clubId))
const injured = computed(() => !!props.player.injury && props.player.injury.until > date.value)
/** Out of his nation's next match (a ban from a competition he is not playing in is not). */
const suspended = computed(
  () => !!props.player.banned && (world.world?.suspendedNext(props.player) ?? true)
)
</script>

<template>
  <component
    :is="static ? 'div' : 'RouterLink'"
    :to="static ? undefined : `/player/${player.id}`"
    class="prow"
  >
    <span class="prow-pos" :style="{ color: positionTone(player.pos) }">{{ player.pos }}</span>
    <slot name="lead"><PersonFace :player="player" :size="36" head /></slot>
    <div class="prow-main">
      <div class="prow-name">
        {{ player.first }}
        <strong>{{ player.last }}</strong>
        <Cross v-if="injured" :size="14" class="prow-icon prow-icon--injury" />
        <Ban v-if="suspended" :size="14" class="prow-icon prow-icon--ban" />
      </div>
      <div v-if="!compact" class="prow-sub">
        {{ age(player, date) }} ·
        <bdi>{{ club?.name ?? t("squad.freeAgent") }}</bdi>
        <template v-if="player.caps">
          {{ ` · ${t("squad.capsLine", { n: player.caps })}` }}
        </template>
      </div>
      <slot name="extra" />
    </div>
    <TrendingUp v-if="player.form >= 2" :size="16" class="prow-form up" />
    <TrendingDown v-else-if="player.form <= -2" :size="16" class="prow-form down" />
    <slot name="trailing">
      <AppStatPill :value="Math.round(player.ca)" :tone="abilityTone(player.ca)" />
    </slot>
  </component>
</template>

<style scoped>
.prow {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: var(--sp-2) var(--sp-4);
  border-bottom: 1px solid var(--border-light);
  color: var(--text);
  text-decoration: none;
  min-height: 52px;
  /* Rows off the screen are not laid out or painted until scrolled near. */
  content-visibility: auto;
  contain-intrinsic-size: auto 52px;
}

.prow-pos {
  width: 28px;
  flex-shrink: 0;
  font-family: var(--font-num);
  font-size: 18px;
  font-weight: 700;
}

.prow-main {
  flex: 1;
  min-width: 0;
}

.prow-name {
  overflow: hidden;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.prow-sub {
  font-size: var(--fs-xs);
  color: var(--text-muted);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.prow-icon {
  margin-inline-start: 2px;
  vertical-align: -2px;
}

.prow-icon--injury {
  color: var(--danger);
}

.prow-icon--ban {
  color: var(--warning);
}

.prow-form.up {
  color: var(--success);
}

.prow-form.down {
  color: var(--danger);
}
</style>
