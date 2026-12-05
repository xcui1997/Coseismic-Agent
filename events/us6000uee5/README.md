# 2026 Rat Islands earthquake

[English webpage](index.html) · [中文网页](index-zh.html) · [English Markdown](README.md) · [中文 Markdown](README.zh-CN.md)

**Event:** us6000uee5 · 2026-11-30 03:07:41.480 UTC · 51.7693°N, 177.1494°E · catalog Mww 7.4 / 10 km · report 2026-12-04

## Event overview

The catalog Mww 7.4 Rat Islands earthquake is examined using long-period W-phase, high-frequency back-projection and two-plane finite-fault models. The retained ZR mechanism has Mw 7.367. A closer-matching ZRT alternative remains conditional; the physical fault plane and complete rupture path are unresolved.

> **Progress**: FM, three baseline-array BP diagnostics and six native FF runs are available. All FF scientific releases remain HELD. No qualified event-matched near-field joint inversion was completed. This version renders saved evidence; it does not add an inversion.

## Automatic far-field analysis

Waveforms → rules → inversion: W-phase mechanism, back-projection and finite fault.

## Focal mechanism

The retained automatic W-phase focal mechanism (FM) uses **36 physical sites and 54 positive-weight Z/R records: 34 Z and 20 R**. The later candidate pool contains another 23 T records at the same sites; the data-driven T weight remains zero. The largest azimuth gap is 55.8° and admitted distances span 21.1–79.9°.

Response/orientation and pre-event noise checks precede inversion. The score window runs from theoretical P/Pdiff to P + 15Δ seconds, with Δ in degrees. Data are processed on wide support and scored only where the taper equals one. Four frequency corners are 1.333, 2.000, 8.333 and 12.500 mHz; the saved scoring interval is 10 s and the GF interval 20 s. Source depth uses actual GF nodes. All fits below retain their saved amplitude and timing.

![Figure 1](figures/mechanisms.webp)

***Figure 1.** Retained ZR full tensor, frozen USGS W-phase and Quick GCMT references. Mechanism similarity is descriptive; final monthly GCMT was unavailable in this snapshot.*

| Metric                          | Value       |
| ------------------------------- | ----------- |
| Positive-weight sites / records | 36 / 54     |
| Local magnitude                 | Mw 7.367    |
| Actual GF depth                 | 10 km       |
| Scientific status               | Conditional |

![Figure 2](figures/fm_primary_stationfits.png)

***Figure 2.** Native full-training Z/R fits for the retained source and tensor. The map includes all 36 sites; 11 examples are selected from 12 equal azimuth sectors by distance, not fit quality. Black observations and orange synthetics share each pair’s physical scale; blue marks saved scored samples. No added lag, gain or polarity fit.*

[Selected tensor and decision · JSON](data/fm-primary-selection.json) · [All 54 consumed records · CSV](data/fm_primary_used_records.csv) · [Station-linked fits · PDF](figures/fm_primary_stationfits.pdf) · [All training waveforms · PDF](data/fm-zr-legacy_training_ALL_WAVEFORMS.pdf)

| Parameter          | Retained ZR                    | Meaning                                               |
| ------------------ | ------------------------------ | ----------------------------------------------------- |
| Moment / magnitude | 1.41445 × 10²⁰ N m / Mw 7.367  | Deviatoric full tensor; Mw = ⅔(log₁₀ M₀ − 9.1)        |
| Equivalent DC NP1  | 55.23° / 89.49° / 30.59°       | Strike / dip / rake                                   |
| Equivalent DC NP2  | 324.93° / 59.41° / 179.41°     | Local numbering; not an identified fault plane        |
| Centroid / GF node | 51.9936°N, 177.5145°E / 10 km  | Point source; shallow depth-search boundary           |
| Onset / STF width  | 0 s / 40 s                     | Relative to catalog origin / full half-sinusoid width |
| Reference rotation | 26.53° USGS; 25.42° Quick GCMT | Minimum equivalent-DC rotation; not waveform error    |

Source-researched prediction and stability

Five folds separate physical sites and re-search source parameters. Upstream QC and this event’s design have already seen the observations, so these are conditional internal tests, not prospective end-to-end validation. At fixed source, 300 random 10%-site removals give p95 rotation 12.22°; source-researched folds differ from the full solution by as much as 21.31°. The shallow depth boundary remains open.

