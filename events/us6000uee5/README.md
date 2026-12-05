# 2026 Rat Islands earthquake

[English webpage](index.html) · [中文网页](index-zh.html) · [English Markdown](README.md) · [中文 Markdown](README.zh-CN.md)

**Event:** us6000uee5 · 2026-11-30 03:07:41.480 UTC · 51.7693°N, 177.1494°E · catalog Mww 7.4 / 10 km · report 2026-12-04

## Event overview

The catalog Mww 7.4 Rat Islands earthquake is examined using long-period W-phase, high-frequency back-projection and two-plane finite-fault models. The retained ZR mechanism has Mw 7.367. A closer-matching ZRT alternative remains conditional; the physical fault plane and complete rupture path are unresolved.

> **Progress**: Saved FM, baseline and expanded-array BP, and six native FF runs are rendered with geographic and physical waveform evidence. This revision restores the March sequence, removes FF-dependent BP clipping and separates campaign results from the earlier single-event poster branch. Scientific FF release remains HELD; no event-matched near-field joint inversion has been completed.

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

**Why the previous view ended early.** The old synthesis map selected BP times using FF t99=48.40 s. That was an inappropriate display dependency. Separately, most late peaks fail localization even when they exceed measured noise. In source centers (50,120\] s, AU/EU/NA still contain 73/72/79 peaks, of which 71/72/79 exceed noise and none pass both gates. These are retained visibly and in the full scan; neither the sparse colored symbols nor FF t99 establishes a stop.

![Baseline AU69 / EU380 / NA107: matching geographic and time–distance views retain every peak with estimated source-window center 0–120 s across the full ±5° search domain](figures/bp-A-baseline-geographic-time-distance-v2.png)

*Baseline AU69 / EU380 / NA107: matching geographic and time–distance views retain every peak with estimated source-window center 0–120 s across the full ±5° search domain. Distance is WGS84 epicenter-to-peak projection onto retained ZR NP1 strike55.229°; northeast is positive. This is a candidate coordinate, not identification of the physical plane. Gray = below noise; hollow = above noise but failed localization; colored = both diagnostic gates. No FF time mask.*

[All baseline peaks and gate flags · CSV](data/bp-all-frames.csv) · [Executed settings and counts · JSON](data/bp-processing-summary.json) · [BP diagnostics · PDF](figures/bp-array-diagnostics.pdf) · [All 1,924 baseline/expanded frames, both clocks and coordinates](data/bp-all-frames-v2.csv) · [Complete 0–480 s native reference scan](figures/bp-full-reference-0-480-v2.pdf) · [Time, projection, selection and gate audit](data/BP_CORRECTION_SUMMARY.json)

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

Full scan, array geography and original diagnostics

![Every native reference frame is retained, including weak and rejected peaks](figures/bp-full-reference-0-480-v2.png)

*Every native reference frame is retained, including weak and rejected peaks. The last accepted symbol is not physical rupture cessation.*

![Actually consumed array stations; NA expansion changed both membership and alignment](figures/bp-actual-array-geometry-v2.png)

*Actually consumed array stations; NA expansion changed both membership and alignment.*

[Archived baseline offset/power diagnostic](figures/bp-array-diagnostics.pdf)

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

The geographic BP and FF views above retain their own origins and geometry. Here low-frequency FF moment rate is compared with high-frequency BP detection on explicitly different clocks. FF t99 is a model moment annotation only. The old FF-limited BP map is superseded; no observation is dropped to make BP and FF share a duration.

![Actual automatic-ZR NP1 footprint and baseline BP peaks share a declared0–120 s source-center display in both geographic and strike–distance panels](figures/automatic_ZR_BP_FF_FULL_WINDOW_SYNTHESIS.png)

*Actual automatic-ZR NP1 footprint and baseline BP peaks share a declared0–120 s source-center display in both geographic and strike–distance panels. All weak and rejected peaks remain visible; no FF moment quantile selects a point. Shared apparent overlap is conditional compatibility, not independent location validation.*

![Saved automatic-ZR moment rates and all baseline BP source-center peaks through120 s](figures/ff-bp-separate-clocks-v2.png)

*Saved automatic-ZR moment rates and all baseline BP source-center peaks through120 s. Separate physical quantities and scales; no time shift or fitted amplitude adjustment.*

[Separate-clock comparison · PDF](figures/ff-bp-separate-clocks-v2.pdf) · [Uncut BP evidence](data/bp-all-frames-v2.csv)

## Agent-guided revision

