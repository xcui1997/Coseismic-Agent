window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2020-07-17 02:50:22.178 UTC",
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
      "id": "abers1991",
      "phase": "pre",
      "title": "Deep structure of an arc‐continent collision: Earthquake relocation and inversion for upper mantle P and S wave velocities beneath Papua New Guinea",
      "authors": "G. A. Abers and S. W. Roecker",
      "journal": "Journal of Geophysical Research: Solid Earth, 96, 6379–6401",
      "date": "1991-04-10",
      "url": "https://doi.org/10.1029/91jb00145",
      "summary": {
        "en": "Abstract read. Relocated earthquakes, 1967–1984: a steep zone flattens near 100 km beneath the Finisterre–Huon ranges; a separate line of events at 125–175 km lies beneath the Papuan Peninsula.",
        "zh": "已读摘要。1967–1984 年重定位地震：陡倾地震带在菲尼斯特雷—休恩山脉之下约 100 km 处变平；巴布亚半岛之下另有一列 125–175 km 深的地震。"
      }
    },
    {
      "id": "koulali2015",
      "phase": "pre",
      "title": "New Insights into the present-day kinematics of the central and western Papua New Guinea from GPS",
      "authors": "A. Koulali, P. Tregoning, S. McClusky, R. Stanaway, L. Wallace and G. Lister",
      "journal": "Geophysical Journal International, 202, 993–1004",
      "date": "2015-06-15",
      "url": "https://doi.org/10.1093/gji/ggv200",
      "summary": {
        "en": "Original GPS and block-model analysis: 1993–2014 velocities support separate Highlands and Papuan Peninsula blocks, with their proposed boundary in the Aure fold-and-thrust belt.",
        "zh": "原文 GPS 与块体模型分析：1993–2014 年速度支持高地和巴布亚半岛为不同块体，其拟议边界位于 Aure 褶皱逆冲带。"
      }
    },
    {
      "id": "baldwin2012",
      "phase": "pre",
      "title": "Tectonics of the New Guinea Region",
      "authors": "S. L. Baldwin, P. G. Fitzgerald and L. E. Webb",
      "journal": "Annual Review of Earth and Planetary Sciences, 40, 495–520",
      "date": "2012-05-30",
      "url": "https://doi.org/10.1146/annurev-earth-040809-152540",
      "summary": {
        "en": "Original review pp. 503–505 and 512: relocated seismicity and velocities indicate a north-dipping slab beneath Finisterre to about 250 km, continuing toward New Britain; its full three-dimensional evolution and mantle connections remain debated.",
        "zh": "原文综述第 503–505、512 页：重定位地震与速度显示 Finisterre 下方北倾板片延伸至约 250 km，并向新不列颠延续；其完整三维演化及地幔联系仍有争议。"
      }
    },
    {
      "id": "usgs_us7000aq3e",
      "phase": "post",
      "title": "M 7.0 – 114 km NNW of Popondetta, Papua New Guinea: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2020-07-17",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000aq3e",
      "summary": {
        "en": "Product data read: Mww 7.0, 100.5 km; finite fault peak slip 4.31 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 100.5 km；有限断层最大滑动 4.31 m。仅作对照。"
      }
    },
    {
      "id": "geoscope2020png",
      "phase": "post",
      "title": "Eastern New Guinea, Papua New Guinea, 17 July 2020: SCARDEC solution",
      "authors": "GEOSCOPE / IPGP",
      "journal": "SCARDEC event page",
      "date": "2020-07-17",
      "url": "https://geoscope.ipgp.fr/index.php/en/catalog/earthquake-description?seis=us7000aq3e",
      "summary": {
        "en": "Same-event teleseismic SCARDEC solution, Mw 7.1, depth 77 km.",
        "zh": "同事件远震 SCARDEC 解，Mw 7.1、深度 77 km。"
      }
    }
  ],
  "questions": [
    {
      "id": "which-depth",
      "category": {
        "en": "Slab geometry",
        "zh": "板片几何"
      },
      "title": {
        "en": "Is this earthquake in the flat Finisterre–Huon slab or in a separate body?",
        "zh": "本次地震位于菲尼斯特雷—休恩平缓板片内，还是另一块体内？"
      },
      "background": {
        "en": "The regional model maps one seismic zone that flattens near 100 km beneath Finisterre–Huon and another group at 125–175 km below the Papuan Peninsula [[abers1991]]. Detailed three-dimensional slab geometry and evolution remain debated [[baldwin2012]].",
        "zh": "区域模型显示 Finisterre–Huon 下方一条地震带在约 100 km 处变平，巴布亚半岛下另有一组 125–175 km 深的地震 [[abers1991]]。板片详细三维几何及演化仍有争议 [[baldwin2012]]。"
      },
      "finding": {
        "en": "The FF moment centroid is 65.9 km, W-phase point centroid 80 km and USGS Mww centroid 100.5 km; the FF grid is centred on the 73 km catalogue hypocentre. Different source definitions and grid constraints matter.",
        "zh": "FF 矩心为 65.9 km、W-phase 点源矩心 80 km、USGS Mww 矩心 100.5 km；FF 网格以目录震源 73 km 为中心。震源定义及网格约束有所不同。"
      },
      "approach": {
        "en": "Read pP and sP at many distances and relocate the event with its aftershocks.",
        "zh": "在多个震中距读取 pP 与 sP，并与余震一起重定位。"
      },
      "hypotheses": {
        "en": "H1: the southern edge of the flat slab, near 100 km. H2: a shallower body at 60–80 km. H3: the lithosphere beneath the Papuan Peninsula.",
        "zh": "H1：平缓板片南缘，约 100 km。H2：60–80 km 的较浅块体。H3：巴布亚半岛之下的岩石圈。"
      },
      "test": {
        "en": "Fit depth phases and relocate the event with alternative velocity models, then compare full three-dimensional uncertainty with proposed slab geometries; depth precision alone does not establish membership.",
        "zh": "采用不同速度模型拟合深度震相并重定位，比较完整三维不确定范围与可能的板片几何；单靠深度精度不能确定板片归属。"
      },
      "preSources": [
        "abers1991",
        "baldwin2012"
      ],
      "postSources": [
        "usgs_us7000aq3e",
        "geoscope2020png"
      ]
    },
    {
      "id": "non-dc-source",
      "category": {
        "en": "Source complexity",
        "zh": "震源复杂性"
      },
      "title": {
        "en": "Does deviatoric 2|ε| of 36% reflect two faults?",
        "zh": "偏张量 2|ε| 为 36% 是否反映两条断层？"
      },
      "background": {
        "en": "Regional GPS block models infer distinct Highlands and Papuan Peninsula motion [[koulali2015]]. Multiple source mechanisms are a hypothesis for this event.",
        "zh": "区域 GPS 块体模型推断高地与巴布亚半岛运动不同 [[koulali2015]]；本事件存在多个震源机制仍是假设。"
      },
      "finding": {
        "en": "The W-phase deviatoric 2|ε| is 36%; its sensitivity to the uncertain depth needs testing. One plane gives 1.2–1.9 m of slip, against 4.3 m in the USGS model. Our plane is unresolved, and M<sub>w</sub> 7.11 is 0.1 above USGS.",
        "zh": "W-phase 偏张量 2|ε| 为 36%；需检验其对不确定深度的敏感性。单一断层面给出 1.2–1.9 m 滑动，USGS 模型为 4.3 m。本分析节面未分辨，M<sub>w</sub> 7.11 比 USGS 高 0.1。"
      },
      "approach": {
        "en": "Repeat the tensor inversion over depth, then fit two subevents.",
        "zh": "在不同深度重复矩张量反演，再拟合两个子事件。"
      },
      "hypotheses": {
        "en": "H1: two subevents with different mechanisms. H2: an artefact of wrong depth or structure. H3: one fault with curved or changing slip.",
        "zh": "H1：两个机制不同的子事件。H2：深度或结构错误造成的假象。H3：单一断层，几何弯曲或滑动变化。"
      },
      "test": {
        "en": "Compare depth-scanned single-source and multiple-source fits on held-out waveforms and quantify sensitivity to velocity structure; a fixed non-double-couple cutoff alone cannot select a cause.",
        "zh": "在留出波形上比较深度扫描的单源与多源拟合，量化对速度结构的敏感性；固定非双力偶阈值本身不能确定成因。"
      },
      "preSources": [
        "koulali2015",
        "abers1991"
      ],
      "postSources": [
        "usgs_us7000aq3e"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
