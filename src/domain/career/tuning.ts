/** Every number that decides how hard the job is, in one place. */
export const CAREER_TUNING = {
  /** Confidence for an objective met / missed, critical or not. */
  metCritical: 20,
  met: 12,
  failedCritical: -30,
  failed: -15,
  /** A missed critical objective costs the job below this confidence. */
  sackAfterCriticalBelow: 25,
  /** A final warning below this; lifted again at or above `ultimatumLifted`. */
  ultimatumBelow: 30,
  ultimatumLifted: 40,
  /** Competitive matches a final warning gives to turn things round. */
  ultimatumMatches: 3,
  /** Sacked on the spot below this while on a final warning. */
  ultimatumSackBelow: 15,
  /** Ambition: reward and penalty multipliers, and the price of lowering. */
  raisedReward: 1.6,
  /** Confidence lost when a raised promise breaks; the original target then stands. */
  brokenPromise: 15,
  loweredReward: 0.5,
  lowerNeeds: 50,
  lowerCost: 6,
  /** A contract runs at least this long: through the finals after next if need be. */
  minContractDays: 540,
  /** Contract decision at the end of the finals it runs to. */
  renewAt: 55,
  extendAt: 35,
  /** Each month the board's memory fades: confidence moves this far towards `settle`. */
  driftPerMonth: 1,
  settle: 50,
  /**
   * Reputation follows the work: each month in a job it moves with the board's
   * confidence — up to `reputationMonthly` when it is `reputationSpread` above
   * `reputationPivot`, as much down when it is that far below, nothing at the pivot.
   * Results and trophies add their own. Gains shrink near the top (full up to
   * 100 minus `reputationHeadroom`, a tenth at least), and every loss counts at
   * `reputationLossScale` of its size — except losing the job, which counts in full.
   */
  reputationMonthly: 0.3,
  reputationPivot: 50,
  reputationSpread: 25,
  reputationHeadroom: 50,
  reputationLossScale: 0.5,
  /** Offers a manager out of work can have on the table before new vacancies stop calling. */
  maxOffers: 3,
  /**
   * A manager in work is approached rarely: not in his first months, never while
   * an offer is on the table, at most once per `offerGapDays`, and only by a
   * nation at least `offerStepUp` places above his own.
   */
  offerSettleDays: 240,
  offerGapDays: 300,
  offerStepUp: 10,
  offerChance: 0.25,
} as const
