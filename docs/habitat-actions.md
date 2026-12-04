# KITA 3.0 habitat actions v1.0.0

Source-linked draft, not an expert-validated model. The database is in `habitat-actions.js`; browser API `window.KITAHabitatActions`, CommonJS export for tests. The data are JSON-compatible and immutable. No user data, no backend changes. ET labels and EN titles are provided; detailed conditions currently ET only.

## Interpretation

Each A01–A12 record references the indicator vocabulary and evidence catalogue. `indicatorIds` and `targetGroups` are possible targets, NOT proof of a positive effect. `targetMonths` are planning windows, NOT flowering records or installation dates. The sources establish ecological mechanisms or general advice, not KITA's numerical coefficients. North American guidance and Estonian agricultural research require local garden-specific expert review. All resource estimates and effect sizes remain null; unknown cannot be treated as zero. Each planting needs species-level locally relevant evidence and legal/growth-site review. Butterfly larval resource credit requires an identified host–butterfly relationship. No automatic indicator credit. Existing-zone actions need user-confirmed availability and cost, plus overlap checks; existing area is not automatically free. A11 and A12 are manual review actions, not automatic gap-filling choices. Invasive plant management must follow species-specific official guidance, including disposal and safety.

## Integration contract

`find(id)`, `forIndicator(id)`, `forGroup(id)` return templates only. A future planner must instantiate actions with user-confirmed cost, area, zone, eligibility, and site-specific evidence; avoid double counting, conflicting management and removal of existing habitat. The application cannot infer abundance, species richness, nesting success or pollination gain from these templates. Do not rank unknown estimates as free actions. No optimizer or user interface is included in this stage.

## Checks

Run `node tests/habitat-actions.test.cjs`. Tests validate schema, references, ranges, immutability and safeguards, not ecological effectiveness.

## Sources

- EEA: [Protecting and restoring Europe’s wild pollinators and their habitats](https://www.eea.europa.eu/en/analysis/publications/protecting-and-restoring-europes-wild-pollinators-and-their-habitats/) — evidence_synthesis; Europe; checked 2026-12-04.
- XER: [Pollinator Conservation in Yards and Gardens](https://xerces.org/pollinator-conservation/yards-and-gardens) — expert_guidance; North America; checked 2026-12-04.
- NEST: [Nesting Resources](https://xerces.org/pollinator-conservation/nesting-resources) — expert_guidance; North America; checked 2026-12-04.
- CHECK: [Habitat Assessment Guide for Pollinators in Yards, Gardens, and Parks](https://xerces.org/publications/habitat-assessment-guides/habitat-assessment-guide-for-pollinators-in-yards-gardens) — expert_guidance; North America; checked 2026-12-04.
- MARJA: [Marja et al. (2018), Crop rotation and agri-environment schemes determine bumblebee communities via flower resources](https://doi.org/10.1111/1365-2664.13119) — field_study; Estonian farmland; checked 2026-12-04.
- LERMAN: [Lerman et al. (2018), To mow or to mow less](https://doi.org/10.1016/j.biocon.2018.01.025) — field_experiment; Massachusetts, USA; checked 2026-12-04.
- TALLINN: [Tallinna elurikka haljastuse kataloog](https://haljastus.tallinn.ee/elurikka-haljastuse-kataloogist/) — horticultural_reference; Tallinn; checked 2026-12-04.
- KEA: [Keskkonnaamet – Võõrliigid](https://www.keskkonnaamet.ee/voorliigid) — authority_guidance; Estonia; checked 2026-12-04.
- CONTROL: [Loodusrikas Eesti – Võõrliikide tõrjekatsed](https://www.loodusrikaseesti.ee/et/voorliikide-torjekatsed) — authority_project; Estonia; checked 2026-12-04.
