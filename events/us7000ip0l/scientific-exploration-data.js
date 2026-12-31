window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2022-11-11 10:48:46.710 UTC",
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
      "id": "christensen1988",
      "phase": "pre",
      "title": "Seismic coupling and outer rise earthquakes",
      "authors": "D. H. Christensen and L. J. Ruff",
      "journal": "Journal of Geophysical Research: Solid Earth, 93, 13421–13444",
      "date": "1988-11-10",
      "url": "https://doi.org/10.1029/jb093ib11p13421",
      "summary": {
        "en": "Original pp. 13421–13422: a worldwide survey of more than 200 outer-rise events links compressional events to strongly coupled regions; both tensional and compressional events appear there.",
        "zh": "原刊第 13421–13422 页：对 200 多次外缘隆起地震的全球调查将挤压型事件与强耦合区联系起来，强耦合区同时存在拉张和挤压型事件。"
      }
    },
    {
      "id": "harada2013",
      "phase": "pre",
      "title": "A deep outer-rise reverse-fault earthquake immediately triggered a shallow normal-fault earthquake: The 7 December 2012 off-Sanriku earthquake (Mw 7.3)",
      "authors": "T. Harada, S. Murotani and K. Satake",
      "journal": "Geophysical Research Letters, 40, 4214–4219",
      "date": "2013-08-22",
      "url": "https://doi.org/10.1002/grl.50808",
      "summary": {
        "en": "Full-text sections 2–4: for the separate 2012 off-Sanriku event, a reverse source at 56.1 km was followed 22 s later by a normal source at 6.1 km.",
        "zh": "正文第 2–4 节：另一场 2012 年三陆外海事件的逆断震源深 56.1 km，22 秒后出现深 6.1 km 的正断震源。"
      }
    },
    {
      "id": "prt2024",
      "phase": "post",
      "title": "Investigation of the Mw 7.3 earthquake in Tonga Islands, Pacific Ocean, 11 November 2022",
      "authors": "A. Pırtı, M. A. Yücel and R. Gürsel Hoşbaş",
      "journal": "Baltica, 59–65",
      "date": "2024-05-30",
      "url": "https://doi.org/10.5200/baltica.2024.1.6",
      "summary": {
        "en": "Full paper: same event and one TONG GNSS station. Event time is internally inconsistent by 12 hours; the 50 × 35 km model assumes west dip and its independent provenance is unclear.",
        "zh": "全文：同一事件与一个 TONG GNSS 台站。文中事件时间前后相差 12 小时；50 × 35 km 模型假设西倾，其是否为独立结果不明。"
      }
    },
    {
      "id": "usgs_us7000ip0l",
      "phase": "post",
      "title": "M 7.3 – 205 km ESE of Neiafu, Tonga: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2022-11-11",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000ip0l",
      "summary": {
        "en": "Product data read: Mww 7.3, 45.5 km; finite fault peak slip 1.56 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.3, 45.5 km；有限断层最大滑动 1.56 m。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "deep-compression",
      "category": {
        "en": "Outer-rise earthquakes",
        "zh": "外缘隆起地震"
      },
      "title": {
        "en": "Was this deep outer-rise thrust caused by plate bending or by a locked plate interface?",
        "zh": "这次外缘隆起深部逆断由板块弯曲引起，还是由闭锁的板块界面引起？"
      },
      "background": {
        "en": "A global outer-rise survey related compressional events to strongly coupled regions [[christensen1988]]. In the separate 2012 off-Sanriku case, a shallow normal-fault source followed the deep reverse source [[harada2013]].",
        "zh": "一项全球外缘隆起调查将挤压型事件与强耦合区域联系起来 [[christensen1988]]。在另一场 2012 年三陆外海事件中，深部逆断震源之后发生了浅部正断震源 [[harada2013]]。"
      },
      "finding": {
        "en": "The mechanism is reverse and the centroid is deep: 40–43 km in the finite fault and 50 km in the W-phase solution. That is compatible with either cause. The fault plane is not resolved.",
        "zh": "机制为逆断，矩心较深：有限断层为 40–43 km，W-phase 为 50 km。两种成因都相容。断层面未分辨。"
      },
      "approach": {
        "en": "Fix the depth with surface reflections at many stations, and collect mechanisms of smaller outer-rise earthquakes nearby, sorted by depth.",
        "zh": "用多台站的地表反射震相确定深度，并按深度整理附近较小外缘隆起地震的机制。"
      },
      "hypotheses": {
        "en": "H1 (bending): compression lies below a neutral depth and extension above it. H2 (coupling): compression reaches shallow depths too. H3: an old fault slipped under local stress.",
        "zh": "H1（弯曲）：中性深度以下为挤压，以上为拉张。H2（耦合）：挤压也延伸到浅部。H3：旧断层在局部应力下滑动。"
      },
      "test": {
        "en": "Estimate focal mechanisms versus depth, with catalog completeness and uncertainty, and compare bending and coupling stress models; neither mechanism alone uniquely diagnoses coupling.",
        "zh": "估计随深度变化的机制并考虑目录完整性及不确定度，再比较弯曲与耦合应力模型；单个机制不能唯一确定耦合。"
      },
      "preSources": [
        "christensen1988",
        "harada2013"
      ],
      "postSources": [
        "prt2024",
        "usgs_us7000ip0l"
      ],
      "researchHighlights": [
        {
          "sourceId": "prt2024",
          "finding": {
            "en": "Describes reverse faulting in the outer rise of the Pacific plate; the model size assumes a west-dipping plane.",
            "zh": "描述太平洋板块外缘隆起的逆断；模型尺寸以断面西倾为前提。"
          },
          "learning": {
            "en": "The model assumes west dip and its independent provenance is unclear; its reported dimensions do not resolve our fault plane.",
            "zh": "该模型假设西倾且是否独立不明；其尺度不能确定本分析的断层面。"
          }
        }
      ]
    },
    {
      "id": "late-subevent",
      "category": {
        "en": "Triggered second source",
        "zh": "触发的第二震源"
      },
      "title": {
        "en": "Did a shallow normal-faulting source follow the deep thrust, as off Sanriku in 2012?",
        "zh": "深部逆断之后是否像 2012 年三陆外海那样发生了浅部正断破裂？"
      },
      "background": {
        "en": "For the separate 2012 off-Sanriku earthquake, the second source began 22 s after the first; their estimated magnitudes were Mw 7.1 and 7.2 [[harada2013]].",
        "zh": "另一场 2012 年三陆外海地震的第二个震源在第一个之后 22 秒起始，估计震级分别为 Mw 7.1 和 7.2 [[harada2013]]。"
      },
      "finding": {
        "en": "The selected A model has Tmain 18.3 s and t95 50.0 s. An 18.3 s subfault-onset cap yields t95 18.2 s and data-misfit change +0.11% relative to the three-seed A-grid control mean. The deviatoric 2|ε| is 3.5%; a second source has not been tested.",
        "zh": "所选 A 模型的 Tmain 为 18.3 秒、t95 为 50.0 秒。18.3 秒子断层起始时间上限得到 t95 18.2 秒，相对三种子 A 网格对照均值的数据误差变化 +0.11%。偏张量 2|ε|为 3.5%；第二震源尚未检验。"
      },
      "approach": {
        "en": "Fit two point sources with free depth, delay and mechanism, and compare with one source over resampled stations.",
        "zh": "用深度、时差与机制均自由的两个点源拟合，并在重采样台站下与单源比较。"
      },
      "hypotheses": {
        "en": "H1: a shallow normal source followed. H2: a single deep source. H3: the late signal is water reverberation and surface reflections.",
        "zh": "H1：随后有浅部正断震源。H2：单一深部震源。H3：晚期信号为水层混响与地表反射。"
      },
      "test": {
        "en": "H1 predicts a stable, shallow, normal second source; H2 no gain; H3 a second source whose delay changes with distance. Not yet run.",
        "zh": "H1 预测稳定的浅部正断第二震源；H2 预测无改善；H3 预测第二震源的时差随震中距变化。尚未进行。"
      },
      "preSources": [
        "harada2013"
      ],
      "postSources": [
        "usgs_us7000ip0l"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