[Current quality report](data/fm-quality.json) · [Fold prediction distributions](data/fm-zr-source_cv_distributions.pdf) · [Fold 0 waveforms](data/fm-zr-legacy_sourceCV_fold0_ALL_WAVEFORMS.pdf) · [Fold 1 waveforms](data/fm-zr-legacy_sourceCV_fold1_ALL_WAVEFORMS.pdf) · [Fold 2 waveforms](data/fm-zr-legacy_sourceCV_fold2_ALL_WAVEFORMS.pdf) · [Fold 3 waveforms](data/fm-zr-legacy_sourceCV_fold3_ALL_WAVEFORMS.pdf) · [Fold 4 waveforms](data/fm-zr-legacy_sourceCV_fold4_ALL_WAVEFORMS.pdf)

## High-frequency radiation

Saved rule-based beamforming diagnostics use 69 AU, 380 EU and 107 NA vertical records. These are the frozen baseline arrays; later expanded coverage tests are kept in B. The saved campaign receipts carry a conditional source context, so this is not evidence for a separately validated automatic-ZR BP baseline.

Full response removal produces velocity, followed by 10 Hz resampling, a 0.05–2.5 Hz preprocessing band and four-stage event-P alignment. IASP91 P predictions and a common-median shift reference are retained. Imaging uses 0.5–2 Hz BMFM, a 101 × 101 grid spanning ±5°, 10 s windows and 1 s scan steps from 0 to 480 s. The 481 frames overlap; grid spacing is not physical resolution.

Noise exceedance and localization quality are separate tests. The latter requires positive contrast, an adequate peak/competitor ratio beyond 30 km and no time/spatial boundary peak. Strong coherence in NA does not resolve a stable source. Peak-dependent travel-time corrections yield irregular estimated source-window centers; they do not establish a calibrated physical stop or rupture velocity.

![Figure 3](figures/bp-array-diagnostics.png)

***Figure 3.** Top: all 0–120 s estimated-source-center peaks in gray, with dual-gate peaks colored. Common local-offset axes use a spherical display approximation; catalog origin is starred. Bottom: all 481 reference windows per array, shown at irregular source-time estimates without a trajectory line. Signal detection does not establish reliable localization.*

[All baseline peaks and gate flags · CSV](data/bp-all-frames.csv) · [Executed settings and counts · JSON](data/bp-processing-summary.json) · [BP diagnostics · PDF](figures/bp-array-diagnostics.pdf)

| Array | Records | Above noise | Both gates |
| ----- | ------- | ----------- | ---------- |
| AU    | 69      | 386         | 13         |
| EU    | 380     | 426         | 11         |
| NA    | 107     | 459         | 0          |

Four alignment stages and record-level evidence

Alignment bands/windows are 0.10–0.25 Hz/30 s, 0.25–0.50 Hz/15 s, and two rounds at 0.50–1.00 Hz/8 s. CC cutoffs are 0.7, 0.6, 0.6, 0.6; lag limits are ±1.49, ±0.60, ±0.10, ±0.10 s. Stage counts and edge hits are supplied with the actual alignment export; a high P correlation does not validate later imaging.

Actual admitted / QC / CC1 / CC2 / CC3 / CC4 counts are AU 77/76/75/73/69/69, EU 515/496/473/468/382/380, NA 209/207/206/206/108/107. At CC3, raw lags touch ±0.1 s for 27/73 AU, 250/468 EU and 161/206 NA candidates. This boundary sensitivity is retained rather than removed from the account.

![Alignment population, CC and lag boundaries](figures/bp-alignment_summary.png)

*Alignment supplement A: saved stage counts, CC and raw-lag edge fractions. The early high CC accompanies selection and does not validate late BP peaks.*

![Matched final-site before and after alignment](figures/bp-matched_before_after.png)

*Alignment supplement B: same final sites before/after alignment. Each station uses one divisor from its initial −10 to +45 s RMS for every stage; the color scale saturates at ±3 RMS. This display does not compare physical amplitudes across stations.*

[All saved alignment counts and definitions](data/bp-alignment-summary.json) · [AU: all initial rows and eight stages](figures/bp-AU-alignment-all-steps.pdf) · [EU: all initial rows and eight stages](figures/bp-EU-alignment-all-steps.pdf) · [NA: all initial rows and eight stages](figures/bp-NA-alignment-all-steps.pdf) · [AU: record-level decisions](data/bp-alignment/AU_all_record_stage_metrics.csv) · [EU: record-level decisions](data/bp-alignment/EU_all_record_stage_metrics.csv) · [NA: record-level decisions](data/bp-alignment/NA_all_record_stage_metrics.csv)

