import { createRouter, createWebHashHistory } from "vue-router"
import { useWorldStore } from "@/data/world/store"

const RELOAD_FLAG = "ntm:chunk-reload"

function isMissingChunk(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error)
  return /dynamically imported module|Importing a module script failed|ChunkLoadError|Failed to fetch/i.test(
    message
  )
}

/** Routes that work without a game loaded. */
const OPEN = new Set(["/menu", "/load", "/new", "/settings", "/legacy"])

const router = createRouter({
  history: createWebHashHistory(),
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0, left: 0 }
  },
  routes: [
    {
      path: "/",
      redirect: () => (useWorldStore().world ? "/home" : "/menu"),
    },
    { path: "/menu", component: () => import("@/pages/main-menu/MainMenuPage.vue") },
    { path: "/load", component: () => import("@/pages/load-game/LoadGamePage.vue") },
    { path: "/saves", redirect: "/load" },
    { path: "/new", component: () => import("@/pages/new-game/NewGamePage.vue") },
    { path: "/mods", component: () => import("@/pages/mods/ModsPage.vue") },
    { path: "/editor", component: () => import("@/pages/save-editor/SaveEditorPage.vue") },
    { path: "/mods/market", component: () => import("@/pages/mod-market/ModMarketPage.vue") },
    { path: "/mods/:id", component: () => import("@/pages/mod-editor/ModEditorPage.vue") },
    { path: "/home", component: () => import("@/pages/home/HomePage.vue") },
    { path: "/career", component: () => import("@/pages/career/CareerPage.vue") },
    {
      path: "/career/offers",
      component: () => import("@/pages/job-offers/JobOffersPage.vue"),
    },
    {
      path: "/career/achievements",
      component: () => import("@/pages/achievements/AchievementsPage.vue"),
    },
    { path: "/legacy", component: () => import("@/pages/legacy/LegacyPage.vue") },
    { path: "/staff", component: () => import("@/pages/staff/StaffPage.vue") },
    {
      path: "/squad/eligible",
      component: () => import("@/pages/eligible/EligiblePage.vue"),
    },
    {
      path: "/career/federation",
      component: () => import("@/pages/federation/FederationPage.vue"),
    },
    {
      path: "/career/review/:id",
      component: () => import("@/pages/review/ReviewPage.vue"),
    },
    {
      path: "/career/farewell",
      component: () => import("@/pages/farewell/FarewellPage.vue"),
    },

    { path: "/squad", component: () => import("@/pages/squad/SquadPage.vue") },
    { path: "/squad/callup", component: () => import("@/pages/call-up/CallUpPage.vue") },
    { path: "/squad/tactics", component: () => import("@/pages/tactics/TacticsPage.vue") },
    {
      path: "/squad/prospects",
      component: () => import("@/pages/prospects/ProspectsPage.vue"),
    },
    { path: "/u21", component: () => import("@/pages/u21/U21Page.vue") },
    { path: "/clubs", component: () => import("@/pages/clubs/ClubsPage.vue") },
    { path: "/club/:id", component: () => import("@/pages/club/ClubPage.vue") },
    { path: "/player/:id", component: () => import("@/pages/player/PlayerPage.vue") },

    { path: "/match/:id", component: () => import("@/pages/match/MatchPage.vue") },
    { path: "/report/:id", component: () => import("@/pages/report/ReportPage.vue") },

    {
      path: "/competitions",
      component: () => import("@/pages/competitions/CompetitionsPage.vue"),
    },
    {
      path: "/competitions/:id",
      component: () => import("@/pages/competition/CompetitionPage.vue"),
    },
    {
      path: "/youth/:id",
      component: () => import("@/pages/youth/YouthPage.vue"),
    },
    {
      path: "/draw/:comp/:stage",
      component: () => import("@/pages/draw/DrawPage.vue"),
    },
    { path: "/rankings", component: () => import("@/pages/ranking/RankingPage.vue") },
    { path: "/honours", component: () => import("@/pages/honours/HonoursPage.vue") },
    {
      path: "/invitational",
      component: () => import("@/pages/invitational/InvitationalPage.vue"),
    },
    {
      path: "/fixtures",
      component: () => import("@/pages/fixtures/FixturesPage.vue"),
    },

    { path: "/coaches", component: () => import("@/pages/coaches/CoachesPage.vue") },
    { path: "/coach/:id", component: () => import("@/pages/coach/CoachPage.vue") },
    { path: "/nation/:id", component: () => import("@/pages/nation/NationPage.vue") },
    { path: "/stadiums", component: () => import("@/pages/stadiums/StadiumsPage.vue") },
    {
      path: "/stadiums/:id",
      component: () => import("@/pages/stadiums/StadiumsPage.vue"),
    },

    { path: "/calendar", redirect: "/fixtures" },
    { path: "/inbox", component: () => import("@/pages/inbox/InboxPage.vue") },
    { path: "/more", component: () => import("@/pages/more/MorePage.vue") },
    { path: "/settings", component: () => import("@/pages/settings/SettingsPage.vue") },

    { path: "/:pathMatch(.*)*", component: () => import("@/pages/not-found/NotFoundPage.vue") },
  ],
})

// Every game screen needs a loaded world: resume the last save, or pick one.
router.beforeEach(async (to) => {
  if (OPEN.has(to.path) || to.path.startsWith("/mods")) return true
  const world = useWorldStore()
  if (world.world) return true
  const ok = await world.resume()
  return ok ? true : "/menu"
})

router.onError((error, to) => {
  if (!isMissingChunk(error)) return
  try {
    if (sessionStorage.getItem(RELOAD_FLAG)) return
    sessionStorage.setItem(RELOAD_FLAG, "1")
  } catch {
    return
  }
  window.location.hash = to.fullPath
  window.location.reload()
})

router.afterEach(() => {
  try {
    sessionStorage.removeItem(RELOAD_FLAG)
  } catch {}
})

export default router
