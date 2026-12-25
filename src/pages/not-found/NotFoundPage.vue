<script setup lang="ts">
import { useI18n } from "vue-i18n"
import { AppButton, AppEmptyState, AppPageShell } from "@/shared/ui"

const { t } = useI18n()
</script>

<template>
  <AppPageShell>
    <AppEmptyState :title="t('core.notFound')">
      <template #action>
        <AppButton variant="filled" @click="$router.replace('/home')">
          {{ t("nav.home") }}
        </AppButton>
      </template>
    </AppEmptyState>
  </AppPageShell>
</template>
