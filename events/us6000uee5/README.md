# 2026 Rat Islands earthquake

[English webpage](index.html) · [中文网页](index-zh.html) · [English Markdown](README.md) · [中文 Markdown](README.zh-CN.md)

**Event:** us6000uee5 · 2026-11-30 03:07:41.480 UTC · 51.7693°N, 177.1494°E · catalog Mww 7.4 / 10 km · report 2026-12-04

## Event overview

The catalog Mww 7.4 Rat Islands earthquake is examined using long-period W-phase, high-frequency back-projection and two-plane finite-fault models. The retained ZR mechanism has Mw 7.367. A closer-matching ZRT alternative remains conditional; the physical fault plane and complete rupture path are unresolved.

> **Progress**: Saved FM, BP and six native FF runs are available. Primary BP figures now use a common BP–FF support rule to select their display duration. Scientific FF release remains HELD; no event-matched near-field joint inversion has been completed.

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

The saved baseline uses NA107, EU380 and AU69 vertical records. Compare the same final records before/after alignment below, followed by the geographic and time–distance BP result. The jointly selected BP–FF display interval is 0–50 s.

![NA 107 matched final records before and after native CC alignment](figures/bp_alignment_matrix_na.webp)

*NA · North America ·107 · Matched final records, ordered by station longitude: NA107, EU380, AU69. Left: before CC (after waveform QC); right: four rounds plus recentering. Top −5–25 s, bottom −10–220 s from nominal P; gold: actual final CC window, 3–11 s. Both sides use a 0.5–1 Hz display filter and one original −10–45 s broadband RMS divisor per row, shared across both windows; colors saturate at ±1.5 RMS. Record time is distinct from the BP source-time display; cross-station physical amplitudes are not comparable.*

![EU 380 matched final records before and after native CC alignment](figures/bp_alignment_matrix_eu.webp)

*EU · Europe ·380 · Matched final records, ordered by station longitude: NA107, EU380, AU69. Left: before CC (after waveform QC); right: four rounds plus recentering. Top −5–25 s, bottom −10–220 s from nominal P; gold: actual final CC window, 3–11 s. Both sides use a 0.5–1 Hz display filter and one original −10–45 s broadband RMS divisor per row, shared across both windows; colors saturate at ±1.5 RMS. Record time is distinct from the BP source-time display; cross-station physical amplitudes are not comparable.*

![AU 69 matched final records before and after native CC alignment](figures/bp_alignment_matrix_au.webp)

*AU · Australia ·69 · Matched final records, ordered by station longitude: NA107, EU380, AU69. Left: before CC (after waveform QC); right: four rounds plus recentering. Top −5–25 s, bottom −10–220 s from nominal P; gold: actual final CC window, 3–11 s. Both sides use a 0.5–1 Hz display filter and one original −10–45 s broadband RMS divisor per row, shared across both windows; colors saturate at ±1.5 RMS. Record time is distinct from the BP source-time display; cross-station physical amplitudes are not comparable.*

[NA row index](data/alignment-matrices/bp-alignment-matrix-na-records.csv) · [EU row index](data/alignment-matrices/bp-alignment-matrix-eu-records.csv) · [AU row index](data/alignment-matrices/bp-alignment-matrix-au-records.csv)

Complete alignment stages, exclusions and original decision tables

Alignment bands/windows are 0.10–0.25 Hz/30 s, 0.25–0.50 Hz/15 s, and two rounds at 0.50–1.00 Hz/8 s. CC cutoffs are 0.7, 0.6, 0.6, 0.6; lag limits are ±1.49, ±0.60, ±0.10, ±0.10 s. Stage counts and edge hits are supplied with the actual alignment export; a high P correlation does not validate later imaging.

Actual admitted / QC / CC1 / CC2 / CC3 / CC4 counts are AU 77/76/75/73/69/69, EU 515/496/473/468/382/380, NA 209/207/206/206/108/107. At CC3, raw lags touch ±0.1 s for 27/73 AU, 250/468 EU and 161/206 NA candidates. This boundary sensitivity is retained rather than removed from the account.

![Alignment population, CC and lag boundaries](figures/bp-alignment_summary.png)

*Alignment supplement A: saved stage counts, CC and raw-lag edge fractions. The early high CC accompanies selection and does not validate late BP peaks.*

