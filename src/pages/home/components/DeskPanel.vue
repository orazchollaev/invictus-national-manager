<script setup lang="ts">
/**
 * "On your desk": first what waits for an answer, then what the manager can do now
 * between matches — the backroom,
 * a word with a player, dual nationals to win over. The game never stops for
 * these, so without this panel they were easy never to find. A player coming from an
 * older version also finds what is new here, until he has read it.
 */
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { useRouter } from "vue-router"
import {
  Briefcase,
  ChevronRight,
  Globe,
  GraduationCap,
  Handshake,
  Landmark,
  MessageCircle,
  Mic,
  RotateCcw,
  Sparkles,
  Sprout,
  Target,
  Trophy,
  UserCog,
} from "@lucide/vue"
import { AppSectionHeader } from "@/shared/ui"
import { useWorldStore } from "@/data/world/store"
import { useSettingsStore } from "@/data/settings/store"
import { deskItems, type DeskItem, type DeskKind } from "@/pages/home/utils/desk"
import { WHATS_NEW_RELEASE, whatsNewDue } from "@/pages/home/utils/whatsNew"
import { useNotices } from "@/features/notices/composables/useNotices"
import WhatsNewSheet from "@/pages/home/components/WhatsNewSheet.vue"
import { resolveText } from "@/shared/i18n/text"

const { t } = useI18n()
const router = useRouter()
const world = useWorldStore()
const settings = useSettingsStore()

/** What he can do is only his while he has a team. */
const items = world.derive((w) => (w.state.career.nationId ? deskItems(w) : []), [] as DeskItem[])

/** News and choices that can wait: everything with quiet notices on, and the post-match press always. */
const notices = useNotices()
const afterPress = world.derive((w) => !!w.state.pendingPress?.after, false)
const waiting = computed(() =>
  settings.quietNotices
    ? notices.items.value
    : notices.items.value.filter((n) => n.kind === "press" && afterPress.value)
)
const NOTICE_ICONS = {
  offer: Briefcase,
  hosting: Landmark,
  press: Mic,
  board: Target,
  intake: Sprout,
  invite: Trophy,
} as const

const whatsNew = computed(() => whatsNewDue(settings.guideSeen, settings.whatsNewSeen))
const whatsNewOpen = ref(false)
function closeWhatsNew() {
  whatsNewOpen.value = false
  settings.whatsNewSeen = WHATS_NEW_RELEASE
}

const ICONS: Record<DeskKind, typeof UserCog> = {
  staff: UserCog,
  talk: MessageCircle,
  comeback: RotateCcw,
  eligible: Globe,
  promises: Handshake,
  youth: GraduationCap,
  youthDone: GraduationCap,
}

/** An item's parameters, its engine texts put into words. */
function paramsOf(item: DeskItem) {
  const out: Record<string, string | number> = { ...item.params }
  for (const [k, v] of Object.entries(item.texts ?? {})) out[k] = resolveText(v)
  return out
}
</script>

<template>
  <section v-if="waiting.length || items.length || whatsNew" class="desk">
    <AppSectionHeader :title="t('core.desk.title')" />
    <button
      v-for="n in waiting"
      :key="n.key"
      type="button"
      class="desk-row"
      @click="notices.open(n)"
    >
      <span class="desk-icon"><component :is="NOTICE_ICONS[n.kind]" :size="18" /></span>
      <span class="desk-text">
        <span class="desk-title">{{ t(n.title) }}</span>
      </span>
      <ChevronRight :size="18" class="desk-chevron" />
    </button>
    <button v-if="whatsNew" type="button" class="desk-row" @click="whatsNewOpen = true">
      <span class="desk-icon"><Sparkles :size="18" /></span>
      <span class="desk-text">
        <span class="desk-title">
          {{ t("core.whatsNew.deskTitle", { version: WHATS_NEW_RELEASE }) }}
        </span>
        <span class="desk-hint">{{ t("core.whatsNew.deskHint") }}</span>
      </span>
      <ChevronRight :size="18" class="desk-chevron" />
    </button>
    <button
      v-for="item in items"
      :key="item.key"
      type="button"
      class="desk-row"
      @click="router.push(item.to)"
    >
      <span class="desk-icon"><component :is="ICONS[item.kind]" :size="18" /></span>
      <span class="desk-text">
        <span class="desk-title">{{ t(`core.desk.${item.kind}.title`, paramsOf(item)) }}</span>
        <span class="desk-hint">{{ t(`core.desk.${item.kind}.hint`, paramsOf(item)) }}</span>
      </span>
      <ChevronRight :size="18" class="desk-chevron" />
    </button>
    <WhatsNewSheet v-if="whatsNewOpen" @close="closeWhatsNew" />
  </section>
</template>

<style scoped>
.desk {
  padding: var(--sp-4);
  margin-inline: calc(-1 * var(--bleed));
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
  border-radius: 0;
  background: none;
  color: var(--text);
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.desk-icon {
  display: flex;
  flex-shrink: 0;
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
