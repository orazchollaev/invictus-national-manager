<script setup lang="ts">
import StandingsTable from "@/features/competitions/components/StandingsTable.vue"
import { useGroupSnapshot } from "@/pages/home/composables/useGroupSnapshot"

const snapshot = useGroupSnapshot()
</script>

<template>
  <RouterLink v-if="snapshot" :to="`/competitions/${snapshot.id}`" class="snap">
    <StandingsTable
      :rows="snapshot.rows"
      :title="snapshot.title"
      :zones="snapshot.zones"
      :outlook="snapshot.outlook"
    />
  </RouterLink>
</template>

<style scoped>
.snap {
  display: block;
  color: inherit;
  text-decoration: none;
}
</style>