![Matched final-site before and after alignment](figures/bp-matched_before_after.png)

*Alignment supplement B: same final sites before/after alignment. Each station uses one divisor from its initial −10 to +45 s RMS for every stage; the color scale saturates at ±3 RMS. This display does not compare physical amplitudes across stations.*

[All saved alignment counts and definitions](data/bp-alignment-summary.json) · [AU: all initial rows and eight stages](figures/bp-AU-alignment-all-steps.pdf) · [EU: all initial rows and eight stages](figures/bp-EU-alignment-all-steps.pdf) · [NA: all initial rows and eight stages](figures/bp-NA-alignment-all-steps.pdf) · [AU: record-level decisions](data/bp-alignment/AU_all_record_stage_metrics.csv) · [EU: record-level decisions](data/bp-alignment/EU_all_record_stage_metrics.csv) · [NA: record-level decisions](data/bp-alignment/NA_all_record_stage_metrics.csv)

![Kamchatka-style paired geographic/time–distance view, with the actual global array inset](figures/bp-A-baseline-reference-style-v3.png)

*Same above-noise peaks in both panels within the joint 0–50 s interval. Color: source-window center; opacity and fine edge: localization quality. NA diamonds, EU squares, AU triangles; size: within-array full-scan relative beam statistic. Inset: actual stations. Distance is projected from the epicentre along candidate strike 55.229°, NE positive; no time shift or location change. Later diffuse peaks do not establish a resolved rupture trajectory.*

[Complete BP data](data/bp-all-frames-v2.csv) · [Joint 50-s selection](data/joint-duration/A_automatic_ZR_JOINT_DURATION.json)

Executed processing, display selection and quality gates

Saved rule-based beamforming diagnostics use 69 AU, 380 EU and 107 NA vertical records. These are the frozen baseline arrays; later expanded coverage tests are kept in B. The saved campaign receipts carry a conditional source context, so this is not evidence for a separately validated automatic-ZR BP baseline.

Response removal gives velocity, resampled to 10 Hz and preprocessed at 0.05–2.5 Hz. The matrices above show the saved four-stage P-wave alignment, with AU/EU/NA selection as in the reference event. BMFM imaging uses 0.5–2 Hz, a 101×101 grid over ±5°, a 10-s window and 1-s scan steps over 0–480 s. Grid spacing is not measured resolution.

Noise exceedance and localization quality are separate tests. The latter requires positive contrast, an adequate peak/competitor ratio beyond 30 km and no time/spatial boundary peak. Strong coherence in NA does not resolve a stable source. Peak-dependent travel-time corrections yield irregular estimated source-window centers; they do not establish a calibrated physical stop or rupture velocity.

**Joint display duration: 50 s.** BP support and every automatic FF model must each retain at least 99% of their cumulative quantity; the common end is rounded upward to 5 s. BP99 is 40.62 s and the FF99 envelope is 48.40 s. Both geographic and time–distance panels stop at 50 s. This is a declared display choice, not a calibrated rupture-stop estimate.

Across the complete native reference scan, above-noise frames number 386/426/459 for AU/EU/NA; frames passing both noise and localization gates number 13/11/0. These are frame counts, distinct from the 69/380/107 input records; the displayed interval is a subset of the complete scan.

[Alignment sources, cohorts and display settings](data/alignment-matrices/ALIGNMENT_DISPLAY.json) · [NA alignment · PDF](figures/bp_alignment_matrix_na.pdf) · [EU alignment · PDF](figures/bp_alignment_matrix_eu.pdf) · [AU alignment · PDF](figures/bp_alignment_matrix_au.pdf) · [All baseline peaks and gate flags · CSV](data/bp-all-frames.csv) · [Executed settings and counts · JSON](data/bp-processing-summary.json) · [All 1,924 baseline/expanded frames, both clocks and coordinates](data/bp-all-frames-v2.csv) · [Complete 0–480 s native reference scan](figures/bp-full-reference-0-480-v2.pdf) · [Time, projection, selection and gate audit](data/BP_CORRECTION_SUMMARY.json) · [Joint automatic duration decision](data/joint-duration/A_automatic_ZR_JOINT_DURATION.json)

