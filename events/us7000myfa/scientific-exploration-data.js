window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2024-07-11 02:13:18.585 UTC",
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
      "id": "zhangq2017",
      "phase": "pre",
      "title": "Geodynamics of divergent double subduction: 3‐D numerical modeling of a Cenozoic example in the Molucca Sea region, Indonesia",
      "authors": "Q. Zhang, F. Guo, L. Zhao and Y. Wu",
      "journal": "Journal of Geophysical Research: Solid Earth, 122, 3977–3998",
      "date": "2017-05",
      "url": "https://doi.org/10.1002/2017jb013991",
      "summary": {
        "en": "Original sections 3–4: idealized 3-D experiments explore double-subduction geometries and boundary conditions; these are numerical scenarios, not an event-specific image.",
        "zh": "原文第 3–4 节：理想化三维实验检验双向俯冲几何与边界条件；它们是数值情景，不是单次事件的成像。"
      }
    },
    {
      "id": "fan2018",
      "phase": "pre",
      "title": "Evolution of the Southern Segment of the Philippine Trench: Constraints From Seismic Tomography",
      "authors": "J. Fan and D. Zhao",
      "journal": "Geochemistry, Geophysics, Geosystems, 19, 4612–4627",
      "date": "2018-11",
      "url": "https://doi.org/10.1029/2018gc007685",
      "summary": {
        "en": "Original sections 3–5: regional P tomography traces the Philippine Sea slab to 450–600 km in three profiles; one profile has insufficient resolution.",
        "zh": "原文第 3–5 节：区域 P 波层析在三条剖面将菲律宾海板片追踪至 450–600 km；另有一条剖面分辨率不足。"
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
      "id": "usgs_us7000myfa",
      "phase": "post",
      "title": "M 7.1 – 106 km WSW of Sangay, Philippines: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2024-07-11",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000myfa",
      "summary": {
        "en": "Product data read: Mww 7.1, 630.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.1, 630.5 km。仅作对照。"
      }
    },
    {
      "id": "geoscope2024mindanao",
      "phase": "post",
      "title": "Mindanao, Philippines, 11 July 2024: near-real-time SCARDEC solution",
      "authors": "GEOSCOPE / IPGP",
      "journal": "SCARDEC event page",
      "date": "2024-07-11",
      "url": "https://geoscope.ipgp.fr/index.php/en/catalog/earthquake-description?seis=us7000myfa",
      "summary": {
        "en": "Same-event SCARDEC Mw 7.1, solution depth 638 km; uses teleseismic body waves.",
        "zh": "同事件 SCARDEC Mw 7.1、震源解深度 638 km，使用远震体波。"
      }
    }
  ],
  "questions": [
    {
      "id": "speed-640km",
      "category": {
        "en": "Deep earthquake rupture",
        "zh": "深震破裂过程"
      },
      "title": {
        "en": "Is rupture at 640 km slow, or only poorly resolved?",
        "zh": "640 km 处的破裂是缓慢，还是仅仅分辨不清？"
      },
      "background": {
        "en": "Suzuki and Yagi found speeds below 60% of shear-wave speed outside 530–610 km in their analyzed deep-event sample; this is a testable prior rather than a universal depth law [[suzuki2011]].",
        "zh": "Suzuki 与 Yagi 的深震样本在 530–610 km 以外给出低于剪切波速度 60% 的破裂速度；这是可检验的先验，不是普适深度规律 [[suzuki2011]]。"
      },
      "finding": {
        "en": "Relative to the three-seed A-grid mean, caps of 2 and 2.5 km/s worsen total objective by 12.15% and 4.10%, while 5 and 6 km/s improve it by 4.46% and 4.93%; data misfit changes +1.32%, +0.44%, −1.06% and −1.42%. The selected model has Tmain 15.0 s and t95 25.9 s. Caps are not measured speeds.",
        "zh": "相对三个种子的 A 网格均值，2 和 2.5 km/s 上限使总目标函数变差 12.15% 和 4.10%，5 和 6 km/s 上限使其改善 4.46% 和 4.93%；数据误差分别变化 +1.32%、+0.44%、−1.06% 和 −1.42%。所选模型 Tmain 为 15.0 秒、t95 为 25.9 秒。上限不是测得速度。"
      },
      "approach": {
        "en": "Measure pulse widths against azimuth and take-off angle, and test a stationary source first.",
        "zh": "测量脉冲宽度随方位角与离源角的变化，先检验静止震源。"
      },
      "hypotheses": {
        "en": "H1: slow rupture, below 60 % of the shear-wave speed. H2: fast rupture. H3: a compact source; high caps win only because they loosen the constraint.",
        "zh": "H1：慢破裂，低于剪切波速度的 60%。H2：快破裂。H3：紧凑震源；高上限较好只因约束放宽。"
      },
      "test": {
        "en": "Invert slow, fast and compact synthetic sources with actual station geometry, noise and depth phases; measure how often each produces the observed cap preference and pulse-width pattern.",
        "zh": "用实际台站几何、噪声与深度震相反演慢、快及紧凑震源的合成数据，统计各情景产生当前上限偏好与脉宽形态的频率。"
      },
      "preSources": [
        "suzuki2011"
      ],
      "postSources": [
        "usgs_us7000myfa",
        "geoscope2024mindanao"
      ]
    },
    {
      "id": "steep-or-flat",
      "category": {
        "en": "Fault plane",
        "zh": "断层面"
      },
      "title": {
        "en": "Did the steep or the gentle plane slip?",
        "zh": "滑动的是陡倾面还是缓倾面？"
      },
      "background": {
        "en": "Regional numerical scenarios and P-wave tomography describe different slab geometries [[zhangq2017]] [[fan2018]]; extrapolating them to this ~640 km source requires local resolution checks.",
        "zh": "区域数值情景与 P 波层析描述不同的板片几何 [[zhangq2017]] [[fan2018]]；外推到本次约 640 km 深震需要核查局部分辨率。"
      },
      "finding": {
        "en": "The planes dip 83° and 19°. The steep one fits 4.6 % better, but the noise is 9.3 %, so the plane is unresolved. The Australian array does not resolve the source, so there is no back-projection evidence.",
        "zh": "两节面倾角 83° 与 19°。陡倾面拟合好 4.6%，但噪声为 9.3%，故节面未分辨。澳大利亚台阵不能分辨震源，因此无反投影证据。"
      },
      "approach": {
        "en": "Compare depth phases and direct P to separate vertical from horizontal rupture growth.",
        "zh": "比较深度震相与直达 P，区分垂向与水平破裂扩展。"
      },
      "hypotheses": {
        "en": "H1: slip on the steep plane. H2: slip on the gentle plane. H3: the source is too compact for the available data to distinguish them; rupture direction within either plane remains to be estimated.",
        "zh": "H1：沿陡倾面滑动。H2：沿缓倾面滑动。H3：震源相对现有数据过于紧凑，无法区分；两面内的破裂方向均有待估计。"
      },
      "test": {
        "en": "Simulate P and depth-phase waveforms for plausible rupture directions on both planes and compare held-out stations; evaluate resolution before choosing a plane.",
        "zh": "对两个节面上的可能破裂方向模拟 P 与深度震相，并比较留出台站；选择节面前评估分辨率。"
      },
      "preSources": [
        "zhangq2017",
        "fan2018"
      ],
      "postSources": [
        "usgs_us7000myfa"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
