<script setup lang="ts">
/**
 * What changed for a player coming from an older version: opened from "On your desk",
 * gone from there once closed. The list itself is in core/utils/whatsNew.ts.
 */
import { ref, type Component } from "vue"
import { useI18n } from "vue-i18n"
import {
  ArrowLeftRight,
  Award,
  ClipboardList,
  CloudSun,
  GraduationCap,
  Layers,
  Shield,
  Star,
  Tent,
  Timer,
  TriangleAlert,
  Users,
} from "@lucide/vue"
import { AppButton, AppSheet } from "@/components/ui"
import { WHATS_NEW, type WhatsNewIcon } from "@/modules/core/utils/whatsNew"

const emit = defineEmits<{ close: [] }>()

const { t } = useI18n()
const sheet = ref<InstanceType<typeof AppSheet> | null>(null)

const ICONS: Record<WhatsNewIcon, Component> = {
  cards: TriangleAlert,
  plans: Layers,
  opposition: Shield,
  moments: Timer,
  ratings: Star,
  climate: CloudSun,
  youth: GraduationCap,
  subs: ArrowLeftRight,
  tactics: ClipboardList,
  callup: Users,
  camp: Tent,
  legacy: Award,
}
</script>

<template>
  <AppSheet ref="sheet" :title="t('core.whatsNew.title')" @close="emit('close')">
    <ul class="news">
      <li v-for="item in WHATS_NEW" :key="item.key" class="item">
        <span class="icon"><component :is="ICONS[item.icon]" :size="18" /></span>
        <span class="text">
          <span class="title">
            {{ t(`core.whatsNew.items.${item.key}.title`) }}
            <span class="since">{{ item.since }}</span>
          </span>
          <span class="body">{{ t(`core.whatsNew.items.${item.key}.body`) }}</span>
        </span>
      </li>
    </ul>
    <template #footer>
      <AppButton variant="filled" block @click="sheet?.close()">
        {{ t("core.guide.done") }}
      </AppButton>
    </template>
  </AppSheet>
</template>

<style scoped>
.news {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  margin: 0;
  padding: var(--sp-2) var(--sp-4);
  list-style: none;
}

.item {
  display: flex;
  gap: var(--sp-3);
  align-items: flex-start;
}

.icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--accent-subtle);
  color: var(--accent);
}

.text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.title {
  font-weight: 600;
}

.since {
  margin-inline-start: var(--sp-1);
  font-size: var(--fs-xs);
  font-weight: 500;
  color: var(--text-muted);
}

.body {
  font-size: var(--fs-sm);
  line-height: 1.5;
  color: var(--text-muted);
}
</style>
