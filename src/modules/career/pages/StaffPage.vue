<script setup lang="ts">
/**
 * The backroom staff: the budget the federation allows, and for each post the
 * member in it (if any), what he does, and this year's three candidates.
 */
import { computed } from "vue"
import { useI18n } from "vue-i18n"
import { AppButton, AppCard, AppSectionHeader, AppStarRating } from "@/components/ui"
import { PageShell } from "@/modules/core/components"
import { PersonFace } from "@/modules/core/components/face"
import { showConfirm } from "@/composables/useDialog"
import {
  hireBlock,
  STAFF_ROLES,
  staffBudget,
  staffCandidates,
  staffIn,
  staffSpent,
  type StaffMember,
  type StaffRole,
} from "@/engine/career/staff"
import { useWorldStore } from "@/modules/world/store"

const { t } = useI18n()
const world = useWorldStore()

const budget = world.derive((w) => ({ total: staffBudget(w), spent: staffSpent(w) }), {
  total: 0,
  spent: 0,
})

const posts = world.derive(
  (w) =>
    STAFF_ROLES.map((role) => ({
      role,
      member: staffIn(w, role),
      candidates: staffCandidates(w, role).map((c) => ({ member: c, block: hireBlock(w, c) })),
    })),
  [] as {
    role: StaffRole
    member?: StaffMember
    candidates: { member: StaffMember; block: ReturnType<typeof hireBlock> }[]
  }[]
)

const left = computed(() => Math.max(0, budget.value.total - budget.value.spent))

async function hire(member: StaffMember) {
  const current = staffIn(world.world!, member.role)
  if (current) {
    const ok = await showConfirm(
      t("staff.replaceConfirm", { old: `${current.first} ${current.last}`, name: member.last })
    )
    if (!ok) return
  }
  world.hire(member)
}

async function release(role: StaffRole) {
  const ok = await showConfirm(t("staff.releaseConfirm"), { dangerous: true })
  if (ok) world.release(role)
}
</script>

<template>
  <PageShell :title="t('staff.title')" :subtitle="t('staff.subtitle')" back>
    <AppCard padding="md" class="budget">
      <div class="budget-row">
        <span class="budget-label">{{ t("staff.budget") }}</span>
        <strong>{{ t("staff.stars", { used: budget.spent, total: budget.total }) }}</strong>
      </div>
      <div class="meter" aria-hidden="true">
        <span
          class="meter-fill"
          :style="{ width: `${budget.total ? (budget.spent / budget.total) * 100 : 0}%` }"
        />
      </div>
      <p class="hint">{{ t("staff.budgetHint", { n: left }) }}</p>
    </AppCard>

    <section v-for="post in posts" :key="post.role" class="post">
      <AppSectionHeader :title="t(`staff.role.${post.role}.name`)">
        <template v-if="!post.member" #actions>
          <span class="vacant">{{ t("staff.vacant") }}</span>
        </template>
      </AppSectionHeader>
      <AppCard padding="md" class="post-card">
        <p class="effect">{{ t(`staff.role.${post.role}.effect`) }}</p>

        <div v-if="post.member" class="member member--current">
          <PersonFace :reporter="post.member" head :size="44" />
          <span class="member-text">
            <span class="member-name">{{ post.member.first }} {{ post.member.last }}</span>
            <AppStarRating :value="post.member.quality" :size="12" />
          </span>
          <AppButton variant="text" size="sm" @click="release(post.role)">
            {{ t("staff.release") }}
          </AppButton>
        </div>

        <span class="candidates-title">{{ t("staff.candidates") }}</span>
        <div
          v-for="c in post.candidates"
          :key="c.member.id"
          class="member"
          :class="{ 'member--off': c.block === 'budget' }"
        >
          <PersonFace :reporter="c.member" head :size="36" />
          <span class="member-text">
            <span class="member-name">{{ c.member.first }} {{ c.member.last }}</span>
            <AppStarRating :value="c.member.quality" :size="12" />
          </span>
          <span v-if="c.block === 'same'" class="tag">{{ t("staff.inPost") }}</span>
          <AppButton
            v-else
            variant="tonal"
            size="sm"
            :disabled="c.block === 'budget'"
            :title="c.block === 'budget' ? t('staff.overBudget') : undefined"
            @click="hire(c.member)"
          >
            {{ t("staff.hire") }}
          </AppButton>
        </div>
      </AppCard>
    </section>
  </PageShell>
</template>

<style scoped>
.budget :deep(.card-body) {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.budget-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.budget-label {
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.meter {
  height: 8px;
  border-radius: var(--radius-pill);
  background: var(--fill-1);
  overflow: hidden;
}

.meter-fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--accent);
  transition: width var(--dur) var(--ease);
}

.hint,
.effect,
.vacant {
  margin: 0;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.post-card :deep(.card-body) {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
}

.member {
  display: flex;
  align-items: center;
  gap: var(--sp-3);
  padding: var(--sp-2) 0;
  border-top: 1px solid var(--border-light);
}

.member--current {
  border-top: none;
  padding: var(--sp-2) var(--sp-3);
  border-radius: var(--radius);
  background: var(--accent-subtle);
}

.member--off {
  opacity: 0.55;
}

.member-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.member-name {
  font-weight: 600;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.candidates-title {
  margin-top: var(--sp-2);
  font-size: var(--fs-xs);
  font-weight: 700;
  color: var(--text-muted);
}

.tag {
  font-size: var(--fs-xs);
  color: var(--accent);
  font-weight: 600;
}

@media (prefers-reduced-motion: reduce) {
  .meter-fill {
    transition: none;
  }
}
</style>