Agent-guided review tests mechanism sensitivity, array geometry and source-dependent finite-fault alternatives. A changed result is adopted only within its demonstrated predictive and provenance limits.

> **Status**: The latest full-source T-weight test retains the original ZR tensor. Earlier ZRT-based FF alternatives are reported separately; no new final fault plane or calibrated BP trajectory is claimed.

### Layer 1: module self-check and regional context

**Data-driven T test.** Five T weights (0, 0.25, 0.5, 0.75, 1) were evaluated with source-researched physical-site folds and 300 fixed-source 10%-site-removal tests. Weight 1 slightly lowers pooled held-out Z/R L1 (0.618841 → 0.613630), but p95 rotation worsens from 12.22° to 23.21°. The combined gate therefore retains weight 0. This newer pooled score is distinct from the earlier equal-site 1.50% comparison.

**Identifiability.** Coverage has only 12/108 complete azimuth–distance–component cells. The weakest/strongest ZR singular-value ratio is 0.0747; T would supply about 88.5% of the weak-direction constraint. More T leverage therefore need not make the source more stable. A depth boundary, 21.31° source-fold spread and shared FM/FF stations also limit interpretation.

**Regional context.** Catalog and centroid depths are different quantities. Prior Aleutian geodetic context can motivate candidate geometries, but it does not determine this earthquake’s physical plane; a point-source mechanism and spatially diffuse BP peaks cannot replace near-field fault evidence.

**Executed improvement and its limit.** The expanded NA127 run has69 peaks in(50,120\] s, all above its noise threshold, with one dual-gate peak at56.92 s. The remaining late localization failures include weak relative response and competing broad peaks. Array-specific thresholds and shared alignment do not provide independent multi-direction confirmation. This campaign control must not be labelled the newest result of every prior Alaska branch.

![Figure 7](figures/fm_weight_search.png)

***Figure 7.** Saved full-source T-weight diagnostics. Left: source-researched held-out Z/R errors. Right: the 95th percentile of 300 fixed-source random site-removal rotations. These are conditional sensitivity tests, not confidence intervals. The selected weight is zero.*

![Actual campaign NA107→127 experiment, with identical display axes and0–120 s source-center window](figures/bp-B-na-expansion-geographic-time-distance-v2.png)

*Actual campaign NA107→127 experiment, with identical display axes and0–120 s source-center window. Dual-gate frames rise from0 to11; one lies at56.92 s. Membership and alignment both change; this is neither a pure added-station effect nor independent late-rupture confirmation.*

[Five weights and selected tensor](data/fm-weight-search.json) · [Coverage, leverage and flags](data/fm-quality.json)

North America: actual coverage and PSF controls

The original 107-site NA array has 459 above-noise frames but no dual-gate frame. Actual acquisition and complete re-alignment create a 127-site array with 11 dual-gate frames; the 97-site re-aligned intersection of the original array still has zero. Membership and alignment both changed, so this is not a pure added-station effect. Geographic south/north groups disagree, and idealized point-source controls show that the same localization threshold has geometry-dependent behavior. No independent event/path calibration or full migration validation follows.

[Coverage experiment results](data/bp-na-expanded-control.json) · [Actual BMFM point-source controls](data/bp-na-psf-control.json) · [Shared-station alignment changes](data/bp-na-alignment-changes.csv)

### Layer 2: published studies and human feedback

**Researcher feedback addressed in this revision.** On4 December2026 the researcher flagged missing parity with the Kamchatka/other large-event pages, shortened BP coverage and the lost nearby-swarm question. The comparison found existing evidence omitted from the page, a cross-module time mask, and incomplete branch/context handoff. The revised page restores geographic BP/FF views, actual FF waveform examples, the complete displayed BP window and the specific March–November question. This is a report/evidence correction, not a new inversion or final source-plane acceptance.

**Why the webpage also looked like a regression.** The earlier single-event poster chain used AU83/EU438/NA584 (1,105 records),0.5–1 Hz/10 s imaging and later physical-clock/prefix controls. The campaign uses AU69/EU380/NA107,0.5–2 Hz/10 s and a different noise/localization gate. The v1 page omitted the earlier chain; this was incomplete evidence handoff, not demonstrated rejection of those experiments. The restored v16 view below retains all displayed late peaks through120 s. Its basic QC is not measured noise significance. No branch is silently substituted or called superior from station count alone.

