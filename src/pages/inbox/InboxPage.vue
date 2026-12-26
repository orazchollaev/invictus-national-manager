<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue"
import { useI18n } from "vue-i18n"
import { Mail } from "@lucide/vue"
import { AppChip, AppEmptyState, AppSubTabBar, AppPageShell } from "@/shared/ui"
import { useWorldStore } from "@/data/world/store"
import { useProgressiveList } from "@/shared/composables/useProgressiveList"
import { formatDate } from "@/shared/i18n/dates"
import type { NewsItem, NewsKind } from "@/domain/world/types"

const { t } = useI18n()
const world = useWorldStore()
const tab = ref("mine")
const news = world.derive((w) => w.state.news, [] as NewsItem[])
const kind = ref<NewsKind | null>(null)
const inTab = computed(() => news.value.filter((n) => (tab.value === "mine" ? n.mine : true)))
/** The kinds of news in this tab, most frequent first: one chip each. */
const kinds = computed(() => {
  const count = new Map<NewsKind, number>()
  for (const n of inTab.value) count.set(n.kind, (count.get(n.kind) ?? 0) + 1)
  return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k)
})
const shown = computed(() =>
  inTab.value.filter((n) => !kind.value || n.kind === kind.value).slice(0, 120)
)
const { shown: drawn, restart } = useProgressiveList(shown)
watch([tab, kind], restart)

// Reading the inbox marks it read.
onBeforeUnmount(() => world.markRead(shown.value.filter((n) => !n.read).map((n) => n.id)))
</script>

<template>
  <AppPageShell :title="t('inbox.title')">
    <AppSubTabBar
      :model-value="tab"
      :options="[
        { value: 'mine', label: t('inbox.forYou') },
        { value: 'all', label: t('inbox.world') },
      ]"
      size="sm"
      @update:model-value="(v) => ((tab = v), (kind = null))"
    />
    <div v-if="kinds.length > 1" class="kinds">
      <button class="kind" @click="kind = null">
        <AppChip :variant="kind ? 'neutral' : 'accent'" size="sm">
          {{ t("inbox.kinds.all") }}
        </AppChip>
      </button>
      <button v-for="k in kinds" :key="k" class="kind" @click="kind = k">
        <AppChip :variant="kind === k ? 'accent' : 'neutral'" size="sm">
          {{ t(`inbox.kinds.${k}`) }}
        </AppChip>
      </button>
    </div>
    <AppEmptyState v-if="!shown.length" :icon="Mail" :title="t('inbox.empty')" />
    <div v-else class="group-list">
      <component
        :is="n.link ? 'RouterLink' : 'div'"
        v-for="n in drawn"
        :key="n.id"
        :to="n.link"
        class="item"
      >
        <div class="item-head">
          <span class="item-title" :class="{ 'unread-dot': !n.read }">{{ $tx(n.title) }}</span>
          <span class="item-date">{{ formatDate(n.date) }}</span>
        </div>
        <div class="item-body">{{ $tx(n.body) }}</div>
      </component>
    </div>
  </AppPageShell>
</template>

<style scoped>
.kinds {
  display: flex;
  gap: var(--sp-1);
  overflow-x: auto;
  padding-bottom: var(--sp-1);
  scrollbar-width: none;
}

.kind {
  padding: 0;
  border: none;
  background: none;
}

.item {
  display: block;
  padding: var(--sp-3);
  border-bottom: 1px solid var(--border-light);
  content-visibility: auto;
  contain-intrinsic-size: auto 72px;
  color: var(--text);
  text-decoration: none;
}

.item-head {
  display: flex;
  justify-content: space-between;
  gap: var(--sp-2);
}

.item-title {
  font-weight: 700;
}

.item-date {
  flex-shrink: 0;
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.item-body {
  margin-top: 2px;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}
</style>
