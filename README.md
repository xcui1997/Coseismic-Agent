# Coseismic-Agent · Event atlas

Static site for earthquake rupture reports produced with Coseismic-Agent, served by GitHub Pages at
`https://xcui1997.github.io/Coseismic-Agent/`.

Each event report follows the same four steps:

| Step | Content |
|---|---|
| A · Automatic far-field | W-phase mechanism, back-projection, finite fault |
| B · Agent-guided | Self-check, tectonic context, published studies, human feedback |
| C · Joint inversion | GNSS / InSAR with teleseismic data |
| D · Scientific exploration | Testable questions for the event |

## Layout

```
index.html, index-zh.html   event atlas (English / Chinese)
assets/                     CSS and JS shared by all event pages
events/events.json          list of events; "report" is set when a report is published
events/<event_id>/          one report: index.html, index-zh.html, figures/, data/
```

Each event page links only the figures and data files it displays. New events are added as further `events/<event_id>/`
folders and listed in `events/events.json` and the atlas pages.