**What the prior Agent experiments learned.** At fixed EU438/NA584/AU83 inputs, raising the imaging band to1–2 Hz sharpened ideal point-source responses but reduced real-data median coherent fraction in all arrays; AU station-subset sensitivity worsened. The selected result remained0.5–1 Hz/10 s with a real negative-reference prefix. Eight-direction ideal moving-source tests recovered direction, while real migration remains unresolved. Only four independent10 s pre-P noise blocks were available, so no empirical noise-pass claim is made for this branch. Its previous0–40 s view was an analysis interval, not a rupture-stop estimate.

**Human-guided comparison.** The earlier same-site ZRT candidate uses 77 records, has Mw 7.409 and rotations 4.71°/4.65° to USGS/Quick GCMT. The earlier equal-site common-ZR prediction gain is only 1.50%, and the later weight test above rejects full T on stability. A more similar beachball alone does not justify replacing ZR. No event-specific peer-reviewed rupture study is established in the frozen evidence used here.

The four saved ZRT-derived FF runs cover both planes and seeds −7/−29, with scalar Mw about 7.404. Their engineering admission passes, while scientific release remains HELD. A direct check of consumed native files finds identical body/surface observation hashes and matching waveform metadata across all six runs, correcting the earlier report’s broad window-mismatch warning. Geometry, cell spacing and the moment prior still differ, so this is not a single-factor geometry or T-weight test. Seed variation is not a confidence interval.

**Recovered scientific lead.** A March sequence west of the November source was already documented by AEC on 11 March 2026. Its largest event is the 4 March M6.4 (us7000s211 / aka2026eleqqg). It precedes the 30 November UTC M7.4 by 270.38 days, approximately nine months. The USGS March selection shown here has 47 M≥4 events; this is a stated regional query, not a swarm-membership algorithm.

**Newly checked source disagreement.** For that same March M6.4, the USGS preferred origin is 52.3258°N, 176.3707°E, 10 km; the AK origin is 51.741°N, 175.829°E, 40 km. Horizontal separation is about 74.8 km; both depths are operator assigned. Epicentral distance to the frozen November origin is therefore about 81.6 or 90.9 km. These are catalogue epicentral distances, not distances between mapped ruptures.

**Permitted interpretation.** Regional block rotation is a viable hypothesis to test, not a demonstrated March-to-November causal chain. The two plotted windows have different magnitude thresholds and spatial selections; intervening months are not sampled. The 1965 megathrust and the 2026 strike-slip sequence must not be treated as the same rupture system.

![Figure 8](figures/mechanisms-zrt.webp)

***Figure 8.** The conditional ZRT full tensor and agency references. This is an alternative, not the retained automatic result.*

![Restored v16 poster branch: AU83/EU438/NA584,0](figures/bp-B2-poster-v16-geographic-time-distance-v2.png)

*Restored v16 poster branch: AU83/EU438/NA584,0.5–1 Hz/10 s, original native peaks and corrected retained-physical-mean clock. The0–120 s view is independent of FF duration; all653 native reference frames remain downloadable. Hollow color denotes archived basic QC only, not an empirical noise or scientific pass. Candidate axis57.84° is NE-positive and does not select a fault plane.*

![Conditional ZRT NP1/NP2 footprints from their own saved geometry; same slip scale as the automatic map](figures/conditional_ZRT_GEOGRAPHIC_FOOTPRINTS.png)

*Conditional ZRT NP1/NP2 footprints from their own saved geometry; same slip scale as the automatic map. No physical plane is selected.*

![Saved catalogue context with both origin solutions for the same March M6](figures/science_swarm_map_en.png)

*Saved catalogue context with both origin solutions for the same March M6.4. Teal: March M≥4 regional selection; orange: first-48-hour M≥2.5 space-time selection around November. The dashed connector marks origin disagreement, not migration. Counts and thresholds differ; no causal membership is inferred.*

![UTC magnitude–time views for the two frozen windows](figures/science_swarm_timeline_en.png)

*UTC magnitude–time views for the two frozen windows. The gap is not a monitored quiet interval; 270.38 days is elapsed time between the two largest marked events.*

[Conditional ZRT tensor and decision](data/fm-alternative-selection.json) · [Six-run comparison · CSV](data/ff-six-runs.csv) · [Full BP scan with ZRT example · PDF](data/bp-zrt-full-scan.pdf) · [Selections, distances and time definitions](data/context_metrics.json) · [All selected catalogue events](data/context_selected_events.csv) · [Attributed pre/post sources](data/context_sources.json) · [March M6.4 complete origin-product snapshot](data/us7000s211_detail_20261204.geojson) · [Regional context map · Chinese PDF](figures/science_swarm_map_zh.pdf) · [Sequence timeline · Chinese PDF](figures/science_swarm_timeline_zh.pdf) · [Repeated current catalogue query](data/march_catalogue_reverification.json) · [Verified poster/campaign branch lineage](data/version-lineage.json) · [All653 restored poster BP frames](data/bp-poster-v16-all-frames.csv)

