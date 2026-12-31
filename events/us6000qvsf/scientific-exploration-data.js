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
        "en": "Original sections 2–6: Hjort gravity and seismicity suggest ~50 km or less underthrusting without a resolved deep east-dipping slab; several better-constrained earthquakes reach ~39 km with depth uncertainty.",
        "zh": "原文第 2–6 节：Hjort 重力与地震活动提示约 50 km 或更少的底冲，未分辨出深部东倾板片；数个约束较好的地震深达约 39 km，深度仍有不确定度。"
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
    },
    {
      "id": "geoscope2025macquarie",
      "phase": "post",
      "title": "Macquarie Island region, 28 July 2025: SCARDEC solution",
      "authors": "GEOSCOPE / IPGP",
      "journal": "SCARDEC event page",
      "date": "2025-07-28",
      "url": "https://geoscope.ipgp.fr/index.php/en/catalog/earthquake-description?seis=us6000qvsf",
      "summary": {
        "en": "Same-event SCARDEC Mw 7.0 and solution depth 16 km.",
        "zh": "同事件 SCARDEC Mw 7.0、解深 16 km。"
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
        "en": "A Hjort study infers ~50 km or less underthrusting without a resolved east-dipping slab below ~20 km; several better-constrained events reach ~39 km [[meckel2003]]. Historical mechanisms along much of the ridge are strike-slip [[frohlich1997]].",
        "zh": "Hjort 研究推断约 50 km 或更少的底冲，未分辨出约 20 km 以下的东倾板片；部分约束较好的地震深达约 39 km [[meckel2003]]。海岭大部分历史机制为走滑 [[frohlich1997]]。"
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
        "en": "Compare mainshock/aftershock relocation uncertainty and both nodal planes with reflection profiles and multiple plate-boundary geometries; a centroid depth alone does not establish underthrusting.",
        "zh": "将主震与余震重定位误差及两个节面，与反射剖面和多个板块边界几何模型比较；单凭矩心深度不能证实俯冲。"
      },
      "preSources": [
        "meckel2003",
        "frohlich1997",
        "das1993"
      ],
      "postSources": [
        "usgs_us6000qvsf",
        "geoscope2025macquarie"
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
        "en": "The selected FF has Tmain 37.8 s and t95 35.0 s. Onset caps of 17.5 / 26.2 s produce t95 23.8 / 28.4 s and data-misfit increases of 4.71% / 2.20%. Tested speed caps 2–5 km/s fit within seed noise.",
        "zh": "所选 FF 的 Tmain 为 37.8 秒、t95 为 35.0 秒。17.5 / 26.2 秒起始时间上限得到 t95 23.8 / 28.4 秒，数据误差增加 4.71% / 2.20%。测试的 2–5 km/s 速度上限拟合差别在种子噪声内。"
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
        "en": "Use one- and multiple-source synthetics with real station coverage, depth-phase and water-layer uncertainty, and compare held-out waveforms.",
        "zh": "用实际台站覆盖、深度震相与水层不确定性生成单源及多源合成，比较留出波形。"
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
