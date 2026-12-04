# Chignik 2021: reusable lessons for event reports

These lessons come from the Mw 8.2 Chignik event report. They are a guide for subsequent events, not fixed parameter values for other earthquakes.

## Agent update

1. Keep two stages distinct. First assess the automatic solution against pre-event regional tectonics, the available mechanism and the inversion diagnostics. Then use event-specific publications and scientist feedback to propose and test additional changes. Record the observations, parameters, actual rerun and the trade-offs for each stage.
2. Compare the mechanism with reference solutions when available, using a stated rotation metric such as the Kagan angle. A missing reference does not prevent presenting the event's own mechanism. Compare candidate fault planes with independent regional interface geometry.
3. Inspect the slip distribution and all fault edges before changing the grid. An edge cell above a stated slip threshold can motivate an expansion, but the expanded model is not automatically better. Compare slip, waveforms and boundary occupancy; solver weights may also change.
4. For Chignik, compare the 180, 120 and 90 s limits on latest subfault **onset** using actual reruns. The 120 s model is the second-stage working choice: it balances a shorter tail, boundary occupancy and waveform fits. It does not improve every fit or every BP distance. A start-time limit is not the physical rupture end.

## BP, finite fault and duration

- Compare BP and finite-fault migration in a shared geographic and along-strike coordinate system, and report the direction and spatial discrepancies. BP high-frequency peaks and FF slip or moment rate are different observables; their time axes and spatial resolution also differ.
- Show BP peaks on the principal map only over the displayed working time range, and identify the range explicitly. Preserve the full late-time scans in the expandable diagnostic instead of suppressing above-noise peaks based only on competing spatial maxima.
- Define any displayed duration. In the Chignik Agent working model, 95% and 99% of the cumulative moment occur at 95.9 and 119.5 s; the report marks t99 ≈ 120 s. The joint GNSS model has its own t99 ≈ 127 s, which sets the display range of its map. Published source durations can use different data and definitions and should not be equated automatically.
- Contrast both direction and slip amplitude with published models. For example, Chignik's working-model peak slip is 3.69 m, whereas Ye et al. report approximately 12.9 m using different observations and constraints. Agreement in propagation direction does not imply agreement in slip amplitude.

## Late peaks and possible reflections

- Distinguish the strong FF secondary peak near 41 s from the weaker peak near 73 s. The later peak persists across the three tested timing constraints; do not delete it merely to match a prior duration.
- Test reflections with actual array geometry, early BP sources and predicted phase travel times. Report time and spatial compatibility, station scatter and an appropriate null comparison; overlapping BP windows are not independent observations. Compatible timing alone does not prove a reflected phase.
- Forward ablation can test whether a model component contributes to the waveform fit. In the Chignik 90 s sensitivity model, removing cells with onset ≥60 s worsened the P fit in the tested arrival-relative window for 63 of 67 traces. This is not a phase-isolation test and does not by itself establish the origin of the FF late peak. A phase-separated forward test would be needed for that question.

## Report and storage

- Default to English with an optional Chinese page. Use a concise principal result with a two-panel BP–FF map and STF comparison; put the detailed comparisons and diagnostic tests in collapsible sections. Label model variants, time definitions, and all externally sourced results.
- Keep the published HTML, shared assets, linked figures, downloadable model products, compact diagnostic summaries and the scripts/inputs needed to maintain the current report. Remove obsolete renderings, unused large PDFs, reproducible intermediate files and disposable Green functions when explicitly authorized; verify the retained links and report actual space recovered.

References: [Liu et al. (2022)](https://doi.org/10.1029/2021GL096004), [Ye et al. (2022)](https://doi.org/10.1029/2021JB023676), [Vera et al. (2024)](https://doi.org/10.1029/2023JB027260).