Complete scans and original decisions

The native0–480 s reference scan and all weak or rejected peaks remain available below. Main figures apply the declared joint display interval; records outside it are preserved, not reclassified.

[All 1,924 campaign frames and both clocks](data/bp-all-frames-v2.csv) · [Archived full scan](figures/bp-full-reference-0-480-v2.pdf) · [All 653 earlier poster frames](data/bp-poster-v16-all-frames.csv)

## Finite-fault models

The retained ZR source was used to prepare and run two genuine automatic-control finite-fault (FF) models. Each consumes 149 teleseismic records: 45 P, 28 SH, 49 Rayleigh and 27 Love. No GNSS, InSAR LOS or strong-motion data enter these runs. Both models use seed −7; neither fault plane is uniquely selected.

Both grids contain 27 × 9 subfaults. NP1 spacing is 4.116 × 3.300 km; actual NP2 geometry and depth cells are downloadable. Rupture-speed bounds are 1.0–3.125 km/s with a 2.5 km/s reference. A moment penalty of weight 0.1 ties FF to the input source, so agreement in magnitude is not independent moment validation.

> **Release**: Completed conditional models; scientific release HELD. The two automatic runs retain unknown producer-source history and failed admission records in diagnostic mode; post-run array checks passed. Missing provenance does not itself prove numerical error.

![Automatic ZR native NP1 and NP2 geographic footprints, with actual FF station coverage](figures/automatic_ZR_GEOGRAPHIC_FOOTPRINTS.png)

*Automatic ZR native NP1 and NP2 geographic footprints, with actual FF station coverage. Cell boundaries derive from saved central point-source geometry and have no added visual width. The same slip scale is used for automatic and conditional maps. Thin NP1 projection reflects its near-vertical dip, not missing slip.*

![Figure 4](figures/AUTOMATIC_ZR_TWO_PLANES_SLIP_STF.png)

***Figure 4.** Actual automatic-ZR NP1 and NP2, seed −7, at a common slip color scale. Source-time functions are reconstructed from saved cells using the declared asymmetric-cosine and subfault-box convention. t95/t99 are model moment quantiles, not measured cessation times.*

![Automatic ZR NP1: P, SH, Rayleigh and Love examples selected by fixed 90° azimuth sectors, not fit quality](figures/automatic_ZR_NP1_REPRESENTATIVE_WAVEFORMS.png)

*Automatic ZR NP1: P, SH, Rayleigh and Love examples selected by fixed 90° azimuth sectors, not fit quality. Original observed and synthetic arrays share physical scale in each pair and retain native timing. No added gain, lag, normalization or polarity fit. Native amplitude units are retained; their calibration has not been independently re-established.*

[All six native runs and geometry](data/ff-six-runs.json) · [Automatic NP1 model](data/ff/automatic_ZR_NP1_seed-7/Solucion.txt) · [Automatic NP2 model](data/ff/automatic_ZR_NP2_seed-7/Solucion.txt)

| Model    | Scalar / net Mw | Peak slip (m) | t95 (s) | t99 (s) |
| -------- | --------------- | ------------- | ------- | ------- |
| NP1 / −7 | 7.362 / 7.356   | 4.47          | 45.01   | 48.40   |
| NP2 / −7 | 7.364 / 7.354   | 5.02          | 39.76   | 48.02   |

Full-population waveform fit and amplitude diagnostics

All scores are in-sample diagnostics on unchanged native time windows. CC is demeaned correlation; NRMSE = ‖synthetic − observed‖₂ / ‖observed‖₂ (lower is better; zero prediction gives 1). The amplitude ratio is ‖synthetic‖₂ / ‖observed‖₂. Surface-wave correlations are higher than body-wave correlations; body amplitudes are underpredicted. These metrics are not the native wavelet objective or held-out accuracy.

![Automatic ZR NP2: P, SH, Rayleigh and Love examples selected by fixed 90° azimuth sectors, not fit quality](figures/automatic_ZR_NP2_REPRESENTATIVE_WAVEFORMS.png)

*Automatic ZR NP2: P, SH, Rayleigh and Love examples selected by fixed 90° azimuth sectors, not fit quality. Original observed and synthetic arrays share physical scale in each pair and retain native timing. No added gain, lag, normalization or polarity fit. Native amplitude units are retained; their calibration has not been independently re-established.*

