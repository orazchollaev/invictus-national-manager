<script setup lang="ts">
/** A nation as the mod has it: its own flag and name, in the language played while unchanged. */
import type { NationDef } from "@/domain/core/types"
import FlagImage from "@/features/nations/components/FlagImage.vue"
import { flagUrl } from "@/shared/lib/flags"
import { nationNameOf } from "@/shared/i18n/text"

withDefaults(defineProps<{ nation: NationDef | undefined; size?: number }>(), { size: 22 })
</script>

<template>
  <span class="mod-nation">
    <FlagImage v-if="nation && flagUrl(nation.flag)" :code="nation.flag" :size="size" />
    <span
      v-else
      class="mod-nation-flag mod-nation-flag--empty"
      :style="{ width: `${size}px`, height: `${size}px` }"
    />
    <span class="mod-nation-name">{{ nation ? nationNameOf(nation) : "" }}</span>
  </span>
</template>

<style scoped>
.mod-nation {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-1-5);
  min-width: 0;
}

.mod-nation-flag {
  flex-shrink: 0;
  border-radius: 50%;
}

.mod-nation-flag--empty {
  background: var(--border-light);
}

.mod-nation-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
