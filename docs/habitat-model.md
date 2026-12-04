# KITA 3.0 habitat planner v1.0.0

Prototype; not an expert-validated ecological model. Uses habitat-actions v1.0, existing garden-model, plant database and recommendation-model. Browser API `window.KITAHabitatPlanner.assess(input,deps)` and `plan(input,deps)`. No new user interface or storage at this stage.

## Inputs

- names: inventory of plants (names or scientific names); inventoryComplete must be explicitly true to treat missing documented flowering coverage as a gap. Even then this is only an evidence gap, not confirmed biological absence.
- resources: map of indicator IDs to present/absent/unknown. User self-report, not measured occupancy. Unknown is never counted as a gap. H01, N03, W03 are assessable but not directly credited by current action mappings.
- budgetEur: confirmed nonnegative number, precision 0.01 EUR.
- areaM2: confirmed total intervention area, including existing zones affected by maintenance, precision 0.0001 m². This is not just new planting area.
- zones: up to 100 disjoint user-confirmed zones with unique id, kind new/existing, areaM2, nonOverlappingConfirmed=true, optional protected=true, and site {light, moisture, nutrients}. Actual geometry and overlap are not independently validated.
- candidates: up to 150 user- or expert-supplied action instances: id, actionId, zoneId (null for A10), costEur, areaM2, confirmed=true, eligibilityConfirmed=true, preservesExisting=true, optional conflicts (other candidate ids). For planting: plant (exact species or unambiguous alias), legalConfirmed=true after external checks. For management: confirmedTargets mapping specific applicable indicator IDs to true. A10 requires zero area, no zone. All other actions require positive area in a suitable zone.
- maxActions defaults 8 (0–12); maxNodes defaults 50000 (1–150000). deps optionally supplies exact models, name resolver and legacy invasive/protected lists. Future UI must pass the existing legacy lists and obtain explicit official legal review, not silently set confirmation flags.

## Rules and objective

Reject manual/unknown actions, unconfirmed preconditions, protected or incompatible zones, unknown costs/areas, unknown or mismatched growth conditions, known restricted species, already-present species, and non-native or not independently confirmed native species. Plant flowering credit derives from local bloom months and per-group source evidence, never from generic action target groups or European maximum flowering ranges. A04 requires a structured species-specific butterfly host association in plant data: general host flags alone do not qualify; currently no such structured records. No extra planting credit for a species already in the garden (conservative presence-only model). Management target mappings are narrower than template suggestions and only count user-confirmed targets that are currently reported absent. No automatic claims about occupancy, nectar quantity, species richness or actual benefit. No positive credit for A11/A12, which are manual protection/legal review actions.

One action per zone is deliberately conservative; simultaneous compatible use of a zone is not yet supported. One planting per species; at most one garden-wide A10. Explicit conflict declarations checked in both directions. Sum costs in integer cents and areas in integer 0.0001 m² units. Never exceed total or zone limits; no conversion of unknown values to zero. Existing-area work consumes intervention area. The objective uses unique coverage targets, not a weighted biodiversity score. Lexicographic design priority: maximize distinct resource gaps, then flowering month gaps, then group-month gaps, then minimize cost, area and action count, deterministic ID tie-break. These are provisional design choices requiring expert feedback; not scientific proof of relative ecological importance.

Greedy feasible seed followed by bounded exhaustive subset search. If exhaustive=true the result is best under this objective among supplied eligible candidates and action limit, not globally best garden. If false, best feasible found, not guaranteed optimal. The before/after table uses projected only for selected gap targets. Unknown targets are separately returned, not silently resolved.

## Testing

`node tests/habitat-model.test.cjs` includes 40 regression assertions using current actual plant records; the same test function passed in the tool's JavaScript runtime. Example inputs are synthetic (not actual garden measurements or retail prices). Example: 25 EUR / 5 m², empty confirmed inventory, five candidate actions, four selected for 15 EUR / 5 m², four non-food indicator gaps plus July–October and sixteen group-month evidence combinations. No ecological field validation or browser interaction test. The next step is a user interface for inventory, resource questions, explicit cost and area entry, eligible action generation, review and visual comparison.