![Figure 5](figures/AUTOMATIC_ZR_FIT_COMPARISON.png)

***Figure 5.** All-record grouped scores for both automatic planes. Counts and amplitude ratios are preserved rather than hidden by trace-wise normalization; plane-dependent tradeoffs remain.*

[All grouped metrics](data/ff-fit-groups.json) · [NP1: all 149 waveform pairs](data/ff/automatic_ZR_NP1_seed-7/ALL_NATIVE_WAVEFORMS.pdf) · [NP2: all 149 waveform pairs](data/ff/automatic_ZR_NP2_seed-7/ALL_NATIVE_WAVEFORMS.pdf)

## BP–FF synthesis

Automatic BP and FF are compared in their native coordinates on the jointly selected 0–50 s display. The selection jointly retains99% of each diagnostic distribution; it does not force waveform timing or prove physical cessation. The complete joint diagnosis appears in layer1.

![Automatic native FF slip and baseline BP within the same joint0–50 s window; time densities are separately normalized by their own total area](figures/bp-ff-A-joint-geographic-activity-v3.png)

*Automatic native FF slip and baseline BP within the same joint0–50 s window; time densities are separately normalized by their own total area.*

[Paired BP/FF time densities](data/joint-duration/A_automatic_ZR_joint_time_density.csv) · [All branch duration decisions](data/joint-duration/JOINT_DURATION_SUMMARY.json)

## Agent-guided revision

Compare the saved module checks, conditional FF models and revised BP together.

> **Status**: Joint display windows:A50 s, revised 55 s, earlier poster45 s. No new inversion or scientific release.

### Layer 1: module self-check and regional context

**Joint BP–FF self-check.** The same 1-s intervals pair independently area-normalized FF moment density with BP diagnostic-support density. The2-D color scale counts paired time intervals; it is not a posterior probability. A common cumulative-coverage test chooses the display end, rather than two unrelated marginal scores.

**End time = 55 s under the current joint 99% display rule.** The proposed 30/35/40-s endpoints are compared below. At 40 s, BP retains 98.56% but the four FF models retain 84.63–88.70%, omitting 11.30–15.37% of their saved moment. The rule therefore still selects 55 s; this is a conservative display endpoint, not a calibrated physical rupture-stop time.

Conditional FF results are shown directly below with the revised BP. Four saved ZRT runs (NP1/NP2, seeds −7/−29) use 149 native observations from 52 sites on 27×9 grids. Scalar Mw is 7.404; peak slip spans 4.75–5.24 m. Engineering admission passes; scientific release remains HELD and the fault plane is unresolved. These are saved conditional runs, not an improvement established by new human feedback.

![Conditional BP/FF joint diagnosis: common-time density, paired1-s2-D distribution and cumulative coverage](figures/B1_ZRT_NA127_JOINT_DISTRIBUTION.png)

*Conditional BP/FF joint diagnosis: common-time density, paired1-s2-D distribution and cumulative coverage. The limiting FF cumulative curve is the pointwise minimum across all four displayed alternatives. Fifty-five seconds jointly covers99%; no lag is fitted.*

![Explicit comparison of 30,35,40 and55-second end times](figures/B1_ENDTIME_SELECTION.png)

*Blue band: proposed 30–40 s. Red: current 55-s endpoint, from BP t99=42.97 s and the longest FF t99=54.98 s, rounded upward to 5 s. The table reports full-total retained and omitted fractions for every candidate; it does not renormalize truncated curves. Complete tails are visible in this selection diagnostic; primary BP maps stop at the selected endpoint.*

![Conditional FF and revised AU69/EU380/NA127 BP shown together over 0–55 s](figures/bp-ff-B1-joint-endtime-v6.png)

*Conditional FF and revised AU69/EU380/NA127 BP shown together through 55 s. The red vertical line and END TIME label mark the current joint 99% display endpoint. Native NP1 seed −7 slip and NP2 outline are paired with all four FF and three BP activity densities; normalization uses the full saved curves. No time shift or preferred-plane claim.*

![Conditional native FF, seed −7: NP1 and NP2 use the same slip scale and physical scalar moment-rate axis](figures/CONDITIONAL_ZRT_TWO_PLANES_SLIP_STF.png)

