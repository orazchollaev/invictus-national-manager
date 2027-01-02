<script setup lang="ts">
/** Designs a nation's shirt: a pattern and three colours, on the shirt as they are picked. */
import { computed, ref } from "vue"
import { useI18n } from "vue-i18n"
import { AppButtonGroup, AppColorPicker } from "@/shared/ui"
import KitShirt from "@/features/kits/components/KitShirt.vue"
import { KIT_PATTERNS, type KitPattern, type NationKit } from "@/domain/core/kit"
import type { NationDef } from "@/domain/core/types"
import { designedKit, kitFrom } from "@/features/kits/utils/kits"

const props = defineProps<{ nation: NationDef }>()
const emit = defineEmits<{ change: [color: string, kit: NationKit] }>()

const { t } = useI18n()
const kit = computed(() => kitFrom(props.nation))

type Part = "base" | "trim" | "extra"
const part = ref<Part>("base")
/** Only these patterns are drawn in a colour of their own. */
const OWN_COLOR: KitPattern[] = ["thin", "sides", "hoops", "stripes", "sash", "cross"]
const parts = computed(() => [
  { value: "base", label: t("mods.nation.kitBase") },
  { value: "trim", label: t("mods.nation.kitTrim") },
  ...(OWN_COLOR.includes(kit.value.pat)
    ? [{ value: "extra", label: t("mods.nation.kitPattern") }]
    : []),
])

function change(next: Partial<Record<Part, string> & { pat: KitPattern }>) {
  const k = { ...kit.value, ...next }
  if (!OWN_COLOR.includes(k.pat) && part.value === "extra") part.value = "base"
  emit("change", k.base, { pat: k.pat, trim: k.trim, extra: k.extra })
}
</script>

<template>
  <div class="kit-editor">
    <div class="preview">
      <KitShirt :kit="kit" />
      <KitShirt :kit="kit" :no="10" />
    </div>
    <div class="patterns">
      <button
        v-for="(pat, i) in KIT_PATTERNS"
        :key="pat"
        type="button"
        class="pattern"
        :class="{ 'pattern--on': kit.pat === pat }"
        :aria-pressed="kit.pat === pat"
        :aria-label="`${t('mods.nation.kitPattern')} ${i + 1}`"
        @click="change({ pat })"
      >
        <KitShirt :kit="designedKit(kit.base, { ...kit, pat })" />
      </button>
    </div>
    <AppButtonGroup
      :model-value="part"
      block
      :options="parts"
      @update:model-value="(v) => (part = v as Part)"
    />
    <AppColorPicker
      :model-value="kit[part]"
      @update:model-value="(color) => change({ [part]: color })"
    />
  </div>
</template>

<style scoped>
.kit-editor {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
}

.preview {
  display: grid;
  grid-template-columns: repeat(2, 116px);
  justify-content: center;
  gap: var(--sp-5);
  padding: var(--sp-4) 0;
  border-radius: var(--radius);
  background: var(--wall);
}

.patterns {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(56px, 1fr));
  gap: var(--sp-1);
}

.pattern {
  padding: var(--sp-2);
  border: 2px solid transparent;
  border-radius: var(--radius);
  background: none;
}

.pattern--on {
  border-color: var(--accent);
  background: var(--accent-subtle);
}
</style>
