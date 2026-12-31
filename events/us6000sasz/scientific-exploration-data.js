window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2026-02-22 16:57:46.738 UTC",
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
      "id": "wujonny2017",
      "phase": "pre",
      "title": "Proto-South China Sea Plate Tectonics Using Subducted Slab Constraints from Tomography",
      "authors": "J. Wu and J. Suppe",
      "journal": "Journal of Earth Science, 29, 1304–1318",
      "date": "2017-12-08",
      "url": "https://doi.org/10.1007/s12583-017-0813-x",
      "summary": {
        "en": "Publisher abstract: tomography anomalies at 450–700 km and 800–900 km are interpreted as separate northern and southern proto-South China Sea remnants.",
        "zh": "出版方摘要：450–700 km 与 800–900 km 的层析异常被分别解释为原南海北、南部残余板片。"
      }
    },
    {
      "id": "hall2015",
      "phase": "pre",
      "title": "Mantle structure and tectonic history of SE Asia",
      "authors": "R. Hall and W. Spakman",
      "journal": "Tectonophysics, 658, 14–45",
      "date": "2015-09",
      "url": "https://doi.org/10.1016/j.tecto.2015.07.003",
      "summary": {
        "en": "Accepted manuscript pp. 2–3, 30–31: UU-P07 interpretation places an inferred proto-South China Sea remnant below ~700 km and discusses poor upper-mantle resolution and competing reconstructions.",
        "zh": "作者接收稿第 2–3、30–31 页：UU-P07 模型将推断的原南海残余板片置于约 700 km 以下，并讨论上地幔分辨率不足与不同重建。"
      }
    },
    {
      "id": "suzuki2011",
      "phase": "pre",
      "title": "Depth dependence of rupture velocity in deep earthquakes",
      "authors": "M. Suzuki and Y. Yagi",
      "journal": "Geophysical Research Letters, 38",
      "date": "2011-03-11",
      "url": "https://doi.org/10.1029/2011gl046807",
      "summary": {
        "en": "Original methods and discussion: selected deep-event P-wave back-projections show <60% Vs outside 530–610 km; this is a sample finding.",
        "zh": "原文方法与讨论：选定深震 P 波反投影在 530–610 km 以外给出小于 60% Vs 的速度；这是样本结论。"
      }
    },
    {
      "id": "usgs_us6000sasz",
      "phase": "post",
      "title": "M 7.1 – 57 km NNW of Kota Belud, Malaysia: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2026-02-22",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us6000sasz",
      "summary": {
        "en": "Product data read: Mww 7.1, 600.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.1, 600.5 km。仅作对照。"
      }
    },
    {
      "id": "gou2026",
      "phase": "post",
      "title": "Unraveling the Proto-South China Sea plate in the mantle: New insights from seismic tomography",
      "authors": "T. Gou et al.",
      "journal": "Gondwana Research, 156, 293–309",
      "date": "2026-08",
      "url": "https://doi.org/10.1016/j.gr.2026.03.011",
      "summary": {
        "en": "Later regional P-wave tomography from 1990–2019 travel times; the 2026 earthquake was not part of the input.",
        "zh": "较晚的区域 P 波层析使用 1990–2019 年到时；2026 年地震不在输入资料中。"
      }
    }
  ],
  "questions": [
    {
      "id": "fossil-slab",
      "category": {
        "en": "Detached slab",
        "zh": "拆离板片"
      },
      "title": {
        "en": "Did this earthquake occur in a detached piece of the proto-South China Sea slab?",
        "zh": "本次地震是否发生在古南海板片的拆离块体内？"
      },
      "background": {
        "en": "One reconstruction interprets detached anomalies at 450–700 km as a northern proto-South China Sea slab [[wujonny2017]]; an earlier regional model places a remnant mainly below ~700 km and notes limited upper-mantle resolution [[hall2015]].",
        "zh": "一种重建将 450–700 km 的拆离异常解释为原南海北部板片 [[wujonny2017]]；较早区域模型将残余体主要置于约 700 km 以下，并指出上地幔分辨率有限 [[hall2015]]。"
      },
      "finding": {
        "en": "Our finite-fault depth is 627 km, but the grid is centred on the catalogue hypocentre, so this is not an independent depth. The W phase gives 570 km and USGS 600 km. All lie within the depth range of the mapped bodies; the map position was not checked.",
        "zh": "有限断层深度为 627 km，但网格以目录震源为中心，因此不是独立的深度。W-phase 给出 570 km，USGS 为 600 km。它们都在所圈定板片体的深度范围内；平面位置尚未核对。"
      },
      "approach": {
        "en": "Fix the depth with pP and sP and plot it on recent tomography models.",
        "zh": "用 pP 与 sP 确定深度，并标在近期层析模型上。"
      },
      "hypotheses": {
        "en": "H1: inside a detached proto-South China Sea body. H2: inside another slab, connected to an active trench. H3: outside any fast body.",
        "zh": "H1：位于拆离的古南海板片体内。H2：位于与活动海沟相连的另一板片内。H3：不在任何高速体内。"
      },
      "test": {
        "en": "H1 predicts a fast body around the hypocentre with a gap above it in most models; H2 a continuous fast path to a trench; H3 no fast body. Not yet run.",
        "zh": "H1 预测多数模型中震源周围有高速体且上方有空缺；H2 预测有连续高速体通向海沟；H3 预测无高速体。尚未进行。"
      },
      "preSources": [
        "wujonny2017",
        "hall2015"
      ],
      "postSources": [
        "usgs_us6000sasz",
        "gou2026"
      ],
      "researchHighlights": [
        {
          "sourceId": "gou2026",
          "finding": {
            "en": "The later model proposes a northern Borneo high-velocity body at ~600–650 km, using earlier observations.",
            "zh": "较晚模型利用更早的观测提出北婆罗洲下方约 600–650 km 处存在高速体。"
          },
          "learning": {
            "en": "Locate the event and its depth uncertainty in several tomography models before interpreting slab membership.",
            "zh": "在多个层析模型中放入本次事件及其深度不确定性，再解释其与板片的关系。"
          }
        }
      ]
    },
    {
      "id": "compact-627km",
      "category": {
        "en": "Deep earthquake rupture",
        "zh": "深震破裂过程"
      },
      "title": {
        "en": "Can back-projection bound the size of this deep source?",
        "zh": "反投影能否限定这次深震的尺度？"
      },
      "background": {
        "en": "A selected deep-event back-projection sample reported slower rupture outside 530–610 km [[suzuki2011]]. A compact source can make speed difficult to resolve.",
        "zh": "一组选定深震的反投影样本报告 530–610 km 以外破裂较慢 [[suzuki2011]]；紧凑震源会使速度难以分辨。"
      },
      "finding": {
        "en": "The saved AU array and FF model are displayed together. The selected FF has L80 29 km, Tmain 13.5 s and t95 22.6 s; a 2 km/s rupture-speed cap increases the total objective by 11.0% relative to the three-seed A-grid mean (seed noise 5.5%).",
        "zh": "网页并列显示已保存的 AU 台阵与 FF 模型。所选 FF 的 L80 为 29 km、Tmain 为 13.5 秒、t95 为 22.6 秒；2 km/s 破裂速度上限的总目标函数相对三种子 A 网格均值增加 11.0%（种子噪声 5.5%）。"
      },
      "approach": {
        "en": "Back-project synthetic sources of known length and speed with the same stations and noise.",
        "zh": "用相同台站与噪声对已知长度与速度的合成震源做反投影。"
      },
      "hypotheses": {
        "en": "H1: a compact, nearly stationary source. H2: slow rupture over 20–30 km. H3: fast rupture over 20–30 km.",
        "zh": "H1：紧凑、近于静止的震源。H2：在 20–30 km 内慢破裂。H3：在 20–30 km 内快破裂。"
      },
      "test": {
        "en": "H1 predicts peaks that stay in place; H2 a steady drift over the whole duration; H3 an early jump. The synthetics show whether the array could see them. Not yet run.",
        "zh": "H1 预测峰值位置不动；H2 预测在整个持续时间内稳定漂移；H3 预测早期跳跃。合成检验可说明台阵能否识别。尚未进行。"
      },
      "preSources": [
        "suzuki2011"
      ],
      "postSources": [
        "usgs_us6000sasz"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