*Conditional native FF, seed −7: NP1 and NP2 use the same slip scale and physical scalar moment-rate axis. Maximum slip 5.09/5.24 m; t99 is 53.83/52.73 s. Other seeds and complete waveform scores remain linked; neither plane is preferred.*

![Actual expanded NA127 before and after CC alignment](figures/bp_alignment_matrix_na_expanded.webp)

*Expanded-coverage NA branch: the same 127 final records before and after native alignment (264 admitted, 261 after waveform QC). It is the actual conditional branch used by the revised BP below; AU69 and EU380 retain the baseline alignment shown in A. Display filtering, fixed RMS divisor and P-relative record windows match A; no extra alignment was estimated.*

![Revised AU69/EU380/NA127 BP, displayed only within the selected 0–55 s interval in the same reference style](figures/bp-B-na-expanded-endtime-v6.png)

*Revised AU69/EU380/NA127 BP in the same reference layout. The red END TIME=55 s marker labels the joint display endpoint; both map and time–distance plot stop there. All later peaks remain in the complete scan.*

[End-time candidates and all-model coverage · CSV](data/endtime/ENDTIME_CANDIDATES.csv) · [Explicit end-time decision](data/endtime/ENDTIME_SELECTION.json) · [End-time choice figure · PDF](figures/B1_ENDTIME_SELECTION.pdf) · [Joint selection and sensitivity](data/joint-duration/JOINT_DURATION_SUMMARY.json) · [Exact 1-s paired joint data](data/joint-duration/B1_ZRT_NA127_paired_1s_joint_distribution.csv) · [Complete BP frames beyond the display](data/bp-all-frames-v2.csv) · [Expanded NA127 alignment · PDF](figures/bp_alignment_matrix_na_expanded.pdf) · [All six native FF runs](data/ff-six-runs.csv) · [Full-population FF fits](data/ff-fit-groups.json) · [Conditional NP1 waveform fits](figures/conditional_ZRT_NP1_REPRESENTATIVE_WAVEFORMS.pdf) · [Conditional NP2 waveform fits](figures/conditional_ZRT_NP2_REPRESENTATIVE_WAVEFORMS.pdf)

Automatic and earlier poster joint checks

The automatic branch selects 50 s. The separate earlier poster source/cohort selects 45 s; its BP weights use archived basic QC and relative response because an empirical noise threshold is unavailable. These branch-specific supports are not pooled.

![Automatic joint support and 50 s selection](figures/A_automatic_ZR_JOINT_DISTRIBUTION.png)

*Automatic joint support and 50 s selection.*

![Earlier poster joint support and 45 s selection; diagnostic basic QC, not noise significance](figures/B2_poster_M10_JOINT_DISTRIBUTION.png)

*Earlier poster joint support and 45 s selection; diagnostic basic QC, not noise significance.*

![Earlier poster AU83/EU438/NA584, same reference style and joint0–45 s display](figures/bp-B2-poster-reference-style-v3.png)

*Earlier poster AU83/EU438/NA584, same reference style and joint0–45 s display.*

[Distinct source/cohort lineage](data/version-lineage.json) · [Complete earlier poster scan](data/bp-poster-v16-all-frames.csv)

W-phase component-weight and coverage checks

**Data-driven T test.** Five T weights (0, 0.25, 0.5, 0.75, 1) were evaluated with source-researched physical-site folds and 300 fixed-source 10%-site-removal tests. Weight 1 slightly lowers pooled held-out Z/R L1 (0.618841 → 0.613630), but p95 rotation worsens from 12.22° to 23.21°. The combined gate therefore retains weight 0. This newer pooled score is distinct from the earlier equal-site 1.50% comparison.

**Identifiability.** Coverage has only 12/108 complete azimuth–distance–component cells. The weakest/strongest ZR singular-value ratio is 0.0747; T would supply about 88.5% of the weak-direction constraint. More T leverage therefore need not make the source more stable. A depth boundary, 21.31° source-fold spread and shared FM/FF stations also limit interpretation.

**Regional context.** Catalog and centroid depths are different quantities. Prior Aleutian geodetic context can motivate candidate geometries, but it does not determine this earthquake’s physical plane; a point-source mechanism and spatially diffuse BP peaks cannot replace near-field fault evidence.

