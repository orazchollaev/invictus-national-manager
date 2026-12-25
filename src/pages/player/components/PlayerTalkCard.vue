<script setup lang="ts">
/**
 * On one of his own players' pages: a word with him. Each kind of talk shows
 * whether it is open and, if not, why; the answer comes back as his reaction and
 * what it did to his morale.
 */
import { formatSigned } from "@/shared/i18n/numbers"
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import { Hand, HeartHandshake, MessageCircleWarning, Sparkles, ThumbsUp } from "@lucide/vue"
import type { Component } from "vue"
import { AppButton, AppCard, AppSectionHeader } from "@/shared/ui"
import { showAlert } from "@/shared/composables/useDialog"
import { formatDate } from "@/shared/i18n/dates"
import { resolveText } from "@/shared/i18n/text"
import { nextTalk, talkBlock, TALK_KINDS, type TalkKind } from "@/domain/players/talks"
import type { Player } from "@/domain/core/types"
import { useWorldStore } from "@/data/world/store"

const props = defineProps<{ player: Player }>()

const { t } = useI18n()
const world = useWorldStore()

const ICONS: Record<TalkKind, Component> = {
  praise: ThumbsUp,
  encourage: Sparkles,
  promise: HeartHandshake,
  warn: MessageCircleWarning,
  comeback: Hand,
}

/** The talks worth showing for him: a retired player only hears the plea to return. */
const options = world.derive(
  (w) =>
    TALK_KINDS.filter((k) => (props.player.intlRetired ? k === "comeback" : k !== "comeback")).map(
      (kind) => ({ kind, block: talkBlock(w, props.player, kind) })
    ),
  [] as { kind: TalkKind; block: ReturnType<typeof talkBlock> }[]
)

const waitUntil = world.derive((w) => nextTalk(w, props.player), null)
const hint = computed(() =>
  waitUntil.value ? t("talk.wait", { date: formatDate(waitUntil.value) }) : t("talk.hint")
)

async function say(kind: TalkKind) {
  const out = world.talk(props.player.id, kind)
  if (!out) return
  const change = out.morale === 0 ? "" : ` (${t("talk.morale", { n: formatSigned(out.morale) })})`
  await showAlert(`${resolveText(out.reaction)}${change}`)
}
</script>

<template>
  <AppCard padding="md" class="talk">
    <AppSectionHeader :title="t('talk.title')" />
    <p class="hint">{{ hint }}</p>
    <div class="options">
      <AppButton
        v-for="o in options"
        :key="o.kind"
        variant="tonal"
        block
        class="option"
        :disabled="o.block !== null"
        @click="say(o.kind)"
      >
        <component :is="ICONS[o.kind]" :size="18" class="icon" />
        <span class="text">
          <span class="label">{{ t(`talk.kind.${o.kind}`) }}</span>
          <span v-if="o.block && o.block !== 'wait'" class="why">
            {{ t(`talk.block.${o.block}`) }}
          </span>
        </span>
      </AppButton>
    </div>
  </AppCard>
</template>

<style scoped>
.talk :deep(.card-body) {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.hint {
  margin: 0;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.options {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.option {
  justify-content: flex-start;
  text-align: start;
}

.icon {
  flex-shrink: 0;
  color: var(--accent);
}

.text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.label {
  font-weight: 600;
}

.why {
  font-size: var(--fs-xs);
  font-weight: 400;
  color: var(--text-muted);
  white-space: normal;
}
</style>
