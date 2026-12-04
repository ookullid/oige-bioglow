/* KITA 3.0 habitat actions: evidence-linked draft, not a validated ecological model. */
(function(root){'use strict';
const data = {
  "version": "1.0.0",
  "updated": "2026-12-04",
  "region": "EE",
  "status": "draft_not_validated",
  "indicatorIds": [
    "F01",
    "F02",
    "F03",
    "F04",
    "F05",
    "N01",
    "N02",
    "N03",
    "W01",
    "W02",
    "W03",
    "L01",
    "L02",
    "H01",
    "H02",
    "H03"
  ],
  "groups": [
    "bumblebee",
    "solitary_bee",
    "butterfly",
    "hoverfly"
  ],
  "sources": {
    "EEA": {
      "title": "Protecting and restoring Europe’s wild pollinators and their habitats",
      "url": "https://www.eea.europa.eu/en/analysis/publications/protecting-and-restoring-europes-wild-pollinators-and-their-habitats/",
      "type": "evidence_synthesis",
      "region": "Europe",
      "accessed": "2026-12-04"
    },
    "XER": {
      "title": "Pollinator Conservation in Yards and Gardens",
      "url": "https://xerces.org/pollinator-conservation/yards-and-gardens",
      "type": "expert_guidance",
      "region": "North America",
      "accessed": "2026-12-04"
    },
    "NEST": {
      "title": "Nesting Resources",
      "url": "https://xerces.org/pollinator-conservation/nesting-resources",
      "type": "expert_guidance",
      "region": "North America",
      "accessed": "2026-12-04"
    },
    "CHECK": {
      "title": "Habitat Assessment Guide for Pollinators in Yards, Gardens, and Parks",
      "url": "https://xerces.org/publications/habitat-assessment-guides/habitat-assessment-guide-for-pollinators-in-yards-gardens",
      "type": "expert_guidance",
      "region": "North America",
      "accessed": "2026-12-04"
    },
    "MARJA": {
      "title": "Marja et al. (2018), Crop rotation and agri-environment schemes determine bumblebee communities via flower resources",
      "url": "https://doi.org/10.1111/1365-2664.13119",
      "type": "field_study",
      "region": "Estonian farmland",
      "accessed": "2026-12-04"
    },
    "LERMAN": {
      "title": "Lerman et al. (2018), To mow or to mow less",
      "url": "https://doi.org/10.1016/j.biocon.2018.01.025",
      "type": "field_experiment",
      "region": "Massachusetts, USA",
      "accessed": "2026-12-04"
    },
    "TALLINN": {
      "title": "Tallinna elurikka haljastuse kataloog",
      "url": "https://haljastus.tallinn.ee/elurikka-haljastuse-kataloogist/",
      "type": "horticultural_reference",
      "region": "Tallinn",
      "accessed": "2026-12-04"
    },
    "KEA": {
      "title": "Keskkonnaamet – Võõrliigid",
      "url": "https://www.keskkonnaamet.ee/voorliigid",
      "type": "authority_guidance",
      "region": "Estonia",
      "accessed": "2026-12-04"
    },
    "CONTROL": {
      "title": "Loodusrikas Eesti – Võõrliikide tõrjekatsed",
      "url": "https://www.loodusrikaseesti.ee/et/voorliikide-torjekatsed",
      "type": "authority_project",
      "region": "Estonia",
      "accessed": "2026-12-04"
    }
  },
  "rules": {
    "unknownIsNotZero": true,
    "sourceSupportsDirectionNotMagnitude": true,
    "plantCreditRequiresExactLocalSpeciesEvidence": true,
    "hostCreditRequiresSpeciesSpecificEvidence": true,
    "zoneOverlapRequiresExplicitReview": true,
    "existingAreaNotAutomaticallyFree": true,
    "legalReviewBeforePlanting": true,
    "noAutomaticEcologicalScore": true,
    "noAutomaticSelectionOfManualActions": true,
    "requireExplicitCostAndAreaBeforeOptimization": true
  },
  "actions": [
    {
      "id": "A01",
      "nameEt": "Varakevadiste õistaimede lisamine",
      "nameEn": "Add early-season flowering plants",
      "category": "planting",
      "indicatorIds": [
        "F01",
        "F02",
        "F03",
        "F05"
      ],
      "targetGroups": [
        "bumblebee",
        "solitary_bee",
        "butterfly",
        "hoverfly"
      ],
      "targetMonths": [
        3,
        4,
        5
      ],
      "sourceIds": [
        "EEA",
        "MARJA",
        "TALLINN"
      ],
      "rationaleEt": "Õite kättesaadavus varakevadel.",
      "conditionsEt": "Vali liigid, mille kohalik õitsemisaeg ja õiekülastajate seosed on allikaga kinnitatud.",
      "eligibility": "plant_records",
      "areaMode": "new_area",
      "costMode": "plant_quote",
      "costEur": null,
      "areaM2": null,
      "effectSize": null,
      "automaticCredit": false,
      "reviewStatus": "source_supported_concept_local_expert_review_pending",
      "requiresUserConfirmation": true,
      "requiresZoneId": true,
      "requiresPlantEvidence": true,
      "manualOnly": false
    },
    {
      "id": "A02",
      "nameEt": "Suvel õitsevate taimede lisamine",
      "nameEn": "Add summer flowering plants",
      "category": "planting",
      "indicatorIds": [
        "F01",
        "F02",
        "F03",
        "F05"
      ],
      "targetGroups": [
        "bumblebee",
        "solitary_bee",
        "butterfly",
        "hoverfly"
      ],
      "targetMonths": [
        6,
        7,
        8
      ],
      "sourceIds": [
        "EEA",
        "MARJA",
        "TALLINN"
      ],
      "rationaleEt": "Õieressursside täiendamine suvel.",
      "conditionsEt": "Kontrolli kasvutingimusi ja tegelikku puuduva kuu seost.",
      "eligibility": "plant_records",
      "areaMode": "new_area",
      "costMode": "plant_quote",
      "costEur": null,
      "areaM2": null,
      "effectSize": null,
      "automaticCredit": false,
      "reviewStatus": "source_supported_concept_local_expert_review_pending",
      "requiresUserConfirmation": true,
      "requiresZoneId": true,
      "requiresPlantEvidence": true,
      "manualOnly": false
    },
    {
      "id": "A03",
      "nameEt": "Hilja õitsevate taimede lisamine",
      "nameEn": "Add late-season flowering plants",
      "category": "planting",
      "indicatorIds": [
        "F01",
        "F02",
        "F03",
        "F05"
      ],
      "targetGroups": [
        "bumblebee",
        "solitary_bee",
        "butterfly",
        "hoverfly"
      ],
      "targetMonths": [
        9,
        10
      ],
      "sourceIds": [
        "EEA",
        "TALLINN"
      ],
      "rationaleEt": "Hooaja lõpu õieressursside täiendamine.",
      "conditionsEt": "Kohalik õitsemisandmestik ei tõenda aktiivseid külastusi igal kuul.",
      "eligibility": "plant_records",
      "areaMode": "new_area",
      "costMode": "plant_quote",
      "costEur": null,
      "areaM2": null,
      "effectSize": null,
      "automaticCredit": false,
      "reviewStatus": "source_supported_concept_local_expert_review_pending",
      "requiresUserConfirmation": true,
      "requiresZoneId": true,
      "requiresPlantEvidence": true,
      "manualOnly": false
    },
    {
      "id": "A04",
      "nameEt": "Röövikute toidutaimede kasvatamine",
      "nameEn": "Grow larval host plants",
      "category": "planting",
      "indicatorIds": [
        "L01"
      ],
      "targetGroups": [
        "butterfly"
      ],
      "targetMonths": [],
      "sourceIds": [
        "EEA",
        "XER",
        "TALLINN"
      ],
      "rationaleEt": "Röövikute toiduressursside lisamine.",
      "conditionsEt": "Vajalik dokumenteeritud toidutaime ja liblikaliigi seos; üldine õiekülastus ei piisa.",
      "eligibility": "host_records",
      "areaMode": "new_area",
      "costMode": "plant_quote",
      "costEur": null,
      "areaM2": null,
      "effectSize": null,
      "automaticCredit": false,
      "reviewStatus": "source_supported_concept_local_expert_review_pending",
      "requiresUserConfirmation": true,
      "requiresZoneId": true,
      "requiresPlantEvidence": true,
      "manualOnly": false
    },
    {
      "id": "A05",
      "nameEt": "Niitmissageduse vähendamine",
      "nameEn": "Reduce mowing frequency",
      "category": "management",
      "indicatorIds": [
        "H01",
        "H02",
        "N03"
      ],
      "targetGroups": [
        "bumblebee",
        "solitary_bee",
        "butterfly",
        "hoverfly"
      ],
      "targetMonths": [],
      "sourceIds": [
        "EEA",
        "LERMAN",
        "CHECK"
      ],
      "rationaleEt": "Õitseva rohttaimestiku ja varjepaikade säilitamine.",
      "conditionsEt": "Vali sobiv olemasolev ala, säilita ligipääs ja kontrolli võõrliike. Ühtset optimaalset niitmissagedust ei eeldata.",
      "eligibility": "existing_grass",
      "areaMode": "existing_zone",
      "costMode": "user_estimate",
      "costEur": null,
      "areaM2": null,
      "effectSize": null,
      "automaticCredit": false,
      "reviewStatus": "source_supported_concept_local_expert_review_pending",
      "requiresUserConfirmation": true,
      "requiresZoneId": true,
      "requiresPlantEvidence": false,
      "manualOnly": false
    },
    {
      "id": "A06",
      "nameEt": "Sobiva avatud pinnase säilitamine",
      "nameEn": "Retain suitable bare ground",
      "category": "nesting",
      "indicatorIds": [
        "N01",
        "W03"
      ],
      "targetGroups": [
        "solitary_bee"
      ],
      "targetMonths": [],
      "sourceIds": [
        "EEA",
        "NEST"
      ],
      "rationaleEt": "Võimalik pesitsussubstraat maapinnas pesitsevatele liikidele.",
      "conditionsEt": "Säilita sobiv kuivemapoolne häirimata pinnas; ära kaeva olemasolevaid pesi ega tekita erosiooni.",
      "eligibility": "suitable_soil",
      "areaMode": "existing_zone",
      "costMode": "user_estimate",
      "costEur": null,
      "areaM2": null,
      "effectSize": null,
      "automaticCredit": false,
      "reviewStatus": "source_supported_concept_local_expert_review_pending",
      "requiresUserConfirmation": true,
      "requiresZoneId": true,
      "requiresPlantEvidence": false,
      "manualOnly": false
    },
    {
      "id": "A07",
      "nameEt": "Kuivanud taimevarte säilitamine",
      "nameEn": "Retain suitable standing stems",
      "category": "nesting",
      "indicatorIds": [
        "N02",
        "W02"
      ],
      "targetGroups": [
        "solitary_bee",
        "butterfly"
      ],
      "targetMonths": [],
      "sourceIds": [
        "XER",
        "NEST",
        "CHECK"
      ],
      "rationaleEt": "Sobivate vartega seotud pesitsus- ja talvitumisressursid.",
      "conditionsEt": "Säilita sobivad varred, väldi hõivatud pesade lõikamist. Eesti hooajaline hooldus vajab kohalikku kontrolli.",
      "eligibility": "suitable_stems",
      "areaMode": "existing_zone",
      "costMode": "user_estimate",
      "costEur": null,
      "areaM2": null,
      "effectSize": null,
      "automaticCredit": false,
      "reviewStatus": "source_supported_concept_local_expert_review_pending",
      "requiresUserConfirmation": true,
      "requiresZoneId": true,
      "requiresPlantEvidence": false,
      "manualOnly": false
    },
    {
      "id": "A08",
      "nameEt": "Lehevarise säilitamine",
      "nameEn": "Retain leaf litter",
      "category": "overwintering",
      "indicatorIds": [
        "W01"
      ],
      "targetGroups": [
        "bumblebee",
        "butterfly"
      ],
      "targetMonths": [],
      "sourceIds": [
        "NEST",
        "CHECK",
        "EEA"
      ],
      "rationaleEt": "Võimalikud varjatud talvitumispaigad.",
      "conditionsEt": "Säilita sobivates kohtades, mitte tundlikel õierikastel aladel; arvestada haiguste ja võõrnälkjatega.",
      "eligibility": "suitable_litter",
      "areaMode": "existing_zone",
      "costMode": "user_estimate",
      "costEur": null,
      "areaM2": null,
      "effectSize": null,
      "automaticCredit": false,
      "reviewStatus": "source_supported_concept_local_expert_review_pending",
      "requiresUserConfirmation": true,
      "requiresZoneId": true,
      "requiresPlantEvidence": false,
      "manualOnly": false
    },
    {
      "id": "A09",
      "nameEt": "Sobiva kõdupuidu säilitamine",
      "nameEn": "Retain suitable deadwood",
      "category": "larval_habitat",
      "indicatorIds": [
        "N02",
        "L02"
      ],
      "targetGroups": [
        "solitary_bee",
        "hoverfly"
      ],
      "targetMonths": [],
      "sourceIds": [
        "EEA",
        "XER"
      ],
      "rationaleEt": "Teatud liikide vastsete ja õõnsustes pesitsevate mesilaste substraat.",
      "conditionsEt": "Säilita olemasolev ohutu puit; ei soovita ohtliku puu allesjätmist ega kaitsealuse puidu teisaldamist.",
      "eligibility": "safe_deadwood",
      "areaMode": "existing_zone",
      "costMode": "user_estimate",
      "costEur": null,
      "areaM2": null,
      "effectSize": null,
      "automaticCredit": false,
      "reviewStatus": "source_supported_concept_local_expert_review_pending",
      "requiresUserConfirmation": true,
      "requiresZoneId": true,
      "requiresPlantEvidence": false,
      "manualOnly": false
    },
    {
      "id": "A10",
      "nameEt": "Pestitsiidide kasutamise vähendamine",
      "nameEn": "Reduce pesticide exposure",
      "category": "management",
      "indicatorIds": [
        "H03"
      ],
      "targetGroups": [
        "bumblebee",
        "solitary_bee",
        "butterfly",
        "hoverfly"
      ],
      "targetMonths": [],
      "sourceIds": [
        "EEA",
        "XER",
        "CHECK"
      ],
      "rationaleEt": "Vähendada võimalikku kokkupuudet kahjulike taimekaitsevahenditega.",
      "conditionsEt": "Eelista ennetust ja sobivaid mittekeemilisi meetodeid; kohustusliku tõrje puhul järgi ametlikke juhiseid.",
      "eligibility": "pesticide_review",
      "areaMode": "no_new_area",
      "costMode": "user_estimate",
      "costEur": null,
      "areaM2": null,
      "effectSize": null,
      "automaticCredit": false,
      "reviewStatus": "source_supported_concept_local_expert_review_pending",
      "requiresUserConfirmation": true,
      "requiresZoneId": false,
      "requiresPlantEvidence": false,
      "manualOnly": false
    },
    {
      "id": "A11",
      "nameEt": "Olemasolevate elupaikade kaitsmine",
      "nameEn": "Protect existing habitat",
      "category": "management",
      "indicatorIds": [],
      "targetGroups": [
        "bumblebee",
        "solitary_bee",
        "butterfly",
        "hoverfly"
      ],
      "targetMonths": [],
      "sourceIds": [
        "EEA",
        "NEST"
      ],
      "rationaleEt": "Vältida olemasolevate ressursside kahjustamist.",
      "conditionsEt": "Märgi säilitatav ala ning väldi selle hõivamist, pinnase häirimist ja sobimatut hooldust.",
      "eligibility": "existing_habitat",
      "areaMode": "existing_zone",
      "costMode": "user_estimate",
      "costEur": null,
      "areaM2": null,
      "effectSize": null,
      "automaticCredit": false,
      "reviewStatus": "source_supported_concept_local_expert_review_pending",
      "requiresUserConfirmation": true,
      "requiresZoneId": true,
      "requiresPlantEvidence": false,
      "manualOnly": true
    },
    {
      "id": "A12",
      "nameEt": "Probleemsete võõrtaimede asendamise kavand",
      "nameEn": "Plan replacement of invasive plants",
      "category": "legal_review",
      "indicatorIds": [],
      "targetGroups": [
        "bumblebee",
        "solitary_bee",
        "butterfly",
        "hoverfly"
      ],
      "targetMonths": [],
      "sourceIds": [
        "KEA",
        "CONTROL"
      ],
      "rationaleEt": "Vähendada invasiivsete taimede leviku ohtu.",
      "conditionsEt": "Tuvasta liik ja järgi liigipõhist ametlikku tõrjejuhist. Ohtliku liigi puhul pöördu Keskkonnaameti poole. Ära levita taimejääke.",
      "eligibility": "official_species_review",
      "areaMode": "existing_zone",
      "costMode": "user_estimate",
      "costEur": null,
      "areaM2": null,
      "effectSize": null,
      "automaticCredit": false,
      "reviewStatus": "source_supported_concept_local_expert_review_pending",
      "requiresUserConfirmation": true,
      "requiresZoneId": true,
      "requiresPlantEvidence": false,
      "manualOnly": true
    }
  ]
};
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
freeze(data);
const api=Object.freeze({data,find:id=>data.actions.find(a=>a.id===id)||null,forIndicator:id=>data.actions.filter(a=>a.indicatorIds.includes(id)),forGroup:id=>data.actions.filter(a=>a.targetGroups.includes(id))});
if(typeof module==='object'&&module.exports)module.exports=api;else root.KITAHabitatActions=api;
})(typeof window!=='undefined'?window:globalThis);
