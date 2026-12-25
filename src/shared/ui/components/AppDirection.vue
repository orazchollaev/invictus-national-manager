<script setup lang="ts">
/**
 * Tells every reka-ui primitive below it which way the current language reads, so
 * sliders, tabs and menus run right to left in Arabic and Persian with the page.
 */
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import { ConfigProvider } from "reka-ui"
import { isRtl } from "@/shared/i18n"

const { locale } = useI18n()
const dir = computed(() => (isRtl(locale.value) ? "rtl" : "ltr"))
</script>

<template>
  <ConfigProvider :dir="dir">
    <slot />
  </ConfigProvider>
</template>
