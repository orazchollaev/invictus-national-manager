<script setup lang="ts">
import { onMounted, ref } from "vue"
import { useI18n } from "vue-i18n"
import { Download, Plus, Trash2, Upload } from "@lucide/vue"
import { AppButton } from "@/shared/ui"
import NationFlag from "@/features/nations/components/NationFlag.vue"
import {
  deleteSlot,
  exportSlot,
  importSlot,
  listSlots,
  SLOT_COUNT,
  type SlotMeta,
} from "@/data/world/saves"
import { exportTextFile, pickTextFile } from "@/shared/lib/files"
import { logError } from "@/shared/lib/analytics"
import { showToast } from "@/shared/composables/useToast"
import { useWorldStore } from "@/data/world/store"
import { flagUrl } from "@/shared/lib/flags"
import { nationName } from "@/shared/i18n/text"
import { formatDate } from "@/shared/i18n/dates"
import { showAlert, showConfirm } from "@/shared/composables/useDialog"

const props = defineProps<{
  /** load: open a save. new: pick a slot for a new career (overwrite asks first). */
  mode: "load" | "new"
}>()

const emit = defineEmits<{ pick: [slot: number] }>()

const { t } = useI18n()
const world = useWorldStore()
const slots = ref<(SlotMeta | null)[]>(Array(SLOT_COUNT).fill(null))

async function refresh() {
  slots.value = await listSlots()
}

onMounted(refresh)

const nationLabel = (meta: SlotMeta) =>
  meta.nation?.name ?? (meta.nationId ? nationName(meta.nationId) : t("career.slots.unemployed"))

async function choose(n: number) {
  const meta = slots.value[n - 1]
  if (props.mode === "load" && !meta) return
  if (props.mode === "new" && meta) {
    const ok = await showConfirm(t("career.slots.overwrite", { name: meta.managerName, n }), {
      confirmLabel: t("career.slots.overwriteBtn"),
      dangerous: true,
    })
    if (!ok) return
  }
  emit("pick", n)
}

async function remove(n: number) {
  const ok = await showConfirm(t("career.slots.deleteConfirm"), {
    confirmLabel: t("career.slots.delete"),
    dangerous: true,
  })
  if (!ok) return
  await deleteSlot(n)
  if (world.slot === n) world.close()
  await refresh()
}

/**
 * A save as a file, for a backup or another phone. The open game is saved first,
 * so the file is the career as it stands rather than as of the last autosave.
 */
const working = ref(false)
async function exportSave(n: number) {
  if (working.value) return
  working.value = true
  try {
    if (world.slot === n && world.world && !(await world.save())) return
    const file = await exportSlot(n)
    if (file) await exportTextFile(file.name, file.parts)
  } catch (e) {
    void logError("save-export", e)
  } finally {
    working.value = false
  }
}

async function importSave(n: number) {
  if (working.value) return
  const text = await pickTextFile()
  if (!text) return
  working.value = true
  try {
    // The open game in that slot would write itself over the import on its next save.
    const result = await importSlot(n, text, async () => {
      if (world.slot === n) await world.closeAndSettle()
    })
    if (result !== "ok") {
      await showAlert(t(result === "newer" ? "world.newerSave" : "career.slots.importFailed"))
      return
    }
    showToast(t("career.slots.imported"))
    await refresh()
  } finally {
    working.value = false
  }
}
</script>

<template>
  <div class="slots">
    <div v-for="(meta, i) in slots" :key="i" class="slot" :class="{ 'slot--empty': !meta }">
      <button class="slot-main" :disabled="mode === 'load' && !meta" @click="choose(i + 1)">
        <span class="slot-num">{{ i + 1 }}</span>
        <template v-if="meta">
          <img
            v-if="meta.nation && flagUrl(meta.nation.flag)"
            :src="flagUrl(meta.nation.flag)"
            :width="36"
            :height="36"
            alt=""
            class="slot-flag"
          />
          <NationFlag v-else :id="meta.nationId" :size="36" />
          <span class="slot-text">
            <span class="slot-title">{{ meta.managerName }}</span>
            <span class="slot-sub">
              {{ nationLabel(meta) }} · {{ formatDate(meta.date) }}
              <template v-if="meta.modName">· {{ meta.modName }}</template>
            </span>
          </span>
        </template>
        <template v-else>
          <span class="slot-empty-icon"><Plus :size="20" /></span>
          <span class="slot-text">
            <span class="slot-title">{{ t("career.slots.empty") }}</span>
            <span class="slot-sub">
              {{ mode === "new" ? t("career.slots.startHere") : t("career.slots.noSave") }}
            </span>
          </span>
        </template>
      </button>
      <template v-if="mode === 'load'">
        <template v-if="meta">
          <AppButton
            variant="text"
            icon-only
            :disabled="working"
            :aria-label="t('career.slots.export')"
            :title="t('career.slots.export')"
            @click="exportSave(i + 1)"
          >
            <Download :size="18" />
          </AppButton>
          <AppButton
            variant="text"
            icon-only
            :aria-label="t('career.slots.deleteSave')"
            @click="remove(i + 1)"
          >
            <Trash2 :size="18" />
          </AppButton>
        </template>
        <AppButton
          v-else
          variant="text"
          icon-only
          :disabled="working"
          :aria-label="t('career.slots.import')"
          :title="t('career.slots.import')"
          @click="importSave(i + 1)"
        >
          <Upload :size="18" />
        </AppButton>
      </template>
    </div>
  </div>
</template>

<style scoped>
.slot-flag {
  flex-shrink: 0;
  border-radius: 50%;
}

.slots {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.slot {
  display: flex;
  align-items: center;
  gap: var(--sp-2);
  padding: var(--sp-3);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  background: var(--surface);
}

.slot--empty {
  border-style: dashed;
  background: transparent;
}

.slot-main {
  flex: 1;
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  min-width: 0;
  border: none;
  background: none;
  color: inherit;
  text-align: start;
  padding: 0;
}

.slot-num {
  width: 20px;
  font-size: var(--fs-sm);
  font-weight: 700;
  color: var(--text-muted);
}

.slot-empty-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--accent-subtle);
  color: var(--accent);
}

.slot-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.slot-title {
  font-weight: 700;
}

.slot-sub {
  font-size: var(--fs-sm);
  color: var(--text-muted);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
