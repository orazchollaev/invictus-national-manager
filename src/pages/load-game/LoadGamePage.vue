<script setup lang="ts">
import { AppPageShell } from "@/shared/ui"
import { useRouter } from "vue-router"
import { useI18n } from "vue-i18n"
import SlotList from "@/features/saves/components/SlotList.vue"
import { useWorldStore } from "@/data/world/store"

const { t } = useI18n()
const router = useRouter()
const world = useWorldStore()

async function open(n: number) {
  if (await world.load(n)) router.replace("/home")
}
</script>

<template>
  <AppPageShell back :title="t('career.load.title')" :subtitle="t('career.load.subtitle')">
    <SlotList mode="load" @pick="open" />
  </AppPageShell>
</template>
