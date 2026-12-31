window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2025-03-30 12:18:50.362 UTC",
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
      "id": "bonnardot2007",
      "phase": "pre",
      "title": "Seismicity and state of stress within the overriding plate of the Tonga-Kermadec subduction zone",
      "authors": "M.-A. Bonnardot, M. Régnier, E. Ruellan, C. Christova and E. Tric",
      "journal": "Tectonics, 26, 2006TC002044",
      "date": "2007-10-19",
      "url": "https://doi.org/10.1029/2006tc002044",
      "summary": {
        "en": "Original sections 1–2 and 4–6: upper-plate seismicity and stress show regional segmentation near Louisville; the regional averages do not determine the 2025 event plane.",
        "zh": "原文第 1–2、4–6 节：上覆板块地震活动与应力显示路易斯维尔附近的区域分段；区域平均不能确定 2025 年断层面。"
      }
    },
    {
      "id": "christensen1988",
      "phase": "pre",
      "title": "Large earthquakes in the Tonga region associated with subduction of the Louisville Ridge",
      "authors": "D. H. Christensen and T. Lay",
      "journal": "Journal of Geophysical Research: Solid Earth, 93, 13367–13389",
      "date": "1988-11-10",
      "url": "https://doi.org/10.1029/jb093ib11p13367",
      "summary": {
        "en": "Publisher abstract: five historic Tonga earthquakes include outer-rise and interplate events; enhanced local coupling is an interpretation of the 1975–1982 sequence.",
        "zh": "出版方摘要：五次历史汤加地震包括外隆起与板间事件；局部增强耦合是对 1975–1982 年序列的解释。"
      }
    },
    {
      "id": "hirose2019",
      "phase": "pre",
      "title": "Tidal Forcing of Interplate Earthquakes Along the Tonga-Kermadec Trench",
      "authors": "F. Hirose, K. Maeda and O. Kamigaichi",
      "journal": "Journal of Geophysical Research: Solid Earth, 124, 10498–10521",
      "date": "2019-10-25",
      "url": "https://doi.org/10.1029/2019jb018088",
      "summary": {
        "en": "Original methods and section 5: a statistical study of 661 interplate events finds latitude-dependent tidal-stress sensitivity, not an individual event plane.",
        "zh": "原文方法及第 5 节：661 次板间地震的统计研究显示潮汐应力敏感性随纬度变化，不能确定单次事件断层面。"
      }
    },
    {
      "id": "usgs_us7000pntq",
      "phase": "post",
      "title": "M 7.0 – 61 km SSE of Pangai, Tonga: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2025-03-30",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000pntq",
      "summary": {
        "en": "Product data read: Mww 7.0, 23.5 km; finite fault peak slip 0.78 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 23.5 km；有限断层最大滑动 0.78 m。仅作对照。"
      }
    },
    {
      "id": "geoscope2025tonga",
      "phase": "post",
      "title": "Tonga Islands, 30 March 2025: SCARDEC solution",
      "authors": "GEOSCOPE / IPGP",
      "journal": "SCARDEC event page",
      "date": "2025-03-30",
      "url": "https://geoscope.ipgp.fr/index.php/en/catalog/earthquake-description?seis=us7000pntq",
      "summary": {
        "en": "Same-event SCARDEC Mw 7.1 and solution depth 16 km.",
        "zh": "同事件 SCARDEC Mw 7.1、解深 16 km。"
      }
    }
  ],
  "questions": [
    {
      "id": "interface-or-not",
      "category": {
        "en": "Tectonic type",
        "zh": "构造类型"
      },
      "title": {
        "en": "Was this thrust earthquake on the plate interface?",
        "zh": "这次逆冲地震是否发生在板块界面上？"
      },
      "background": {
        "en": "Large Tonga earthquakes have occurred on the interface, in the outer rise and inside the slab [[christensen1988]], and the upper plate has its own stress field [[bonnardot2007]].",
        "zh": "汤加大地震可发生在板块界面、外缘隆起或板片内部 [[christensen1988]]，上覆板块也有自己的应力场 [[bonnardot2007]]。"
      },
      "finding": {
        "en": "The mechanism is thrust, but the plane is open: the two planes fit equally well (gap 0.12%, noise 2.03%). Our planes differ from the USGS planes by 36° on average, and the station azimuth gap failed our quality check. The finite-fault centroid is 32–35 km deep, the W-phase centroid 38 km and the USGS centroid 23.5 km.",
        "zh": "机制为逆冲，但断层面未定：两个节面拟合同样好（差距 0.12%，噪声 2.03%）。我们的节面与 USGS 平均相差 36°，且台站方位空隙未通过质量检查。有限断层矩心深 32–35 km，W 震相质心深 38 km，USGS 质心深 23.5 km。"
      },
      "approach": {
        "en": "Use depth phases to constrain initiation depth, relocate aftershocks, and compare both candidate planes with local slab models and centroid-sensitive waveforms.",
        "zh": "用深度震相约束起裂深度、重定位余震，并结合对矩心敏感的波形，将两个候选面与当地板片模型比较。"
      },
      "hypotheses": {
        "en": "H1: slip on the plate interface. H2: slip on a fault in the upper plate or inside the slab.",
        "zh": "H1：滑动发生在板块界面。H2：滑动发生在上覆板块或板片内部的断层上。"
      },
      "test": {
        "en": "Relocate the event and aftershocks with alternative velocity models, then compare uncertainty volumes and both planes with multiple local slab geometries.",
        "zh": "用不同速度模型重定位事件与余震，并将不确定范围及两个节面与多个当地板片几何模型比较。"
      },
      "preSources": [
        "christensen1988",
        "bonnardot2007"
      ],
      "postSources": [
        "usgs_us7000pntq",
        "geoscope2025tonga"
      ]
    },
    {
      "id": "second-release",
      "category": {
        "en": "Rupture process",
        "zh": "破裂过程"
      },
      "title": {
        "en": "Is the second moment release at about 25–37 s real?",
        "zh": "约 25–37 秒的第二次矩释放是否真实？"
      },
      "background": {
        "en": "The Louisville Ridge was linked to local changes in coupling [[christensen1988]]. A late release could mark a second patch on an uneven interface.",
        "zh": "路易斯维尔海岭曾被认为引起耦合的局部变化 [[christensen1988]]。后期释放可能对应不均匀界面上的第二个滑动区。"
      },
      "finding": {
        "en": "The main pulse ends at 18 s, while t95 is 35–37 s across three seeds. Onset caps of 18.4 / 27.8 s produce t95 24.4 / 31.7 s and data-misfit increases of 5.23% / 1.18%.",
        "zh": "主脉冲在 18 秒结束，三种子的 t95 为 35–37 秒。18.4 / 27.8 秒起始时间上限得到 t95 24.4 / 31.7 秒，数据误差增加 5.23% / 1.18%。"
      },
      "approach": {
        "en": "Compare the late part of the P waves with synthetic depth and water phases, station by station.",
        "zh": "逐台比较 P 波后段与合成的深度震相及水层震相。"
      },
      "hypotheses": {
        "en": "H1: a second patch slipped. H2: water or surface reflections missing from the model look like late slip.",
        "zh": "H1：第二个滑动区发生滑动。H2：模型未包含的水层或地表反射波被当作后期滑动。"
      },
      "test": {
        "en": "Compare P and S waveforms at actual station geometry with multiple source, depth-phase and water-layer synthetics, and evaluate held-out records.",
        "zh": "针对实际台站几何，将 P、S 波形与多个震源、深度震相及水层合成模型比较，并检验留出记录。"
      },
      "preSources": [
        "christensen1988"
      ],
      "postSources": [
        "usgs_us7000pntq"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
