<script setup lang="ts">
import { useI18n } from "vue-i18n"
import { AppButton, AppModal } from "@/shared/ui"
import { openOtherApp } from "@/features/support/composables/useOtherApp"
import { privacyOptionsRequired, showPrivacyOptions } from "@/shared/lib/admobProvider"
import { OTHER_APP } from "@/shared/lib/otherApp"

defineEmits<{ close: [] }>()

const { t } = useI18n()
const version = __APP_VERSION__

/** Third-party work the app ships, with the credit its licence asks for. */
const CREDITS = [
  {
    name: "facesjs",
    author: "Jeremy Scheff",
    license: "Apache-2.0",
    use: "creditFaces",
    url: "https://github.com/zengm-games/facesjs",
  },
] as const
</script>

<template>
  <AppModal :title="t('settings.about')" width="425px" @close="$emit('close')">
    <div class="about">
      <div class="about-logos">
        <img src="/logo.webp" alt="invictus dev" class="about-logo" />
        <img src="/logo/oraz-chollaev-logo.webp" alt="Oraz Chollaev" class="about-logo" />
      </div>

      <h3 class="about-title">
        {{ t("app.name") }} {{ t("app.subtitle") }} {{ t("settings.aboutBy") }} Oraz Chollaev
      </h3>
      <span class="about-version">v{{ version }}</span>

      <div class="about-section">
        <span class="about-section-title">{{ t("settings.otherApp.title") }}</span>
        <div class="other-app">
          <img :src="OTHER_APP.icon" alt="" class="other-app-icon" />
          <div class="other-app-text">
            <strong>{{ OTHER_APP.name }}</strong>
            <span>{{ t("settings.otherApp.pitch") }}</span>
          </div>
          <AppButton variant="filled" size="sm" @click="openOtherApp('about')">
            {{ t("settings.otherApp.get") }}
          </AppButton>
        </div>
      </div>

      <div class="about-section">
        <span class="about-section-title">{{ t("settings.openSource") }}</span>
        <ul class="about-credits">
          <li v-for="c in CREDITS" :key="c.name">
            <a :href="c.url" target="_blank" rel="noopener" class="about-credit-name">
              {{ c.name }}
            </a>
            <span class="about-credit-meta">
              {{ t(`settings.${c.use}`) }} · {{ c.author }} · {{ c.license }}
            </span>
          </li>
        </ul>
      </div>

      <AppButton
        v-if="privacyOptionsRequired"
        variant="text"
        size="sm"
        @click="showPrivacyOptions().catch(() => {})"
      >
        {{ t("settings.privacyOptions") }}
      </AppButton>

      <p class="about-disclaimer">{{ t("settings.disclaimer") }}</p>
    </div>
  </AppModal>
</template>

<style scoped>
.about {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--sp-2);
  padding: var(--sp-5) var(--sp-3) var(--sp-3);
  text-align: center;
}

.about-logos {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--sp-4);
  margin-bottom: var(--sp-2);
}
.about-logo {
  width: 64px;
  height: 64px;
  border-radius: 12px;
}

.about-title {
  margin: 0;
  font-size: var(--fs-xl);
  font-weight: 700;
}
.about-version {
  font-size: var(--fs-base);
  color: var(--text-muted);
}

.about-section {
  width: 100%;
  margin-top: var(--sp-4);
  padding-top: var(--sp-4);
  border-top: 1px solid var(--border-light);
}
.about-section-title {
  display: block;
  font-size: var(--fs-base);
  font-weight: 600;
  margin-bottom: var(--sp-2);
}
.about-section-title::after {
  content: ":";
}

.other-app {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  text-align: start;
}
.other-app-icon {
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 12px;
}
.other-app-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.other-app-text strong {
  font-size: var(--fs-sm);
}
.other-app-text span {
  font-size: var(--fs-xs);
  line-height: 1.35;
  color: var(--text-muted);
}
.other-app :deep(.btn) {
  flex: none;
}

.about-credits {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}
.about-credit-name {
  font-size: var(--fs-base);
  font-weight: 600;
  color: var(--accent);
  text-decoration: none;
}
.about-credit-meta {
  display: block;
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.about-disclaimer {
  margin: var(--sp-4) 0 0;
  font-size: var(--fs-xs);
  line-height: 1.4;
  color: var(--text-muted);
  opacity: 0.7;
}
</style>
