window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2022-03-31 05:44:01.146 UTC",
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
      "id": "ye2021",
      "phase": "pre",
      "title": "Shallow Megathrust Rupture during the 10 February 2021 Mw 7.7 Southeast Loyalty Islands Earthquake Sequence",
      "authors": "L. Ye, W. Gong, T. Lay, H. Kanamori and X. Chen",
      "journal": "The Seismic Record, 1, 154–163",
      "date": "2021-10-01",
      "url": "https://doi.org/10.1785/0320210035",
      "summary": {
        "en": "Abstract read. The 2021 Mw 7.7 thrust earthquake ruptured the megathrust at 10–25 km depth in the strong bend of the plate boundary; paired thrust and normal-faulting sequences have repeatedly occurred to the west.",
        "zh": "已读摘要。2021 年 Mw 7.7 逆冲地震在板块边界急弯处 10–25 km 深度破裂了俯冲界面；其西侧多次发生逆冲与正断层成对的地震序列。"
      }
    },
    {
      "id": "vidale1983",
      "phase": "pre",
      "title": "The October 1980 earthquake sequence near the New Hebrides",
      "authors": "J. Vidale and H. Kanamori",
      "journal": "Geophysical Research Letters, 10, 1137–1140",
      "date": "1983-12",
      "url": "https://doi.org/10.1029/gl010i012p01137",
      "summary": {
        "en": "Abstract read. Four Ms 6.5–7.2 earthquakes near the Loyalty Islands were almost pure thrust on a plane dipping about 20° east; the largest had a body-wave source time of 11 s.",
        "zh": "已读摘要。洛亚蒂群岛附近四次 Ms 6.5–7.2 地震几乎为纯逆冲，断层面向东倾约 20°；最大一次的体波震源时间为 11 秒。"
      }
    },
    {
      "id": "adamova2013",
      "phase": "pre",
      "title": "Disputable Non-Double-Couple Mechanisms of Several Strong Earthquakes: Second-Degree Moment Approach",
      "authors": "P. Adamová and J. Šílený",
      "journal": "Bulletin of the Seismological Society of America, 103, 2836–2849",
      "date": "2013-09-30",
      "url": "https://doi.org/10.1785/0120130014",
      "summary": {
        "en": "Abstract read. Neglecting the finite extent of the source can create spurious non-double-couple parts; second-degree moments reduced them for most of five regional events.",
        "zh": "已读摘要。忽略震源的有限尺度会产生虚假的非双力偶成分；用二阶矩修正后，五次区域地震中的大多数该成分明显减小。"
      }
    },
    {
      "id": "usgs_us7000gymk",
      "phase": "post",
      "title": "M 7.0 – southeast of the Loyalty Islands: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2022-03-31",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000gymk",
      "summary": {
        "en": "Product data read: Mww 7.0, 15.5 km; finite fault peak slip 0.84 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 15.5 km；有限断层最大滑动 0.84 m。仅作对照。"
      }
    },
    {
      "id": "geoscope2022loyalty",
      "phase": "post",
      "title": "Southeast of Loyalty Islands, 31 March 2022: SCARDEC solution",
      "authors": "GEOSCOPE / IPGP",
      "journal": "SCARDEC event page",
      "date": "2022-03-31",
      "url": "https://geoscope.ipgp.fr/index.php/en/catalog/earthquake-description?seis=us7000gymk",
      "summary": {
        "en": "Same-event body-wave solution: Mw 7.1, depth 23 km.",
        "zh": "同事件体波解：Mw 7.1、深度 23 km。"
      }
    }
  ],
  "questions": [
    {
      "id": "non-double-couple",
      "category": {
        "en": "Source complexity",
        "zh": "震源复杂性"
      },
      "title": {
        "en": "Does the large non-double-couple part show two faults, or only a poorly resolved mechanism?",
        "zh": "较大的非双力偶成分表示两条断层，还是机制分辨不佳？"
      },
      "background": {
        "en": "Thrust and normal-faulting earthquakes occur side by side in this region [[ye2021]]. Elsewhere, neglecting the size of the source has produced false non-double-couple parts [[adamova2013]].",
        "zh": "该区逆冲与正断层地震相伴发生 [[ye2021]]。在其他地区，忽略震源尺度曾产生虚假的非双力偶成分 [[adamova2013]]。"
      },
      "finding": {
        "en": "Our W-phase tensor has a 51% non-double-couple component. The finite-fault model uses one plane; source extent, depth and model assumptions must be tested before interpreting that fraction.",
        "zh": "本分析 W-phase 矩张量的非双力偶成分为 51%。有限断层模型只使用一个节面；解释该比例前需检验震源尺度、深度及模型假设。"
      },
      "approach": {
        "en": "Invert the same records for two point sources with free mechanisms and times, and compare with one source under the same noise.",
        "zh": "用同一批记录反演两个机制与时间均自由的点源，并在相同噪声下与单点源比较。"
      },
      "hypotheses": {
        "en": "H1: a thrust and a second fault with a different mechanism broke together. H2: one thrust, with a false part from source size or the shallow depth.",
        "zh": "H1：一次逆冲与另一条机制不同的断层共同破裂。H2：单一逆冲，虚假成分来自震源尺度或浅源效应。"
      },
      "test": {
        "en": "Use realistic single-source synthetics to estimate the distribution of apparent non-double-couple fractions, and compare single- and multiple-source fits on held-out waveforms.",
        "zh": "利用真实台站条件下的单源合成数据估计表观非双力偶比例分布，并在留出波形上比较单源与多源拟合。"
      },
      "preSources": [
        "ye2021",
        "adamova2013"
      ],
      "postSources": [
        "usgs_us7000gymk"
      ]
    },
    {
      "id": "long-duration",
      "category": {
        "en": "Duration",
        "zh": "持续时间"
      },
      "title": {
        "en": "Is the 36 s duration real for a magnitude 7.0 thrust earthquake?",
        "zh": "对 7.0 级逆冲地震，36 秒的持续时间是否真实？"
      },
      "background": {
        "en": "The largest 1980 earthquake near the Loyalty Islands (M<sub>s</sub> 7.2) had a body-wave source time of 11 s [[vidale1983]]. The M<sub>w</sub> 7.7 event of 2021 lasted about 50 s [[ye2021]].",
        "zh": "1980 年洛亚蒂群岛附近最大地震（M<sub>s</sub> 7.2）的体波震源时间为 11 秒 [[vidale1983]]；2021 年 M<sub>w</sub> 7.7 地震持续约 50 秒 [[ye2021]]。"
      },
      "finding": {
        "en": "The selected FF has Tmain 35.9 s, t95 32.1 s and peak slip 1.3 m. An A-grid onset cap of 24.1 s gives t95 22.5 s and raises data misfit by 2.03%.",
        "zh": "所选 FF 的 Tmain 为 35.9 秒、t95 为 32.1 秒，峰值滑动 1.3 m。A 网格 24.1 秒起始时间上限得到 t95 22.5 秒，数据误差增加 2.03%。"
      },
      "approach": {
        "en": "Use a nearby smaller earthquake as an empirical Green’s function to remove water-layer and path effects.",
        "zh": "用附近较小地震作经验格林函数，去除水层与路径效应。"
      },
      "hypotheses": {
        "en": "H1: a slow or extended rupture of more than 30 s. H2: a source of about 10–20 s followed by water reverberations.",
        "zh": "H1：持续超过 30 秒的缓慢或延展破裂。H2：约 10–20 秒的震源，其后为水层混响。"
      },
      "test": {
        "en": "Compare empirical-Green-function and modeled-water-layer results across several reference events and stations; quantify whether the late pulse persists relative to noise and uncertainty.",
        "zh": "比较多个参考事件和台站的经验格林函数与水层模拟结果，量化晚期脉冲相对噪声及不确定度是否保留。"
      },
      "preSources": [
        "vidale1983",
        "ye2021"
      ],
      "postSources": [
        "usgs_us7000gymk",
        "geoscope2022loyalty"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
