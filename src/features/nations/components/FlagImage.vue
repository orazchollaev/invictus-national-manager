<script setup lang="ts">
/** A round flag by its code. NationFlag is the one to use for a nation in the game. */
import { computed } from "vue"
import { flagUrl } from "@/shared/lib/flags"

const props = withDefaults(defineProps<{ code: string | null | undefined; size?: number }>(), {
  size: 20,
})

const url = computed(() => flagUrl(props.code))
</script>

<template>
  <img
    v-if="url"
    :src="url"
    :width="size"
    :height="size"
    alt=""
    class="flag-image"
    loading="lazy"
  />
</template>

<style scoped>
.flag-image {
  flex-shrink: 0;
  border-radius: 50%;
  vertical-align: middle;
}
</style>