Alternative station fits and both FF planes

![Figure 10](figures/CONDITIONAL_ZRT_TWO_PLANES_SLIP_STF.png)

***Figure 10.** Conditional ZRT NP1 and NP2 at seed −7. Shared slip scale within this figure; the two alternatives do not identify the physical plane. The other seed is retained in the six-run table.*

![Figure 11](figures/fm-zrt-stationfits.png)

***Figure 11.** Conditional ZRT native training waveforms at spatially selected sites; 36 sites / 77 records. This is a distinct input cohort from the 54-record retained ZR fit.*

[ZRT NP1 seed -7 model](data/ff/conditional_ZRT_NP1_seed-7/Solucion.txt) · [ZRT NP1 seed -29 model](data/ff/conditional_ZRT_NP1_seed-29/Solucion.txt) · [ZRT NP2 seed -7 model](data/ff/conditional_ZRT_NP2_seed-7/Solucion.txt) · [ZRT NP2 seed -29 model](data/ff/conditional_ZRT_NP2_seed-29/Solucion.txt) · [All ZRT FM training waveforms](data/fm-zrt-legacy_training_ALL_WAVEFORMS.pdf)

Earlier poster FF: a distinct conditional experiment

The earlier displayed NP1\_B60 model has Mw7.3275,153 records at54 sites and25×12 cells. Its experimental FM uses85 records at61 sites (Mw7.3245); it is not the campaign FM54/36 or FF149/52. The two FF cohorts share only39 sites. Original upstream permission was not passed and no scientific release was granted. The NE plane was displayed for directional exploration; its native waveform error is20.12% higher than the competing NP2\_B40, so it is not a uniquely preferred physical plane.

![Saved earlier NP1\_B60 slip/STF, on its original scales and source clock](figures/poster-v15-NP1-B60-slip-moment-rate.png)

*Saved earlier NP1\_B60 slip/STF, on its original scales and source clock. This is an earlier distinct model, not a seventh new campaign inversion.*

[Earlier native model](data/poster-v15-NP1-B60-Solucion.txt) · [Earlier153 waveform pairs](data/poster-v15-NP1-B60-all-waveforms.pdf)

## Near-field joint inversion

<span class="empty-mark" aria-hidden="true">—</span>

### Not yet available

No qualified event-matched GNSS, InSAR or near-field waveform dataset was admitted for a completed joint FF in this reporting branch. Direct near-field point-source FM and BP were not run. No improvement score or multi-subevent result is asserted; literature, BP peaks and other earthquake results cannot fill this slot.

## D · Scientific exploration

A specific pre-mainshock sequence has been restored to the scientific questions. Catalogue comparison and source verification are completed; relocation, stress transfer and causal tests remain proposed.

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

  - [Scientific presentation regression checks](data/scientific-presentation-check.json) / [Sequence context and origin uncertainty](data/context_metrics.json)
  - [Frozen agency snapshot](data/official-reference-snapshot.json) / [Primary FM and decision](data/fm-primary-selection.json)
  - [Current T-weight test](data/fm-weight-search.json) / [Current FM quality](data/fm-quality.json)
  - [All BP frames](data/bp-all-frames.csv) / [BP actual settings](data/bp-processing-summary.json)
  - [All FF models and constraints](data/ff-six-runs.json) / [All grouped fit metrics](data/ff-fit-groups.json)
  - [English Markdown](README.md) / [Chinese Markdown](README.zh-CN.md) / [English PDF](data/report-en.pdf) / [Chinese PDF](data/report-zh.pdf)
  - [Portable asset checksums](data/asset-manifest.json) / [Build and review checks](data/validation.json)

Data notes

All waveforms and native models are saved calculations. Two automatic-ZR and four conditional-ZRT runs are separate variants, not six independent earthquakes. All scientific releases remain HELD. Admission pass describes provenance/engineering checks, not physical acceptance. The independent earlier Alaska Mw≈7.32 full-GF experiment uses a different cohort/source and is not the retained result here. Figures use their original physical scales unless explicitly labelled otherwise. Rendering and link checks do not establish scientific validity.

Results snapshot: 2026-12-04 · Scientific presentation v2 · Event ID: us6000uee5
