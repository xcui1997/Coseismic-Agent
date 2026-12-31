window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2025-07-28 22:10:35.109 UTC",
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
      "id": "meckel2003",
      "phase": "pre",
      "title": "Underthrusting at the Hjort Trench, Australian-Pacific plate boundary: Incipient subduction?",
      "authors": "T. A. Meckel, M. F. Coffin, S. Mosher, P. Symonds, G. Bernardel and P. Mann",
      "journal": "Geochemistry, Geophysics, Geosystems, 4, 2002GC000498",
      "date": "2003-12-06",
      "url": "https://doi.org/10.1029/2002gc000498",
      "summary": {
        "en": "Abstract read. About 50 km of underthrusting at the Hjort Trench; thrusting on the décollement south of 57.5°S; no support for a slab below about 20 km.",
        "zh": "已读摘要。约特海沟的俯冲量约 50 km；57.5°S 以南滑脱面为逆冲；不支持约 20 km 以下存在板片。"
      }
    },
    {
      "id": "frohlich1997",
      "phase": "pre",
      "title": "Constraints on Macquarie Ridge tectonics provided by Harvard focal mechanisms and teleseismic earthquake locations",
      "authors": "C. Frohlich, M. F. Coffin, C. Massell, P. Mann, C. L. Schuur, S. D. Davis, T. Jones and G. Karner",
      "journal": "Journal of Geophysical Research: Solid Earth, 102, 5029–5041",
      "date": "1997-03-10",
      "url": "https://doi.org/10.1029/96jb03408",
      "summary": {
        "en": "Abstract read. The better-determined mechanisms along most of the Macquarie Ridge Complex are strike-slip.",
        "zh": "已读摘要。麦夸里海岭复合体大部分地段较可靠的机制解为走滑。"
      }
    },
    {
      "id": "das1993",
      "phase": "pre",
      "title": "The Macquarie Ridge earthquake of 1989",
      "authors": "S. Das",
      "journal": "Geophysical Journal International, 115, 778–798",
      "date": "1993-12",
      "url": "https://doi.org/10.1111/j.1365-246x.1993.tb01492.x",
      "summary": {
        "en": "Abstract read. The 1989 M<sub>w</sub> 8.2 earthquake was mainly strike-slip on a vertical fault and reactivated an old fracture zone.",
        "zh": "已读摘要。1989 年 M<sub>w</sub> 8.2 地震主要为直立断层上的走滑，并使一条古老破碎带重新活动。"
      }
    },
    {
      "id": "usgs_us6000qvsf",
      "phase": "post",
      "title": "M 7.0 – Macquarie Island region: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2025-07-28",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us6000qvsf",
      "summary": {
        "en": "Product data read: Mww 7.0, 30.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 30.5 km。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "incipient-subduction",
      "category": {
        "en": "Subduction initiation",
        "zh": "俯冲起始"
      },
      "title": {
        "en": "Does this thrust earthquake show underthrusting below 20 km at the Hjort Trench?",
        "zh": "这次逆冲地震是否表明约特海沟的俯冲已深于 20 km？"
      },
      "background": {
        "en": "Before the event, about 50 km of underthrusting was inferred, but no slab was supported below about 20 km [[meckel2003]]. Most mechanisms along the ridge were strike-slip [[frohlich1997]].",
        "zh": "震前推断俯冲量约 50 km，但不支持约 20 km 以下存在板片 [[meckel2003]]。海岭沿线的机制解大多为走滑 [[frohlich1997]]。"
      },
      "finding": {
        "en": "We find a thrust mechanism that agrees with the USGS planes (mean difference 6°). Our centroid depths are 21–26 km; USGS gives 30.5 km. The two planes fit equally well (gap 0.51%, noise 5.27%). The kept model uses the west-dipping plane (172/45), whereas underthrusting of the Australian plate would need the east-dipping one.",
        "zh": "我们得到逆冲机制，与 USGS 节面一致（平均相差 6°）。我们的质心深度为 21–26 km，USGS 为 30.5 km。两个节面拟合同样好（差距 0.51%，噪声 5.27%）。保留的模型采用向西倾的节面（172/45），而澳大利亚板块俯冲应对应向东倾的节面。"
      },
      "approach": {
        "en": "Relocate the mainshock and aftershocks with depth phases and combine them with the published seismic reflection profiles.",
        "zh": "用深度震相重定位主震与余震，并与已发表的反射地震剖面结合。"
      },
      "hypotheses": {
        "en": "H1: slip on an east-dipping plate boundary that now extends below 20 km. H2: slip on a west-dipping or other fault inside deforming oceanic lithosphere.",
        "zh": "H1：滑动发生在已延伸至 20 km 以下的向东倾板块边界。H2：滑动发生在变形的大洋岩石圈内部的西倾断层或其他断层。"
      },
      "test": {
        "en": "H1 predicts aftershocks that deepen eastward from the trench; H2 predicts westward deepening or a steep cloud. Not yet run.",
        "zh": "H1 预测余震自海沟向东变深；H2 预测向西变深或呈陡立团状。尚未进行。"
      },
      "preSources": [
        "meckel2003",
        "frohlich1997",
        "das1993"
      ],
      "postSources": [
        "usgs_us6000qvsf"
      ]
    },
    {
      "id": "long-duration",
      "category": {
        "en": "Rupture process",
        "zh": "破裂过程"
      },
      "title": {
        "en": "Why did this M 7.0 rupture last more than 30 s?",
        "zh": "为什么这次 7.0 级破裂持续超过 30 秒？"
      },
      "background": {
        "en": "The 1989 earthquake farther north also moved an old fracture zone [[das1993]]. Young plate boundaries may break several faults in one event.",
        "zh": "更北的 1989 年地震曾使一条古老破碎带重新活动 [[das1993]]。年轻的板块边界可能在一次地震中破裂多条断层。"
      },
      "finding": {
        "en": "The moment rate has several pulses; the selected model has Tmain 37.8 s and t95 35.0 s. Limiting the source to 17.5 s or 26 s raises the data misfit by 4.7% and 2.2%. All speed caps from 2 to 5 km/s fit within the noise, so a slow rupture cannot be separated from several sub-events. No back-projection frame is usable.",
        "zh": "矩率有多个脉冲；选定模型的 Tmain 为 37.8 秒、t95 为 35.0 秒。把震源限制在 17.5 秒或 26 秒内，数据误差分别增加 4.7% 与 2.2%。2–5 km/s 的速度上限拟合差异都在噪声内，因此无法区分慢破裂与多个子事件。没有可用的反投影帧。"
      },
      "approach": {
        "en": "Fit the P and SH waves with several point sources whose times, places and mechanisms are free.",
        "zh": "用时间、位置与机制均可变的多个点源拟合 P 波与 SH 波。"
      },
      "hypotheses": {
        "en": "H1: one slow, continuous rupture. H2: separate sub-events on more than one fault.",
        "zh": "H1：单一、缓慢而连续的破裂。H2：多条断层上的独立子事件。"
      },
      "test": {
        "en": "H2 predicts sub-events with different mechanisms or places beyond their errors; H1 predicts one mechanism and steady migration. Not yet run.",
        "zh": "H2 预测子事件的机制或位置差异超过误差；H1 预测机制单一且稳定迁移。尚未进行。"
      },
      "preSources": [
        "das1993"
      ],
      "postSources": [
        "usgs_us6000qvsf"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
