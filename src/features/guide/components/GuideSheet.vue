<script setup lang="ts">
/**
 * How the game is played, in nine short steps: shown once when a first career
 * opens on Home, and again from More → How to play. The steps follow the loop
 * the player actually goes through — the calendar, the call-up, the match, the
 * days between matches and the people in them, the board — so each one is what
 * he is about to meet.
 */
import { computed, onMounted, ref, type Component } from "vue"
import { useI18n } from "vue-i18n"
import {
  CalendarDays,
  ClipboardList,
  Flag,
  GraduationCap,
  Landmark,
  MessageCircle,
  Play,
  Swords,
  Users,
} from "@lucide/vue"
import { AppButton, AppSheet } from "@/shared/ui"
import { logEvent } from "@/shared/lib/analytics"

const emit = defineEmits<{ close: [] }>()

onMounted(() => void logEvent("guide_open"))

const { t } = useI18n()
const sheet = ref<InstanceType<typeof AppSheet> | null>(null)

const STEPS: { key: string; icon: Component }[] = [
  { key: "welcome", icon: Flag },
  { key: "calendar", icon: CalendarDays },
  { key: "callup", icon: Users },
  { key: "match", icon: Play },
  { key: "tactics", icon: Swords },
  { key: "desk", icon: ClipboardList },
  { key: "players", icon: MessageCircle },
  { key: "youth", icon: GraduationCap },
  { key: "board", icon: Landmark },
]

const index = ref(0)
const step = computed(() => STEPS[index.value])
const last = computed(() => index.value === STEPS.length - 1)

function next() {
  if (last.value) sheet.value?.close()
  else index.value++
}
</script>

<template>
  <AppSheet ref="sheet" :title="t('core.guide.title')" @close="emit('close')">
    <div class="guide">
      <div class="icon">
        <component :is="step.icon" :size="28" />
      </div>
      <h2 class="step-title">{{ t(`core.guide.steps.${step.key}.title`) }}</h2>
      <p class="step-body">{{ t(`core.guide.steps.${step.key}.body`) }}</p>
      <div class="dots" role="tablist" :aria-label="t('core.guide.title')">
        <button
          v-for="(s, i) in STEPS"
          :key="s.key"
          class="dot"
          :class="{ on: i === index }"
          role="tab"
          :aria-selected="i === index"
          :aria-label="t(`core.guide.steps.${s.key}.title`)"
          @click="index = i"
        />
      </div>
    </div>
    <template #footer>
      <div class="actions">
        <AppButton v-if="index > 0" variant="tonal" block @click="index--">
          {{ t("common.back") }}
        </AppButton>
        <AppButton variant="filled" block @click="next">
          {{ last ? t("core.guide.done") : t("common.next") }}
        </AppButton>
      </div>
    </template>
  </AppSheet>
</template>

<style scoped>
.guide {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-4) var(--sp-4) var(--sp-2);
  text-align: center;
}

.icon {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--accent-subtle);
  color: var(--accent);
}

.step-title {
  margin: 0;
  font-size: var(--fs-lg);
  font-weight: 700;
}

.step-body {
  margin: 0;
  max-width: 420px;
  min-height: 6.4em;
  font-size: var(--fs-base);
  line-height: 1.6;
  color: var(--text-muted);
}

.dots {
  display: flex;
  gap: var(--sp-2);
}

.dot {
  width: 8px;
  height: 8px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: var(--border);
  cursor: pointer;
  transition:
    width var(--dur-fast) var(--ease),
    background var(--dur-fast) var(--ease);
}

.dot.on {
  width: 22px;
  border-radius: var(--radius-pill);
  background: var(--accent);
}

.actions {
  display: flex;
  gap: var(--sp-2);
  width: 100%;
  padding: var(--sp-2) var(--sp-4) calc(var(--safe-bottom) + var(--sp-3));
}

@media (prefers-reduced-motion: reduce) {
  .dot {
    transition: none;
  }
}
</style>
