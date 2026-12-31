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
        "en": "Abstract read. Global seismicity and mechanisms map stress in the upper plate and show a segmentation related to the Louisville Seamount Chain.",
        "zh": "已读摘要。用全球地震活动与机制解绘制上覆板块应力，并显示与路易斯维尔海山链有关的分段。"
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
        "en": "Abstract read. Rupture models of five large earthquakes at 22–26°S; the ridge locally strengthens interplate coupling.",
        "zh": "已读摘要。22–26°S 五次大地震的破裂模型；海岭局部增强板间耦合。"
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
        "en": "Abstract read. Interplate earthquakes tend to occur when tidal stress promotes slip; 20–22°S is particularly sensitive to normal stress.",
        "zh": "已读摘要。板间地震倾向于在潮汐应力促进滑动时发生；20–22°S 对正应力尤为敏感。"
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
        "en": "Fix the centroid depth with depth phases, relocate the aftershocks and compare both with a slab model.",
        "zh": "用深度震相确定质心深度，重定位余震，并与板片模型比较。"
      },
      "hypotheses": {
        "en": "H1: slip on the plate interface. H2: slip on a fault in the upper plate or inside the slab.",
        "zh": "H1：滑动发生在板块界面。H2：滑动发生在上覆板块或板片内部的断层上。"
      },
      "test": {
        "en": "H1 predicts that the centroid and aftershocks follow the slab surface and that one plane is parallel to it. H2 predicts a clear offset in depth or angle. Not yet run.",
        "zh": "H1 预测质心与余震沿板片顶面分布，且有一个节面与之平行。H2 预测深度或角度有明显偏离。尚未进行。"
      },
      "preSources": [
        "christensen1988",
        "bonnardot2007"
      ],
      "postSources": [
        "usgs_us7000pntq"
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
        "en": "The main pulse ends at 18 s, but t95 is 35–37 s in all three seeds. Limiting the source to 18 s or 28 s raises the data misfit by 5.2% and 1.2%. The late release is therefore preferred by the data, but only one back-projection frame is usable and it is from the start.",
        "zh": "主脉冲在 18 秒结束，但三个种子的 t95 均为 35–37 秒。把震源限制在 18 秒或 28 秒内，数据误差分别增加 5.2% 与 1.2%。因此资料偏好后期释放，但只有一个可用反投影帧，且位于破裂初期。"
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
        "en": "H1 predicts an arrival whose delay changes with azimuth; H2 predicts a delay that follows the water depth and take-off angle. Not yet run.",
        "zh": "H1 预测后至波的延迟随方位变化；H2 预测延迟由水深与离源角决定。尚未进行。"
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
