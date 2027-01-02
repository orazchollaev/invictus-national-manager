<script setup lang="ts">
import { computed, type Component } from "vue"
import { House, Users, Trophy, CalendarDays, Menu } from "@lucide/vue"
import { useI18n } from "vue-i18n"
import { useNavActive } from "@/app/composables/useNavActive"

const { t } = useI18n()
const { isNavActive } = useNavActive()

/** `also`: pages that belong to a tab under another address. */
const items: { to: string; also?: string[]; icon: Component; label: () => string }[] = [
  { to: "/home", icon: House, label: () => t("nav.home") },
  { to: "/squad", also: ["/player", "/u21"], icon: Users, label: () => t("nav.squad") },
  {
    to: "/competitions",
    also: ["/draw", "/youth"],
    icon: Trophy,
    label: () => t("nav.competitions"),
  },
  {
    to: "/fixtures",
    also: ["/match", "/report"],
    icon: CalendarDays,
    label: () => t("nav.fixtures"),
  },
  { to: "/more", icon: Menu, label: () => t("nav.more") },
]

/** Tab whose route is open, or -1 on a page the bar does not list. */
const matchedIndex = computed(() =>
  items.findIndex((i) => [i.to, ...(i.also ?? [])].some(isNavActive))
)
/** Pages the bar does not list are reached through More, so More lights up. */
const activeIndex = computed(() =>
  matchedIndex.value >= 0 ? matchedIndex.value : items.length - 1
)
</script>

<template>
  <nav class="mobile-nav">
    <RouterLink
      v-for="(item, i) in items"
      :key="item.to"
      :to="item.to"
      class="mobile-nav-item"
      :class="{ 'router-link-active': i === activeIndex }"
    >
      <component :is="item.icon" :size="24" class="mobile-nav-icon" />
      <span class="mobile-nav-label">{{ item.label() }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
/* Mobile first: the bottom bar is the navigation on every screen size. */
.mobile-nav {
  display: flex;
  position: fixed;
  inset: auto 0 0;
  z-index: var(--z-mobile-nav);
  justify-content: center;
  height: var(--mobile-nav-offset);
  padding: 0 var(--safe-right) var(--safe-bottom) var(--safe-left);
  border-top: 1px solid var(--border-light);
  background: var(--surface);
}

.mobile-nav-item {
  flex: 1;
  min-width: 0;
  max-width: 152px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 0 2px;
  color: var(--text-muted);
  text-decoration: none;
}

.mobile-nav-item:hover {
  text-decoration: none;
}

.mobile-nav-item.router-link-active {
  color: var(--accent);
}

.mobile-nav-icon {
  flex-shrink: 0;
  stroke-width: 1.9;
}

.router-link-active .mobile-nav-icon {
  fill: currentColor;
  fill-opacity: 0.18;
}

.mobile-nav-label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--fs-xs);
  font-weight: 600;
  line-height: 1.2;
}
</style>