![Figure 7](figures/fm_weight_search.png)

***Figure 7.** Saved full-source T-weight diagnostics. Left: source-researched held-out Z/R errors. Right: the 95th percentile of 300 fixed-source random site-removal rotations. These are conditional sensitivity tests, not confidence intervals. The selected weight is zero.*

[Five weights and selected tensor](data/fm-weight-search.json) · [Coverage, leverage and flags](data/fm-quality.json)

North America: actual coverage and PSF controls

The original 107-site NA array has 459 above-noise frames but no dual-gate frame. Actual acquisition and complete re-alignment create a 127-site array with 11 dual-gate frames; the 97-site re-aligned intersection of the original array still has zero. Membership and alignment both changed, so this is not a pure added-station effect. Geographic south/north groups disagree, and idealized point-source controls show that the same localization threshold has geometry-dependent behavior. No independent event/path calibration or full migration validation follows.

[Coverage experiment results](data/bp-na-expanded-control.json) · [Actual BMFM point-source controls](data/bp-na-psf-control.json) · [Shared-station alignment changes](data/bp-na-alignment-changes.csv)

Conditional source and FF alternatives

Four saved ZRT FF alternatives use the same 149 native observations as the automatic controls, but source geometry and moment priors differ. Their engineering admission passes; scientific release remains HELD. A closer reference mechanism is not a demonstrated predictive improvement.

![Figure 8](figures/mechanisms-zrt.webp)

***Figure 8.** The conditional ZRT full tensor and agency references. This is an alternative, not the retained automatic result.*

![Conditional ZRT NP1/NP2 footprints from their own saved geometry; same slip scale as the automatic map](figures/conditional_ZRT_GEOGRAPHIC_FOOTPRINTS.png)

*Conditional ZRT NP1/NP2 footprints from their own saved geometry; same slip scale as the automatic map. No physical plane is selected.*

[Six native FF variants](data/ff-six-runs.csv) · [Full-population fit comparison](data/ff-fit-groups.json)

Alternative station fits and both FF planes

![Figure 11](figures/fm-zrt-stationfits.png)

***Figure 11.** Conditional ZRT native training waveforms at spatially selected sites; 36 sites / 77 records. This is a distinct input cohort from the 54-record retained ZR fit.*

[ZRT NP1 seed -7 model](data/ff/conditional_ZRT_NP1_seed-7/Solucion.txt) · [ZRT NP1 seed -29 model](data/ff/conditional_ZRT_NP1_seed-29/Solucion.txt) · [ZRT NP2 seed -7 model](data/ff/conditional_ZRT_NP2_seed-7/Solucion.txt) · [ZRT NP2 seed -29 model](data/ff/conditional_ZRT_NP2_seed-29/Solucion.txt) · [All ZRT FM training waveforms](data/fm-zrt-legacy_training_ALL_WAVEFORMS.pdf)

Earlier poster FF: a distinct conditional experiment

The earlier displayed NP1\_B60 model has Mw7.3275,153 records at 54 sites and 25×12 cells. Its experimental FM uses85 records at 61 sites (Mw7.3245); it is not the campaign FM54/36 or FF149/52. The two FF cohorts share only39 sites. Original upstream permission was not passed and no scientific release was granted. The NE plane was displayed for directional exploration; its native waveform error is 20.12% higher than the competing NP2\_B40, so it is not a uniquely preferred physical plane.

![Saved earlier NP1\_B60 slip/STF, on its original scales and source clock](figures/poster-v15-NP1-B60-slip-moment-rate.png)

*Saved earlier NP1\_B60 slip/STF, on its original scales and source clock. This is an earlier distinct model, not a seventh new campaign inversion.*

[Earlier native model](data/poster-v15-NP1-B60-Solucion.txt) · [Earlier153 waveform pairs](data/poster-v15-NP1-B60-all-waveforms.pdf)

### Layer 2: published studies and human feedback

The USGS/Quick GCMT mechanism comparison is available with the module evidence. A study-by-study assessment of published work on this event is not yet complete; no additional literature- or human-feedback-based scientific revision is claimed here.

