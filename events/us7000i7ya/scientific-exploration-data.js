window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2022-09-14 11:04:06.558 UTC",
  "intro": {
    "en": "Each question starts from pre-event context. Tests are proposals unless stated.",
    "zh": "每个问题从震前背景出发。除注明外，检验均为拟议。"
  },
  "reviewNote": {
    "en": "Research questions · not scored",
    "zh": "科学问题 · 未评分"
  },
  "criteria": [],
  "sources": [
    {
      "id": "pascal1978",
      "phase": "pre",
      "title": "Precise relocations of earthquakes and seismotectonics of the New Hebrides Island Arc",
      "authors": "G. Pascal, B. L. Isacks, M. Barazangi and J. Dubois",
      "journal": "Journal of Geophysical Research: Solid Earth, 83, 4957–4973",
      "date": "1978-10-10",
      "url": "https://doi.org/10.1029/jb083ib10p04957",
      "summary": {
        "en": "Abstract read. The intermediate-depth seismic zone dips about 70° and is about 20 km thick along at least 700 km; the central arc, where the d’Entrecasteaux fracture zone subducts, has a gentler shallow zone and a seismic gap at 50–120 km.",
        "zh": "已读摘要。中深地震带倾角约 70°、厚约 20 km，至少延续 700 km；当特尔卡斯托破裂带俯冲处的中段弧浅部倾角较缓，并在 50–120 km 深处有地震空缺。"
      }
    },
    {
      "id": "baillard2018",
      "phase": "pre",
      "title": "Tracking subducted ridges through intermediate-depth seismicity in the Vanuatu subduction zone",
      "authors": "C. Baillard, W. C. Crawford, V. Ballu, B. Pelletier and E. Garaebiti",
      "journal": "Geology, 46, 767–770",
      "date": "2018-07-19",
      "url": "https://doi.org/10.1130/g45010.1",
      "summary": {
        "en": "Publisher abstract: the central Vanuatu seismic alignment is interpreted as a subducted ridge trace; a southern alignment may reflect another past ridge. Enhanced hydration is proposed rather than directly measured for this earthquake.",
        "zh": "出版社摘要：瓦努阿图中段线状地震被解释为俯冲海岭痕迹；南部线状地震可能反映另一条古海岭。水化增强是提出的解释，而非本次地震的直接测量。"
      }
    },
    {
      "id": "warren2010",
      "phase": "pre",
      "title": "Measurement of differential rupture duration as constraints on the source finiteness of deep-focus earthquakes: 2. Synthetic tests to estimate errors in rupture vectors and their effect on fault plane identification",
      "authors": "L. M. Warren",
      "journal": "Journal of Geophysical Research: Solid Earth, 115",
      "date": "2010-09",
      "url": "https://doi.org/10.1029/2009jb007071",
      "summary": {
        "en": "Reproduced abstract: 120 synthetic deep earthquakes vary source, noise and station geometry to evaluate fault-plane resolution; earlier 100–300 km subhorizontal results refer to selected Tonga and Middle America events.",
        "zh": "可读摘要：120 个合成深震改变震源、噪声和台站几何以评估断层面分辨率；此前 100–300 km 的近水平结果仅对应选定汤加和中美洲地震。"
      }
    },
    {
      "id": "usgs_us7000i7ya",
      "phase": "post",
      "title": "M 7.0 – 209 km SSE of Isangel, Vanuatu: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2022-09-14",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000i7ya",
      "summary": {
        "en": "Product data read: Mww 7.0, 150.5 km; finite fault peak slip 1.39 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 150.5 km；有限断层最大滑动 1.39 m。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "intraslab-plane",
      "category": {
        "en": "Intraslab fault plane",
        "zh": "板内断层面"
      },
      "title": {
        "en": "Which plane broke: the steep east–west one or the gentle one?",
        "zh": "破裂的是陡倾的东西向节面，还是缓倾节面？"
      },
      "background": {
        "en": "Tests on 120 synthetic deep earthquakes suggest that station coverage controls how well rupture direction and fault plane are resolved [[warren2010]].",
        "zh": "对 120 个合成深震的检验表明，台站覆盖对破裂方向和断层面的分辨能力很重要 [[warren2010]]。"
      },
      "finding": {
        "en": "Our selected FF uses the steep plane (275°/81°); three-seed comparison leaves the alternative unresolved. Ten historical, strictly selected AU BP frames lie within 12 km of slip, but they do not establish the full rupture extent.",
        "zh": "所选 FF 使用陡面（275°/81°），三种子比较未分辨另一节面。历史严格筛选的 10 个 AU BP 帧距滑动区不超过 12 km，但不能确定完整破裂范围。"
      },
      "approach": {
        "en": "Measure the P-pulse duration at all distances and azimuths, and compare it with synthetic pulses for both planes.",
        "zh": "测量各距离与方位的 P 脉冲持续时间，并与两个节面的合成脉冲比较。"
      },
      "hypotheses": {
        "en": "H1: rupture on the steep plane across the slab. H2: rupture on the gentle plane. H3: a source too compact to tell.",
        "zh": "H1：沿横切板片的陡面破裂。H2：沿缓倾面破裂。H3：震源过于紧凑，无法区分。"
      },
      "test": {
        "en": "Forward-model both planes at the actual station take-off angles and azimuths; compare pulse-duration patterns while testing attenuation, noise and station-coverage sensitivity. Not yet run.",
        "zh": "按实际台站离源角和方位正演两个节面，比较脉冲时长分布，并检验衰减、噪声和台站覆盖的影响；尚未运行。"
      },
      "preSources": [
        "warren2010",
        "pascal1978"
      ],
      "postSources": [
        "usgs_us7000i7ya"
      ]
    },
    {
      "id": "depth-in-slab",
      "category": {
        "en": "Depth in the slab",
        "zh": "板片内深度"
      },
      "title": {
        "en": "Did the earthquake start in the upper or the lower part of the slab?",
        "zh": "地震发生在板片上部还是下部？"
      },
      "background": {
        "en": "Regional relocations describe a narrow intermediate-depth seismic zone in parts of the New Hebrides arc [[pascal1978]]; local slab geometry and its uncertainty matter for this event.",
        "zh": "区域重定位研究表明，新赫布里底群岛弧部分地区存在较窄的中深地震带 [[pascal1978]]；判定本事件位置需要当地板片几何及其不确定度。"
      },
      "finding": {
        "en": "The selected FF moment centroid is 131.7 km; W-phase gives 110 km and USGS Mww gives 150.5 km. These use different data and source descriptions; their spread is not a confidence interval.",
        "zh": "所选 FF 矩心深 131.7 km，W-phase 为 110 km，USGS Mww 为 150.5 km；它们使用不同数据和震源表示，其差异不是置信区间。"
      },
      "approach": {
        "en": "Pick pP and sP at many stations and relocate the event together with nearby earthquakes.",
        "zh": "在多个台站拾取 pP 与 sP，并与附近地震一起重定位。"
      },
      "hypotheses": {
        "en": "H1: near the top of the slab, in hydrated crust or uppermost mantle. H2: in the slab interior.",
        "zh": "H1：靠近板片顶部，位于水化地壳或最上部地幔。H2：位于板片内部。"
      },
      "test": {
        "en": "Relocate the event and surrounding seismicity, model depth phases, then compare with a local slab model while propagating location and interface uncertainty. Not yet run.",
        "zh": "联合重定位本震与周边地震、正演深度震相，并与当地板片模型比较，同时考虑定位和界面不确定度；尚未运行。"
      },
      "preSources": [
        "pascal1978",
        "baillard2018"
      ],
      "postSources": [
        "usgs_us7000i7ya"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
