window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2023-03-16 00:56:00.149 UTC",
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
      "id": "bird2003",
      "phase": "pre",
      "title": "An updated digital model of plate boundaries",
      "authors": "P. Bird",
      "journal": "Geochemistry, Geophysics, Geosystems, 4",
      "date": "2003-03",
      "url": "https://doi.org/10.1029/2001gc000252",
      "summary": {
        "en": "Original methods and digital-model description: PB2002 maps 52 plates and boundary segments using compiled geology, bathymetry, seismicity and kinematics. It provides regional geometric context, not a measurement of this event’s rupture plane.",
        "zh": "原文方法与数字模型说明：PB2002 汇编地质、海底地形、地震活动及运动学资料，绘制 52 个板块及边界；它提供区域几何背景，并非本次破裂面的测量。"
      }
    },
    {
      "id": "billen2005",
      "phase": "pre",
      "title": "Constraints on subducting plate strength within the Kermadec trench",
      "authors": "M. I. Billen and M. Gurnis",
      "journal": "Journal of Geophysical Research: Solid Earth, 110",
      "date": "2005-05",
      "url": "https://doi.org/10.1029/2004jb003308",
      "summary": {
        "en": "Original sections 5–6: regional ship-track gravity and bathymetry admittance suggests lower effective flexural rigidity near the Kermadec trench; loading history and the plate model affect the estimate.",
        "zh": "原文第 5–6 节：区域航迹重力与地形导纳显示克马德克海沟附近的有效挠曲刚度较低；估计受加载历史与板块模型影响。"
      }
    },
    {
      "id": "lundgren1989",
      "phase": "pre",
      "title": "Rupture characteristics of the 1982 Tonga and 1986 Kermadec earthquakes",
      "authors": "P. R. Lundgren, E. A. Okal and D. A. Wiens",
      "journal": "Journal of Geophysical Research: Solid Earth, 94, 15521–15539",
      "date": "1989-11-10",
      "url": "https://doi.org/10.1029/jb094ib11p15521",
      "summary": {
        "en": "Abstract read. With a dipping sea floor in the model, the P waves of both earthquakes fit a single short pulse (23 s and 19 s); flat-layered models had needed complex source time functions. The 1986 event is interpreted as faulting inside the Pacific slab at 40 km depth.",
        "zh": "已读摘要。模型采用倾斜海底后，两次地震的 P 波都可用单个短脉冲（23 秒与 19 秒）拟合；平层模型则需要复杂的震源时间函数。1986 年地震被解释为太平洋板片内 40 km 深处的断裂。"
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
      "id": "usgs_us7000jkbd",
      "phase": "post",
      "title": "M 7.0 – Kermadec Islands region: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2023-03-16",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000jkbd",
      "summary": {
        "en": "Product data read: Mww 7.0, 11.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 11.5 km。仅作对照。"
      }
    },
    {
      "id": "geoscope2023kermadecmarch",
      "phase": "post",
      "title": "Kermadec Islands, 16 March 2023: SCARDEC solution",
      "authors": "GEOSCOPE / IPGP",
      "journal": "SCARDEC event page",
      "date": "2023-03-16",
      "url": "https://geoscope.ipgp.fr/index.php/en/catalog/earthquake-description?seis=us7000jkbd",
      "summary": {
        "en": "Same-event body-wave source solution: Mw 7.0 and solution depth 37 km.",
        "zh": "同事件体波震源解：Mw 7.0、解深 37 km。"
      }
    }
  ],
  "questions": [
    {
      "id": "which-mechanism",
      "category": {
        "en": "Mechanism near the trench",
        "zh": "海沟附近的机制"
      },
      "title": {
        "en": "Was this extension or compression in the bending Pacific plate?",
        "zh": "这是弯曲太平洋板块内的拉张还是挤压？"
      },
      "background": {
        "en": "Regional gravity–topography modelling suggests lower effective flexural rigidity toward the trench [[billen2005]]. The separate 1986 Kermadec event combined strike-slip and thrust motion inside the plate [[lundgren1989]].",
        "zh": "区域重力—地形模型提示海沟附近有效挠曲刚度降低 [[billen2005]]。另一次 1986 年克马德克事件在板块内部兼有走滑与逆冲 [[lundgren1989]]。"
      },
      "finding": {
        "en": "Our solution (322°/78°, rake −108°) has mainly normal slip; the USGS solution (206°/88°, rake 66°) has a reverse part. The planes differ by 48°. Our mechanism is in the shallow, indeterminate class and has deviatoric 2|ε| of 46 %. The fit prefers the gentle plane (198°/21°), but this has little meaning while the mechanism is uncertain.",
        "zh": "本分析解（322°/78°，滑动角 −108°）以正断为主；USGS 解（206°/88°，滑动角 66°）含逆冲分量。节面相差 48°。本分析机制属浅源不确定类，偏张量 2|ε| 为 46%。拟合偏好缓倾节面（198°/21°），但机制未定时，这一偏好意义不大。"
      },
      "approach": {
        "en": "Read P first motions at clear stations and invert P, SH and surface waves together at fixed depths of 6 to 30 km.",
        "zh": "在清晰台站读取 P 波初动，并在 6–30 km 的固定深度上联合反演 P、SH 与面波。"
      },
      "hypotheses": {
        "en": "H1: normal faulting from plate bending. H2: oblique reverse faulting. H3: two faults with different mechanisms [[adamova2013]] or an unresolved tensor.",
        "zh": "H1：板块弯曲引起的正断层。H2：斜向逆断层。H3：两条机制不同的断层，或矩张量不可分辨 [[adamova2013]]。"
      },
      "test": {
        "en": "Predict first-motion polarity for each candidate tensor at the actual station take-off angles; compare depth and velocity-model variants, then test single- and multiple-source fits on held-out records.",
        "zh": "对实际台站离源角计算各候选矩张量的初动极性，比较深度及速度模型变体，再用留出记录检验单源与多源拟合。"
      },
      "preSources": [
        "billen2005",
        "lundgren1989",
        "adamova2013"
      ],
      "postSources": [
        "usgs_us7000jkbd",
        "geoscope2023kermadecmarch"
      ]
    },
    {
      "id": "duration-water",
      "category": {
        "en": "Duration",
        "zh": "持续时间"
      },
      "title": {
        "en": "Is the 32 s duration a source effect or a sea-floor effect?",
        "zh": "32 秒的持续时间来自震源还是海底效应？"
      },
      "background": {
        "en": "For the 1986 Kermadec earthquake, a model with a sloping sea floor needed only a 19 s pulse, while flat-layered models needed complex sources [[lundgren1989]].",
        "zh": "对 1986 年克马德克地震，倾斜海底模型只需 19 秒的单脉冲，而平层模型需要复杂震源 [[lundgren1989]]。"
      },
      "finding": {
        "en": "The selected FF has Tmain 32.1 s, t95 28.5 s and peak slip 0.84 m. The 1.5 km/s upper bound improves mean total objective 0.49% and data error 0.12% against the three-seed A-grid mean, but the candidate fails the tail rule; the bound is not a measured speed.",
        "zh": "所选 FF 的 Tmain 为 32.1 秒、t95 为 28.5 秒、峰值滑动 0.84 m。相对三种子 A 网格均值，1.5 km/s 上限使平均总目标函数改善 0.49%、数据误差改善 0.12%，但该候选未通过尾部规则；上限不是测得速度。"
      },
      "approach": {
        "en": "Recompute the synthetics with a sloping sea floor, or remove the path with a nearby smaller earthquake.",
        "zh": "用倾斜海底重新计算合成波形，或用附近较小地震去除路径效应。"
      },
      "hypotheses": {
        "en": "H1: a slow or long source of about 30 s. H2: a source below 20 s followed by water multiples.",
        "zh": "H1：约 30 秒的缓慢或长震源。H2：短于 20 秒的震源，其后为水层多次波。"
      },
      "test": {
        "en": "Compare waveform fits and recovery of synthetic sources with and without water-layer or sloping-seafloor effects at the actual stations; use multiple empirical reference events where available.",
        "zh": "在实际台站比较有无水层或倾斜海底效应时的波形拟合及合成震源恢复；可用时采用多个经验参考事件。"
      },
      "preSources": [
        "lundgren1989"
      ],
      "postSources": [
        "usgs_us7000jkbd"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