## Finite-fault models

The retained ZR source was used to prepare and run two genuine automatic-control finite-fault (FF) models. Each consumes 149 teleseismic records: 45 P, 28 SH, 49 Rayleigh and 27 Love. No GNSS, InSAR LOS or strong-motion data enter these runs. Both models use seed −7; neither fault plane is uniquely selected.

Both grids contain 27 × 9 subfaults. NP1 spacing is 4.116 × 3.300 km; actual NP2 geometry and depth cells are downloadable. Rupture-speed bounds are 1.0–3.125 km/s with a 2.5 km/s reference. A moment penalty of weight 0.1 ties FF to the input source, so agreement in magnitude is not independent moment validation.

> **Release**: Completed conditional models; scientific release HELD. The two automatic runs retain unknown producer-source history and failed admission records in diagnostic mode; post-run array checks passed. Missing provenance does not itself prove numerical error.

![Figure 4](figures/AUTOMATIC_ZR_TWO_PLANES_SLIP_STF.png)

***Figure 4.** Actual automatic-ZR NP1 and NP2, seed −7, at a common slip color scale. Source-time functions are reconstructed from saved cells using the declared asymmetric-cosine and subfault-box convention. t95/t99 are model moment quantiles, not measured cessation times.*

[All six native runs and geometry](data/ff-six-runs.json) · [Automatic NP1 model](data/ff/automatic_ZR_NP1_seed-7/Solucion.txt) · [Automatic NP2 model](data/ff/automatic_ZR_NP2_seed-7/Solucion.txt)

| Model    | Scalar / net Mw | Peak slip (m) | t95 (s) | t99 (s) |
| -------- | --------------- | ------------- | ------- | ------- |
| NP1 / −7 | 7.362 / 7.356   | 4.47          | 45.01   | 48.40   |
| NP2 / −7 | 7.364 / 7.354   | 5.02          | 39.76   | 48.02   |

Full-population waveform fit and amplitude diagnostics

All scores are in-sample diagnostics on unchanged native time windows. CC is demeaned correlation; NRMSE = ‖synthetic − observed‖₂ / ‖observed‖₂ (lower is better; zero prediction gives 1). The amplitude ratio is ‖synthetic‖₂ / ‖observed‖₂. Surface-wave correlations are higher than body-wave correlations; body amplitudes are underpredicted. These metrics are not the native wavelet objective or held-out accuracy.

![Figure 5](figures/AUTOMATIC_ZR_FIT_COMPARISON.png)

***Figure 5.** All-record grouped scores for both automatic planes. Counts and amplitude ratios are preserved rather than hidden by trace-wise normalization; plane-dependent tradeoffs remain.*

[All grouped metrics](data/ff-fit-groups.json) · [NP1: all 149 waveform pairs](data/ff/automatic_ZR_NP1_seed-7/ALL_NATIVE_WAVEFORMS.pdf) · [NP2: all 149 waveform pairs](data/ff/automatic_ZR_NP2_seed-7/ALL_NATIVE_WAVEFORMS.pdf)

## BP–FF synthesis

The synthesis pairs the automatic-ZR NP1 example with the unchanged three-array BP peaks. It is a spatial/temporal compatibility view, not an independent validation of either model. Both automatic planes remain available above.

![Figure 6](figures/rat_bp_ff_A.webp)

***Figure 6.** Archived automatic-ZR NP1 synthesis. The map includes above-noise BP peaks only through this model’s t99 = 48.40 s; the right panel retains above-noise peaks through 120 s and fades lower localization quality. This display cutoff does not establish BP cessation. For dual-gate results and the full scan use Figure 3 and the CSV.*

[Archived synthesis time definitions](data/ff-time-quantiles.json) · [Uncut baseline BP frames](data/bp-all-frames.csv)

## Agent-guided revision

Agent-guided review tests mechanism sensitivity, array geometry and source-dependent finite-fault alternatives. A changed result is adopted only within its demonstrated predictive and provenance limits.

> **Status**: The latest full-source T-weight test retains the original ZR tensor. Earlier ZRT-based FF alternatives are reported separately; no new final fault plane or calibrated BP trajectory is claimed.

