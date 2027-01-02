<script setup lang="ts">
import { computed, ref, watch } from "vue"
import { useRoute, useRouter } from "vue-router"
import { useI18n } from "vue-i18n"
import { Download, Store } from "@lucide/vue"
import {
  AppButton,
  AppButtonGroup,
  AppEmptyState,
  AppIcon,
  AppListItem,
  AppPageShell,
} from "@/shared/ui"
import { showAlert, showConfirm } from "@/shared/composables/useDialog"
import { formatNumber } from "@/shared/i18n/numbers"
import { deleteAccount, listMarket, listOwn } from "@/data/market/market"
import type { MarketMod } from "@/data/market/types"
import { useMarketAccount } from "@/features/mods/composables/useMarketAccount"
import ModDetailSheet from "./components/ModDetailSheet.vue"

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const { user, restore, ensureSignedIn, leave } = useMarketAccount()

type Tab = "new" | "popular" | "mine"
const tabs = computed(() =>
  (["new", "popular", "mine"] as const).map((value) => ({
    value,
    label: t(`mods.market.${value}`),
  }))
)
const tab = computed<Tab>(() => {
  const asked = route.query.tab
  return asked === "popular" || asked === "mine" ? asked : "new"
})
// In the address, so coming back returns to the same tab.
const openTab = (value: string) => void router.replace({ query: { tab: value } })

const mods = ref<MarketMod[]>([])
const cursor = ref<string | null>(null)
const loading = ref(false)
const failed = ref(false)
const selected = ref<MarketMod | null>(null)
const busy = ref(false)

let request = 0

async function load(more = false) {
  // A slow answer for the tab just left must not land in this one.
  const mine = ++request
  if (!more) {
    mods.value = []
    cursor.value = null
  }
  loading.value = true
  failed.value = false
  try {
    await restore()
    const page =
      tab.value !== "mine"
        ? await listMarket(tab.value, cursor.value)
        : { mods: user.value ? await listOwn(user.value.uid) : [], cursor: null }
    if (mine !== request) return
    mods.value = [...mods.value, ...page.mods]
    cursor.value = page.cursor
  } catch {
    if (mine === request) failed.value = true
  } finally {
    if (mine === request) loading.value = false
  }
}

watch(tab, () => load(), { immediate: true })

async function signIn() {
  if (await ensureSignedIn()) await load()
}

async function signOut() {
  await leave()
  await load()
}

async function removeAccount() {
  const me = user.value
  if (!me || busy.value) return
  const ok = await showConfirm(t("mods.market.deleteAccountConfirm"), {
    confirmLabel: t("mods.market.deleteAccount"),
    dangerous: true,
  })
  if (!ok) return
  busy.value = true
  try {
    await deleteAccount(me)
    user.value = null
  } catch (e) {
    const old = /requires-recent-login/i.test(`${(e as { code?: string })?.code} ${e}`)
    await showAlert(t(old ? "mods.market.reauthNeeded" : "mods.market.networkError"))
  } finally {
    busy.value = false
  }
  await load()
}
</script>

<template>
  <AppPageShell back :title="t('mods.market.title')" :subtitle="t('mods.market.subtitle')">
    <AppButtonGroup :model-value="tab" :options="tabs" block @update:model-value="openTab" />

    <div v-if="mods.length" class="group-list">
      <AppListItem
        v-for="m in mods"
        :key="m.id"
        :title="m.name"
        :subtitle="m.description || t('mods.market.by', { name: m.authorName })"
        @open="selected = m"
      >
        <template #trail>
          <span class="downloads">
            <AppIcon :icon="Download" size="xs" />
            {{ formatNumber(m.downloads) }}
          </span>
        </template>
      </AppListItem>
    </div>

    <p v-if="loading" class="note">{{ t("mods.working") }}</p>
    <AppEmptyState v-else-if="failed" :description="t('mods.market.networkError')">
      <template #action>
        <AppButton @click="load(mods.length > 0)">{{ t("common.retry") }}</AppButton>
      </template>
    </AppEmptyState>
    <AppEmptyState
      v-else-if="tab === 'mine' && !user"
      :icon="Store"
      :description="t('mods.market.signInHint')"
    >
      <template #action>
        <AppButton variant="filled" @click="signIn">{{ t("mods.market.signIn") }}</AppButton>
      </template>
    </AppEmptyState>
    <AppEmptyState
      v-else-if="!mods.length"
      :icon="Store"
      :description="t(tab === 'mine' ? 'mods.market.mineEmpty' : 'mods.market.empty')"
    />
    <AppButton v-else-if="cursor" variant="text" block @click="load(true)">
      {{ t("mods.market.loadMore") }}
    </AppButton>

    <div v-if="tab === 'mine' && user" class="account">
      <p class="note">{{ t("mods.market.signedInAs", { name: user.name }) }}</p>
      <AppButton variant="text" :disabled="busy" @click="signOut">
        {{ t("mods.market.signOut") }}
      </AppButton>
      <AppButton variant="danger" :disabled="busy" @click="removeAccount">
        {{ t("mods.market.deleteAccount") }}
      </AppButton>
    </div>

    <ModDetailSheet
      v-if="selected"
      :mod="selected"
      @close="selected = null"
      @removed="mods = mods.filter((m) => m.id !== selected?.id)"
    />
  </AppPageShell>
</template>

<style scoped>
.downloads {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: var(--fs-sm);
  font-variant-numeric: tabular-nums;
  color: var(--text-muted);
}

.note {
  margin: 0;
  font-size: var(--fs-sm);
  text-align: center;
  color: var(--text-muted);
}

.account {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--sp-2);
  margin-top: var(--sp-4);
}

.account .note {
  width: 100%;
}
</style>
