<script setup lang="ts">
/**
 * "On your desk": what the manager can do now between matches — the backroom,
 * a word with a player, dual nationals to win over. The game never stops for
 * these, so without this panel they were easy never to find.
 */
import { useI18n } from "vue-i18n"
import { useRouter } from "vue-router"
import { ChevronRight, Globe, Handshake, MessageCircle, RotateCcw, UserCog } from "@lucide/vue"
import { AppSectionHeader } from "@/components/ui"
import { useWorldStore } from "@/modules/world/store"
import { deskItems, type DeskItem, type DeskKind } from "@/modules/core/utils/desk"

const { t } = useI18n()
const router = useRouter()
const world = useWorldStore()

const items = world.derive((w) => deskItems(w), [] as DeskItem[])

const ICONS: Record<DeskKind, typeof UserCog> = {
  staff: UserCog,
  talk: MessageCircle,
  comeback: RotateCcw,
  eligible: Globe,
  promises: Handshake,
}
</script>

<template>
  <section v-if="items.length" class="desk">
    <AppSectionHeader :title="t('core.desk.title')" />
    <button
      v-for="item in items"
      :key="item.key"
      type="button"
      class="desk-row"
      @click="router.push(item.to)"
    >
      <span class="desk-icon"><component :is="ICONS[item.kind]" :size="18" /></span>
      <span class="desk-text">
        <span class="desk-title">{{ t(`core.desk.${item.kind}.title`, item.params) }}</span>
        <span class="desk-hint">{{ t(`core.desk.${item.kind}.hint`, item.params) }}</span>
      </span>
      <ChevronRight :size="18" class="desk-chevron" />
    </button>
  </section>
</template>

<style scoped>
.desk {
  padding: var(--sp-4);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  background: var(--surface);
}

.desk-row {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  width: 100%;
  padding: var(--sp-3) 0;
  border: 0;
  border-top: 1px solid var(--border-light);
  background: none;
  color: var(--text);
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.desk-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--accent) 12%, var(--surface));
  color: var(--accent);
}

.desk-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.desk-title {
  font-weight: 600;
}

.desk-hint {
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.desk-chevron {
  flex-shrink: 0;
  color: var(--text-muted);
}
</style>
