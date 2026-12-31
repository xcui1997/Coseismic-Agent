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
        "en": "Abstract read. Twenty years of GPS: the New Guinea Highlands and the Papuan Peninsula are distinct blocks; the active boundary with the South Bismarck block lies north of Lae.",
        "zh": "已读摘要。二十年 GPS：新几内亚高地与巴布亚半岛为不同块体；与南俾斯麦块体的活动边界位于莱城以北。"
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
        "en": "Abstract read. A review of New Guinea tectonics; it states that the mantle structure beneath New Guinea still has to be resolved.",
        "zh": "已读摘要。新几内亚构造综述；指出其下地幔结构仍待查明。"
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
        "en": "Two groups of deep events were mapped: one flat near 100 km in the north, one at 125–175 km in the south [[abers1991]]. The mantle structure remains open [[baldwin2012]].",
        "zh": "已圈定两组较深地震：北侧约 100 km 处近水平的一组，南侧 125–175 km 的一组 [[abers1991]]。地幔结构仍未查明 [[baldwin2012]]。"
      },
      "finding": {
        "en": "The depth is not settled: 66 km (finite fault), 80 km (W phase) and 100 km (USGS). Our finite-fault grid is centred on the 73 km catalogue hypocentre, so it cannot decide this.",
        "zh": "深度未定：66 km（有限断层）、80 km（W-phase）、100 km（USGS）。有限断层网格以 73 km 的目录震源为中心，不能判定深度。"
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
        "en": "A depth known within 10 km separates H1 from H2; the position of the aftershocks relative to the slab edge separates H3. Not yet run.",
        "zh": "深度误差在 10 km 内即可区分 H1 与 H2；余震相对板片边缘的位置可区分 H3。尚未进行。"
      },
      "preSources": [
        "abers1991",
        "baldwin2012"
      ],
      "postSources": [
        "usgs_us7000aq3e"
      ]
    },
    {
      "id": "non-dc-source",
      "category": {
        "en": "Source complexity",
        "zh": "震源复杂性"
      },
      "title": {
        "en": "Does the 36 % non-double-couple part mean two faults?",
        "zh": "36% 的非双力偶成分是否意味着两条断层？"
      },
      "background": {
        "en": "Separate blocks meet here [[koulali2015]], so slip on more than one fault is plausible.",
        "zh": "不同块体在此交会 [[koulali2015]]，因此多条断层滑动是可能的。"
      },
      "finding": {
        "en": "The W-phase tensor has 36 % non-double-couple, but depth is uncertain and can cause this. One plane gives 1.2–1.9 m of slip, against 4.3 m in the USGS model. Our plane is unresolved, and M<sub>w</sub> 7.11 is 0.1 above USGS.",
        "zh": "W-phase 矩张量含 36% 非双力偶，但深度不确定也可造成这一结果。单一断层面给出 1.2–1.9 m 滑动，USGS 模型为 4.3 m。本分析节面未分辨，M<sub>w</sub> 7.11 比 USGS 高 0.1。"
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
        "en": "H2 predicts a non-double-couple part below about 15 % at the depth given by pP. H1 predicts two pulses with different polarity patterns; H3 a smooth change. Not yet run.",
        "zh": "H2 预测在 pP 给出的深度处非双力偶低于约 15%。H1 预测两个极性分布不同的脉冲；H3 预测平滑变化。尚未进行。"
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
