window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2023-12-07 12:56:30.184 UTC",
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
      "id": "calmant2003",
      "phase": "pre",
      "title": "New insights on the tectonics along the New Hebrides subduction zone based on GPS results",
      "authors": "S. Calmant, B. Pelletier, P. Lebellegard, M. Bevis, F. W. Taylor and D. A. Phillips",
      "journal": "Journal of Geophysical Research: Solid Earth, 108, 2001JB000644",
      "date": "2003-06",
      "url": "https://doi.org/10.1029/2001jb000644",
      "summary": {
        "en": "Abstract read. GPS shows four segments along the New Hebrides trench. Convergence is 30–40 mm/yr in the centre and 89–124 mm/yr in the south.",
        "zh": "已读摘要。GPS 显示新赫布里底海沟分为四段。汇聚速率中段为 30–40 mm/yr，南段为 89–124 mm/yr。"
      }
    },
    {
      "id": "baillard2015",
      "phase": "pre",
      "title": "Seismicity and shallow slab geometry in the central Vanuatu subduction zone",
      "authors": "C. Baillard, W. C. Crawford, V. Ballu, M. Régnier, B. Pelletier and E. Garaebiti",
      "journal": "Journal of Geophysical Research: Solid Earth, 120, 5606–5623",
      "date": "2015-08",
      "url": "https://doi.org/10.1002/2014jb011853",
      "summary": {
        "en": "Abstract read. Ten months of local recording in central Vanuatu: the seismogenic interface reaches about 45 km depth, with a double seismic zone 20–30 km below it.",
        "zh": "已读摘要。瓦努阿图中段十个月的局部观测：发震界面达约 45 km 深，其下 20–30 km 处有双地震带。"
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
        "en": "Abstract read. Aligned intermediate-depth earthquakes beneath Vanuatu are read as traces of subducted ridges, probably because of stronger hydration.",
        "zh": "已读摘要。瓦努阿图之下呈线状分布的中深震被解释为俯冲海岭的痕迹，可能因水化较强。"
      }
    },
    {
      "id": "usgs_us7000lgwp",
      "phase": "post",
      "title": "M 7.1 – 118 km S of Isangel, Vanuatu: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2023-12-07",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000lgwp",
      "summary": {
        "en": "Product data read: Mww 7.1, 50.5 km; finite fault peak slip 2.39 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.1, 50.5 km；有限断层最大滑动 2.39 m。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "interface-or-slab",
      "category": {
        "en": "Subduction zone faulting",
        "zh": "俯冲带断层作用"
      },
      "title": {
        "en": "Did this 48 km deep thrust event break the plate interface or the slab?",
        "zh": "这次 48 km 深的逆冲地震破裂了板块界面还是板片内部？"
      },
      "background": {
        "en": "In central Vanuatu the seismic interface ends near 45 km and a second zone lies 20–30 km deeper [[baillard2015]]. The south converges faster [[calmant2003]] and may differ.",
        "zh": "在瓦努阿图中段，发震界面止于约 45 km，另一地震带深 20–30 km [[baillard2015]]。南段汇聚更快 [[calmant2003]]，可能不同。"
      },
      "finding": {
        "en": "Our depths are 49 km (finite fault) and 50 km (W phase), at the lower limit seen in central Vanuatu. The planes dip 63° and 28° and fit equally well (gap 0.9 %, noise 1.6 %), so interface slip is possible but not shown.",
        "zh": "本分析深度为 49 km（有限断层）与 50 km（W-phase），接近中段观测到的下限。两节面倾角 63° 与 28°，拟合相当（差 0.9%，噪声 1.6%），因此界面滑动可能但未证实。"
      },
      "approach": {
        "en": "Fix the depth with pP and sP, then place both planes and the aftershocks on a local slab model.",
        "zh": "用 pP 与 sP 确定深度，再将两个节面与余震放到局部板片模型上。"
      },
      "hypotheses": {
        "en": "H1: slip on the interface, on the gentle plane. H2: slip inside the slab, on the steep plane. H3: slip in the upper plate or mantle wedge.",
        "zh": "H1：沿缓倾节面的界面滑动。H2：沿陡倾节面的板片内滑动。H3：上覆板块或地幔楔内滑动。"
      },
      "test": {
        "en": "H1 needs a hypocentre within about 5 km of the interface and a gentle plane parallel to it. H2 puts it clearly below, H3 clearly above. Not yet run.",
        "zh": "H1 要求震源距界面约 5 km 内且缓倾节面与之平行。H2 要求其明显在界面之下，H3 要求明显在其上。尚未进行。"
      },
      "preSources": [
        "baillard2015",
        "calmant2003",
        "baillard2018"
      ],
      "postSources": [
        "usgs_us7000lgwp"
      ]
    },
    {
      "id": "low-slip-long",
      "category": {
        "en": "Rupture duration",
        "zh": "破裂持续时间"
      },
      "title": {
        "en": "Is the 44 s duration real?",
        "zh": "44 秒的持续时间是否真实？"
      },
      "background": {
        "en": "A 44 s source is a real rupture feature only if near-source reflections are ruled out. The arc above the fast southern segment is structurally complex [[calmant2003]].",
        "zh": "只有排除震源附近的反射，44 秒的震源才是真实的破裂特征。快速汇聚的南段构造复杂 [[calmant2003]]。"
      },
      "finding": {
        "en": "We find three pulses in the model, with Tmain 44.0 s and t95 43.0 s, L80 60 km and only 0.9–1.6 m of slip; the USGS model has 2.4 m. No array passes the resolution check, so back-projection cannot confirm the late moment.",
        "zh": "本分析得到 模型中的三个脉冲，Tmain 为 44.0 秒、t95 为 43.0 秒、L80 为 60 km、滑动仅 0.9–1.6 m；USGS 模型为 2.4 m。没有台阵通过分辨率检查，反投影不能证实晚期矩。"
      },
      "approach": {
        "en": "Test shorter subfault onset-time caps and compare their resulting moment rates and fits; repeat with crustal models including water and sediment.",
        "zh": "检验较短子断层起始时间上限，比较所得矩率与拟合，并使用包含水层和沉积层的地壳模型重复。"
      },
      "hypotheses": {
        "en": "H1: a long, low-slip rupture. H2: a compact rupture followed by reflected waves. H3: a second small source.",
        "zh": "H1：长而低滑动的破裂。H2：紧凑破裂，随后为反射波。H3：第二个小震源。"
      },
      "test": {
        "en": "H2 predicts that the new crust removes the late moment; H3 predicts a late pulse with its own direction pattern; H1 predicts neither. Not yet run.",
        "zh": "H2 预测新地壳模型可消除晚期矩；H3 预测有独立方向特征的晚期脉冲；H1 两者都不预测。尚未进行。"
      },
      "preSources": [
        "calmant2003"
      ],
      "postSources": [
        "usgs_us7000lgwp"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