[Module evidence and conditional FF](#agent-basic) · [USGS mechanism](https://earthquake.usgs.gov/earthquakes/eventpage/us6000uee5/moment-tensor) · [Quick GCMT](https://www.globalcmt.org/quick.html)

## Near-field joint inversion

<span class="empty-mark" aria-hidden="true">—</span>

### Not yet available

No qualified event-matched GNSS, InSAR or near-field waveform dataset was admitted for a completed joint FF in this reporting branch. Direct near-field point-source FM and BP were not run. No improvement score or multi-subevent result is asserted; literature, BP peaks and other earthquake results cannot fill this slot.

## D · Scientific exploration

Regional evidence motivates the following testable questions. Location comparison is completed; relocation, stress-transfer and causal tests remain proposed.

The March sequence precedes the November mainshock by 270.38 days. Its47-event M≥4 regional selection and the November48-hour catalogue are shown below with different declared thresholds. The same March M6.4 has US/AK origins separated by 74.8 km, limiting a unique spatial link.

![Saved catalogue context with both origin solutions for the same March M6](figures/science_swarm_map_en.png)

*Saved catalogue context with both origin solutions for the same March M6.4. Teal: March M≥4 regional selection; orange: first-48-hour M≥2.5 space-time selection around November. The dashed connector marks origin disagreement, not migration. Counts and thresholds differ; no causal membership is inferred.*

![UTC magnitude–time views for the two frozen windows](figures/science_swarm_timeline_en.png)

*UTC magnitude–time views for the two frozen windows. The gap is not a monitored quiet interval; 270.38 days is elapsed time between the two largest marked events.*

### 1\. Do the March sequence and November M7.4 share a block boundary or interact?

**Current evidence:** A real March sequence lies roughly 82–91 km from the November epicenter, 270 days earlier. Regional interpretation suggests similar left-lateral faulting, while differing March origins prevent a unique geometric link.

**Competing hypotheses:** H1: distinct faults share regional bookshelf deformation. H2: March slip or intervening aseismic deformation changed stress on the November receiver. H3: apparent proximity is non-diagnostic background activity.

**Approach:** First reconcile US/AK phases and relocate both sequences in one velocity model, including uncertainties. Then compare mechanisms, sections and independently constrained fault traces.

**Test / status:** Relocation: require consistent geometry across catalogue/velocity alternatives. Interaction: compute Coulomb stress only after fixing source/receiver alternatives and uncertainty; test complete, threshold-matched rates against background simulations. Seek independent GNSS or ocean-bottom evidence for aseismic motion. Not yet run; a positive stress sign alone would not prove triggering.

**Pre-event context:** [A Mysterious Earthquake Sequence Near Buldir Island](https://earthquake.alaska.edu/mysterious-earthquake-sequence-near-buldir-island); [The origin of summit basins of the Aleutian Ridge: Implications for block rotation of an arc massif](https://doi.org/10.1029/TC007i002p00327); [USGS ComCat M6.4, us7000s211 · all origin products](https://earthquake.usgs.gov/earthquakes/eventpage/us7000s211/executive)

**Post-event evidence:** [The Magnitude 7.4 Aleutian Earthquake: Tsunami Warning, Tectonics, and What Comes Next](https://earthquake.alaska.edu/magnitude-74-aleutian-earthquake-tsunami-warning-tectonics-and-what-comes-next)

### 2\. Why do the US and AK origins for the March M6.4 differ by \~75 km?

**Current evidence:** The event association is explicit in ComCat IDs, but location and assigned depth differ substantially. The true cause of the discrepancy has not been resolved.

**Competing hypotheses:** Network geometry, phase association, velocity structure or depth–epicenter tradeoffs may differ. None is yet demonstrated.

**Approach:** Compare the contributing phase picks, station azimuths, travel-time residuals, depth constraints and velocity models without silently preferring one catalogue.

**Test / status:** Recover public phase products and perform common-station/common-model controls; propagate alternatives into block and stress tests. Not yet run.

**Pre-event context:** [USGS ComCat M6.4, us7000s211 · all origin products](https://earthquake.usgs.gov/earthquakes/eventpage/us7000s211/executive)

### 3\. Which nodal plane hosted the rupture?

**Current evidence:** Both automatic FF planes fit parts of the training wavefield; neither has independent near-field confirmation.

**Competing hypotheses:** One plane is physical, or a single-plane representation is inadequate.

**Approach:** Compare both planes against relocated aftershock sections and event-matched near-field predictions at common resolution.

**Test / status:** Freeze data roles and priors before new observations; compare withheld predictions rather than beachball similarity. Not yet run.

**Pre-event context:** [Aleutian geodesy (2008)](https://doi.org/10.1029/2007JB005136)

### 4\. What produces the late coherent but poorly localized BP energy?

**Current evidence:** The original NA array exceeds noise in 459 frames but passes no localization gate; coverage changes partly alter this.

**Competing hypotheses:** Broad competing responses dominate, or genuine later radiation remains below localization resolution.

**Approach:** Separate array response, path errors and true source complexity using new geographic holdouts and nearby-event calibration.

**Test / status:** Use independent source locations and unchanged noise operators. A stable source-time calibration is required before inferring migration speed or cessation. Proposed.

### 5\. How is the source related to historical Rat Islands rupture geometry?

**Current evidence:** Spatial and stress relationships have not been resolved by the present conditional point and single-plane models.

**Competing hypotheses:** A regional geometric or stress relation is detectable, or apparent overlap is non-diagnostic.

**Approach:** Compare alternative historical source models, receiver planes, depths and bathymetry; retain model uncertainty.

**Test / status:** Require consistent 3-D geometry and sensitivity across competing historical models; no causal claim is made here.

**Pre-event context:** [Aleutian geodesy (2008)](https://doi.org/10.1029/2007JB005136)

## References & data

### External references

  - [USGS event and products](https://earthquake.usgs.gov/earthquakes/eventpage/us6000uee5/executive)
  - [Quick GCMT catalog](https://www.globalcmt.org/quick.html)
  - [Cross & Freymueller: regional context (2008)](https://doi.org/10.1029/2007JB005136)
  - [A Mysterious Earthquake Sequence Near Buldir Island](https://earthquake.alaska.edu/mysterious-earthquake-sequence-near-buldir-island)
  - [The Magnitude 7.4 Aleutian Earthquake: Tsunami Warning, Tectonics, and What Comes Next](https://earthquake.alaska.edu/magnitude-74-aleutian-earthquake-tsunami-warning-tectonics-and-what-comes-next)
  - [The origin of summit basins of the Aleutian Ridge: Implications for block rotation of an arc massif](https://doi.org/10.1029/TC007i002p00327)
  - [USGS ComCat M6.4, us7000s211 · all origin products](https://earthquake.usgs.gov/earthquakes/eventpage/us7000s211/executive)

### Models and data

  - [Joint duration decisions](data/joint-duration/JOINT_DURATION_SUMMARY.json)
  - [Scientific presentation regression checks](data/scientific-presentation-check.json) / [Sequence context and origin uncertainty](data/context_metrics.json)
  - [Frozen agency snapshot](data/official-reference-snapshot.json) / [Primary FM and decision](data/fm-primary-selection.json)
  - [Current T-weight test](data/fm-weight-search.json) / [Current FM quality](data/fm-quality.json)
  - [All BP frames](data/bp-all-frames.csv) / [BP actual settings](data/bp-processing-summary.json)
  - [All FF models and constraints](data/ff-six-runs.json) / [All grouped fit metrics](data/ff-fit-groups.json)
  - [English Markdown](README.md) / [Chinese Markdown](README.zh-CN.md) / [English PDF](data/report-en.pdf) / [Chinese PDF](data/report-zh.pdf)
  - [Portable asset checksums](data/asset-manifest.json) / [Build and review checks](data/validation.json)

Data notes

All waveforms and native models are saved calculations. Two automatic-ZR and four conditional-ZRT runs are separate variants, not six independent earthquakes. All scientific releases remain HELD. Admission pass describes provenance/engineering checks, not physical acceptance. The independent earlier Alaska Mw≈7.32 full-GF experiment uses a different cohort/source and is not the retained result here. Figures use their original physical scales unless explicitly labelled otherwise. Rendering and link checks do not establish scientific validity.

Results snapshot: 2026-12-04 · Explicit agent end-time choice v6 · Event ID: us6000uee5
