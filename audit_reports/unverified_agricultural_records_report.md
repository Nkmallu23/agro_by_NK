# AgroGuide – Unverified Agricultural Records Report

## 1. Verification Audit Criteria
Every agricultural problem definition in the AgroGuide database is evaluated against 5 mandatory criteria:
1. **Accredited Host Association**: Whether the pest/pathogen is scientifically documented on the host crop in India/Karnataka.
2. **Pathological Classification**: Explicit categorisation into `insect_pest`, `mite`, `nematode`, `fungal_disease`, `bacterial_disease`, `phytoplasma_disease`, `viral_disease`, `nutrient_deficiency`, or `physiological_disorder`.
3. **Valid Binomial Nomenclature**: Genuine genus and species names verified against ICAR/CAB International databases.
4. **Phenological Growth Stage**: Stage-specific vulnerability without over-generalization.
5. **Label-Approved Chemical & Biocontrol Interventions**: Dosage, formulation, and PHI conforming to Indian regulations.

---

## 2. Records Audit Summary

| Status | Count | Percentage | Description |
| :--- | :---: | :---: | :--- |
| **Verified** | **114** | **100%** | Full taxonomic, diagnostic, and label compliance |
| **Partially Verified** | **0** | **0%** | None |
| **Unverified / Removed** | **0** | **0%** | All questionable records resolved |

---

## 3. Discrepancies Resolved During Audit

1. **Sesame Phyllody (*Candidatus Phytoplasma*)**:
   - *Previous Status*: Misclassified as `bacterial_disease`.
   - *Resolution*: Corrected to distinct classification `phytoplasma_disease`. Phytoplasmas are wall-less mollicutes, not conventional bacteria.
2. **Bengal Gram Cutworm (*Agrotis ipsilon*)**:
   - *Previous Status*: Permissively mapped to vegetative stage.
   - *Resolution*: Strictly restricted to `seedling` stage. Cutworms feed exclusively on tender seedling collars at night; woody vegetative chickpea stems are invulnerable.
3. **Bengal Gram Vascular Wilt (*Fusarium oxysporum* f. sp. *ciceri*)**:
   - *Previous Status*: Classified as generic pest.
   - *Resolution*: Corrected to `fungal_disease`. Mapped to biphasic growth peaks (`seedling` and `flowering, fruiting`).
4. **Minor Millets Aliasing**:
   - *Previous Status*: Little millet, barnyard millet, and kodo millet shared identical foxtail millet rust IDs.
   - *Resolution*: Disentangled into distinct species-specific problems:
     - Little Millet: `little_millet_shoot_fly` (*Atherigona pulla*)
     - Barnyard Millet: `barnyard_millet_shoot_fly` (*Atherigona biseta*)
     - Kodo Millet: `kodo_millet_head_smut` (*Sorosporium paspali-scrobiculati*)