### Layer 1: module self-check and regional context

**Data-driven T test.** Five T weights (0, 0.25, 0.5, 0.75, 1) were evaluated with source-researched physical-site folds and 300 fixed-source 10%-site-removal tests. Weight 1 slightly lowers pooled held-out Z/R L1 (0.618841 → 0.613630), but p95 rotation worsens from 12.22° to 23.21°. The combined gate therefore retains weight 0. This newer pooled score is distinct from the earlier equal-site 1.50% comparison.

**Identifiability.** Coverage has only 12/108 complete azimuth–distance–component cells. The weakest/strongest ZR singular-value ratio is 0.0747; T would supply about 88.5% of the weak-direction constraint. More T leverage therefore need not make the source more stable. A depth boundary, 21.31° source-fold spread and shared FM/FF stations also limit interpretation.

**Regional context.** Catalog and centroid depths are different quantities. Prior Aleutian geodetic context can motivate candidate geometries, but it does not determine this earthquake’s physical plane; a point-source mechanism and spatially diffuse BP peaks cannot replace near-field fault evidence.

![Figure 7](figures/fm_weight_search.png)

***Figure 7.** Saved full-source T-weight diagnostics. Left: source-researched held-out Z/R errors. Right: the 95th percentile of 300 fixed-source random site-removal rotations. These are conditional sensitivity tests, not confidence intervals. The selected weight is zero.*

[Five weights and selected tensor](data/fm-weight-search.json) · [Coverage, leverage and flags](data/fm-quality.json)

North America: actual coverage and PSF controls

The original 107-site NA array has 459 above-noise frames but no dual-gate frame. Actual acquisition and complete re-alignment create a 127-site array with 11 dual-gate frames; the 97-site re-aligned intersection of the original array still has zero. Membership and alignment both changed, so this is not a pure added-station effect. Geographic south/north groups disagree, and idealized point-source controls show that the same localization threshold has geometry-dependent behavior. No independent event/path calibration or full migration validation follows.

[Coverage experiment results](data/bp-na-expanded-control.json) · [Actual BMFM point-source controls](data/bp-na-psf-control.json) · [Shared-station alignment changes](data/bp-na-alignment-changes.csv)

### Layer 2: published studies and human feedback

**Human-guided comparison.** The earlier same-site ZRT candidate uses 77 records, has Mw 7.409 and rotations 4.71°/4.65° to USGS/Quick GCMT. The earlier equal-site common-ZR prediction gain is only 1.50%, and the later weight test above rejects full T on stability. A more similar beachball alone does not justify replacing ZR. No event-specific peer-reviewed rupture study is established in the frozen evidence used here.

The four saved ZRT-derived FF runs cover both planes and seeds −7/−29, with scalar Mw about 7.404. Their engineering admission passes, while scientific release remains HELD. A direct check of consumed native files finds identical body/surface observation hashes and matching waveform metadata across all six runs, correcting the earlier report’s broad window-mismatch warning. Geometry, cell spacing and the moment prior still differ, so this is not a single-factor geometry or T-weight test. Seed variation is not a confidence interval.

![Figure 8](figures/mechanisms-zrt.webp)

***Figure 8.** The conditional ZRT full tensor and agency references. This is an alternative, not the retained automatic result.*

![Figure 9](figures/zrt-dual-gate-synthesis.png)

***Figure 9.** Conditional ZRT NP1, native branch B, seed −7. All early baseline BP frames remain visible; filled colored peaks pass both noise and localization gates. FF moment rate and BP coherence are different quantities and are not time-warped into agreement. The native B directory label does not define the report’s B layer.*

[Conditional ZRT tensor and decision](data/fm-alternative-selection.json) · [Six-run comparison · CSV](data/ff-six-runs.csv) · [Full BP scan with ZRT example · PDF](data/bp-zrt-full-scan.pdf)

Alternative station fits and both FF planes

![Figure 10](figures/CONDITIONAL_ZRT_TWO_PLANES_SLIP_STF.png)

***Figure 10.** Conditional ZRT NP1 and NP2 at seed −7. Shared slip scale within this figure; the two alternatives do not identify the physical plane. The other seed is retained in the six-run table.*

![Figure 11](figures/fm-zrt-stationfits.png)

