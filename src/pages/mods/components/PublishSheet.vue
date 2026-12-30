<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"
import { useI18n } from "vue-i18n"
import { AppButton, AppField, AppSheet } from "@/shared/ui"
import { showAlert } from "@/shared/composables/useDialog"
import { logError } from "@/shared/lib/analytics"
import { loadMod } from "@/data/mods/mods"
import { PublishError, publishMod } from "@/data/market/market"
import { TooLargeError } from "@/data/market/codec"
import { MAX_AUTHOR, MAX_DESCRIPTION, MODS_PER_USER, type MarketUser } from "@/data/market/types"

const props = defineProps<{ modId: string; author: string; user: MarketUser }>()
const emit = defineEmits<{ close: [] }>()

const { t } = useI18n()
const router = useRouter()
const author = ref(props.author.slice(0, MAX_AUTHOR))
const description = ref("")
const busy = ref(false)

async function submit() {
  if (busy.value || !author.value.trim()) return
  busy.value = true
  try {
    const mod = await loadMod(props.modId)
    if (!mod) return emit("close")
    await publishMod(mod, props.user, { author: author.value, description: description.value })
    void router.push("/mods/market?tab=mine")
  } catch (e) {
    if (e instanceof PublishError)
      await showAlert(t(`mods.market.${e.reason}`, { n: MODS_PER_USER }))
    else if (e instanceof TooLargeError) await showAlert(t("mods.market.tooLarge"))
    else {
      void logError("market_publish", e)
      await showAlert(t("mods.market.networkError"))
    }
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <AppSheet :title="t('mods.market.publish')" @close="emit('close')">
    <div class="publish">
      <AppField :label="t('mods.author')" layout="stack">
        <input v-model="author" class="input" :maxlength="MAX_AUTHOR" autocomplete="off" />
      </AppField>
      <AppField :label="t('mods.market.description')" layout="stack">
        <textarea v-model="description" class="input" rows="3" :maxlength="MAX_DESCRIPTION" />
      </AppField>
      <p class="notice">{{ t("mods.market.notice") }}</p>
      <AppButton variant="filled" block :disabled="busy || !author.trim()" @click="submit">
        {{ busy ? t("mods.working") : t("mods.market.publish") }}
      </AppButton>
    </div>
  </AppSheet>
</template>

<style scoped>
.publish {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-4) var(--sp-4) calc(var(--sp-4) + var(--safe-bottom));
}

.input {
  width: 100%;
  box-sizing: border-box;
}

textarea.input {
  padding: var(--sp-2) var(--sp-3);
  border: 1px solid transparent;
  border-radius: var(--radius);
  color: var(--text);
  font: inherit;
  resize: vertical;
}
</style>
