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
        "en": "Our W-phase tensor has a non-double-couple part of 51 %, above the usual artefact range but below the level that proves a complex source. Its planes differ from the USGS solution by about 21°. The slip model assumes one plane and cannot answer the question.",
        "zh": "本分析的 W 震相矩张量非双力偶成分为 51%，高于通常的假象范围，但未达到足以证明复杂震源的水平。其节面与 USGS 解相差约 21°。滑动模型只设一个断层面，无法回答该问题。"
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
        "en": "H1 predicts a clear gain with two sources and P polarities that one mechanism cannot fit. H2 predicts that synthetic single-thrust data give a similar non-double-couple part. Not yet run.",
        "zh": "H1 预测双源明显改善拟合，且单一机制不能解释 P 波极性；H2 预测单一逆冲的合成数据也会给出相近的非双力偶成分。尚未进行。"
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
        "en": "The selected FF model has Tmain 35.9 s and t95 32.1 s with 1.3 m peak slip over about 50 km. Limiting rupture to 24 s raises the data misfit by 2 %, more than our rule allows. No back-projection frame is usable, so nothing independent confirms the late part.",
        "zh": "选定 FF 模型的 Tmain 为 35.9 秒、t95 为 32.1 秒，约 50 km 范围内最大滑动 1.3 m。把破裂限制在 24 秒，数据误差增加 2%，超过本规则允许值。没有可用的反投影帧，因此晚期部分缺乏独立证据。"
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
        "en": "H1 predicts that the late pulse stays after the deconvolution; H2 predicts that it disappears. Not yet run.",
        "zh": "H1 预测反褶积后晚期脉冲仍在；H2 预测其消失。尚未进行。"
      },
      "preSources": [
        "vidale1983",
        "ye2021"
      ],
      "postSources": [
        "usgs_us7000gymk"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