***Figure 11.** Conditional ZRT native training waveforms at spatially selected sites; 36 sites / 77 records. This is a distinct input cohort from the 54-record retained ZR fit.*

[ZRT NP1 seed -7 model](data/ff/conditional_ZRT_NP1_seed-7/Solucion.txt) · [ZRT NP1 seed -29 model](data/ff/conditional_ZRT_NP1_seed-29/Solucion.txt) · [ZRT NP2 seed -7 model](data/ff/conditional_ZRT_NP2_seed-7/Solucion.txt) · [ZRT NP2 seed -29 model](data/ff/conditional_ZRT_NP2_seed-29/Solucion.txt) · [All ZRT FM training waveforms](data/fm-zrt-legacy_training_ALL_WAVEFORMS.pdf)

## Near-field joint inversion

<span class="empty-mark" aria-hidden="true">—</span>

### Not yet available

No qualified event-matched GNSS, InSAR or near-field waveform dataset was admitted for a completed joint FF in this reporting branch. Direct near-field point-source FM and BP were not run. No improvement score or multi-subevent result is asserted; literature, BP peaks and other earthquake results cannot fill this slot.

## D · Scientific exploration

Three testable questions follow from the actual uncertainty. They are research proposals, not completed discoveries.

### 1\. Which nodal plane hosted the rupture?

**Current evidence:** Both automatic FF planes fit parts of the training wavefield; neither has independent near-field confirmation.

**Competing hypotheses:** One plane is physical, or a single-plane representation is inadequate.

**Approach:** Compare both planes against relocated aftershock sections and event-matched near-field predictions at common resolution.

**Test / status:** Freeze data roles and priors before new observations; compare withheld predictions rather than beachball similarity. Not yet run.

### 2\. What produces the late coherent but poorly localized BP energy?

**Current evidence:** The original NA array exceeds noise in 459 frames but passes no localization gate; coverage changes partly alter this.

**Competing hypotheses:** Broad competing responses dominate, or genuine later radiation remains below localization resolution.

**Approach:** Separate array response, path errors and true source complexity using new geographic holdouts and nearby-event calibration.

**Test / status:** Use independent source locations and unchanged noise operators. A stable source-time calibration is required before inferring migration speed or cessation. Proposed.

### 3\. How is the source related to historical Rat Islands rupture geometry?

**Current evidence:** Spatial and stress relationships have not been resolved by the present conditional point and single-plane models.

**Competing hypotheses:** A regional geometric or stress relation is detectable, or apparent overlap is non-diagnostic.

**Approach:** Compare alternative historical source models, receiver planes, depths and bathymetry; retain model uncertainty.

**Test / status:** Require consistent 3-D geometry and sensitivity across competing historical models; no causal claim is made here.

## References & data

### External references

  - [USGS event and products](https://earthquake.usgs.gov/earthquakes/eventpage/us6000uee5/executive)
  - [Quick GCMT catalog](https://www.globalcmt.org/quick.html)
  - [Cross & Freymueller: regional context (2008)](https://doi.org/10.1029/2007JB005136)

### Models and data

  - [Frozen agency snapshot](data/official-reference-snapshot.json) / [Primary FM and decision](data/fm-primary-selection.json)
  - [Current T-weight test](data/fm-weight-search.json) / [Current FM quality](data/fm-quality.json)
  - [All BP frames](data/bp-all-frames.csv) / [BP actual settings](data/bp-processing-summary.json)
  - [All FF models and constraints](data/ff-six-runs.json) / [All grouped fit metrics](data/ff-fit-groups.json)
  - [English Markdown](README.md) / [Chinese Markdown](README.zh-CN.md) / [English PDF](data/report-en.pdf) / [Chinese PDF](data/report-zh.pdf)
  - [Portable asset checksums](data/asset-manifest.json) / [Build and review checks](data/validation.json)

Data notes

All waveforms and native models are saved calculations. Two automatic-ZR and four conditional-ZRT runs are separate variants, not six independent earthquakes. All scientific releases remain HELD. Admission pass describes provenance/engineering checks, not physical acceptance. The independent earlier Alaska Mw≈7.32 full-GF experiment uses a different cohort/source and is not the retained result here. Figures use their original physical scales unless explicitly labelled otherwise. Rendering and link checks do not establish scientific validity.

Results snapshot: 2026-12-04 · GitHub-format v1 · Event ID: us6000uee5
