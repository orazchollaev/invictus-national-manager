<script setup lang="ts">
import { computed, ref } from "vue"
import { useRouter } from "vue-router"
import { useI18n } from "vue-i18n"
import { Download, Flag, Trash2 } from "@lucide/vue"
import { AppButton, AppSheet } from "@/shared/ui"
import { showAlert, showConfirm } from "@/shared/composables/useDialog"
import { logEvent } from "@/shared/lib/analytics"
import { formatDate } from "@/shared/i18n/dates"
import { formatNumber } from "@/shared/i18n/numbers"
import { ModError } from "@/data/mods/format"
import { TooLargeError } from "@/data/market/codec"
import { deletePublished, downloadMod, reportMod } from "@/data/market/market"
import { REPORT_REASONS, type MarketMod, type ReportReason } from "@/data/market/types"
import { useMarketAccount } from "@/features/mods/composables/useMarketAccount"

const props = defineProps<{ mod: MarketMod }>()
const emit = defineEmits<{ close: []; removed: [] }>()

const { t } = useI18n()
const router = useRouter()
const { user, ensureSignedIn } = useMarketAccount()
const busy = ref(false)
const reporting = ref(false)
const isMine = computed(() => user.value?.uid === props.mod.authorUid)

async function run(task: () => Promise<void>) {
  if (busy.value) return
  busy.value = true
  try {
    await task()
  } catch (e) {
    const broken = e instanceof ModError || e instanceof TooLargeError
    await showAlert(t(broken ? "mods.importFailed" : "mods.market.networkError"))
  } finally {
    busy.value = false
  }
}

const download = () =>
  run(async () => {
    const mod = await downloadMod(props.mod, user.value)
    if (!mod) return showAlert(t("mods.notFound"))
    void logEvent("mod_market_download")
    await showAlert(t("mods.market.downloaded", { name: mod.name }))
    void router.push("/mods")
  })

const remove = () =>
  run(async () => {
    const ok = await showConfirm(t("mods.market.deleteConfirm", { name: props.mod.name }), {
      confirmLabel: t("common.delete"),
      dangerous: true,
    })
    if (!ok) return
    await deletePublished(props.mod)
    emit("removed")
    emit("close")
  })

const report = (reason: ReportReason) =>
  run(async () => {
    const me = await ensureSignedIn()
    if (!me) return
    await reportMod(props.mod, me, reason)
    await showAlert(t("mods.market.reported"))
    emit("close")
  })
</script>

<template>
  <AppSheet :title="mod.name" @close="emit('close')">
    <div class="detail">
      <p v-if="mod.description" class="text">{{ mod.description }}</p>
      <p class="text">
        {{
          t("mods.market.changes", {
            edited: formatNumber(mod.edited),
            added: formatNumber(mod.added),
            removed: formatNumber(mod.removed),
          })
        }}
      </p>
      <p class="text muted">
        {{ t("mods.market.by", { name: mod.authorName }) }} ·
        {{ formatDate(new Date(mod.createdAt).toISOString().slice(0, 10)) }}
      </p>

      <AppButton variant="filled" block :disabled="busy" @click="download">
        <Download :size="16" />
        {{ busy ? t("mods.working") : t("mods.market.download") }}
      </AppButton>
      <AppButton v-if="isMine" variant="danger" block :disabled="busy" @click="remove">
        <Trash2 :size="16" />
        {{ t("common.delete") }}
      </AppButton>
      <AppButton
        v-else
        variant="text"
        block
        :disabled="busy"
        :aria-expanded="reporting"
        @click="reporting = !reporting"
      >
        <Flag :size="16" />
        {{ t("mods.market.report") }}
      </AppButton>

      <div v-if="reporting" class="reasons">
        <p class="text muted">{{ t("mods.market.reportReason") }}</p>
        <AppButton v-for="r in REPORT_REASONS" :key="r" :disabled="busy" @click="report(r)">
          {{ t(`mods.market.reason.${r}`) }}
        </AppButton>
      </div>
    </div>
  </AppSheet>
</template>

<style scoped>
.detail {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-4) var(--sp-4) calc(var(--sp-4) + var(--safe-bottom));
}

.text {
  margin: 0;
  overflow-wrap: anywhere;
}

.muted {
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.reasons {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-2);
}

.reasons .text {
  width: 100%;
}
</style>
