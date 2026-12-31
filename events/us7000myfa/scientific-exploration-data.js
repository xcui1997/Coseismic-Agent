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
        "en": "Abstract read. Numerical models of a plate that subducts on both sides reproduce the asymmetric shape of the Molucca Sea plate and the bending of the Halmahera and Sangihe arcs.",
        "zh": "已读摘要。双侧俯冲板块的数值模型再现了马鲁古海板块的不对称形态以及哈马黑拉弧与桑义赫弧的弯曲。"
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
        "en": "Abstract read. P-wave tomography: the Philippine Sea slab reaches 450–600 km depth with an overturned dip along the southern Philippine Trench.",
        "zh": "已读摘要。P 波层析成像：沿菲律宾海沟南段，菲律宾海板片达 450–600 km 深，且倾向倒转。"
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
        "en": "Abstract read. Back-projection of teleseismic P waves from recent deep earthquakes: rupture velocities are below 60 % of the shear-wave speed, except at 530–610 km depth.",
        "zh": "已读摘要。用远震 P 波反投影研究近年深震：除 530–610 km 深度外，破裂速度低于剪切波速度的 60%。"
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
        "en": "Deep earthquakes outside 530–610 km depth were reported to rupture below 60 % of the shear-wave speed [[suzuki2011]].",
        "zh": "530–610 km 以外的深震被报道破裂速度低于剪切波速度的 60% [[suzuki2011]]。"
      },
      "finding": {
        "en": "Caps of 2 and 2.5 km/s fit 12.2 % and 4.1 % worse than our 3.125 km/s model; 5 and 6 km/s fit about 5 % better, with no upper bound. We keep the model: peak slip 0.4–0.8 m, selected FF Tmain 15.0 s and t95 25.9 s. A cap is not a rupture speed.",
        "zh": "与 3.125 km/s 模型相比，2 与 2.5 km/s 上限拟合差 12.2% 与 4.1%；5 与 6 km/s 好约 5%，无上界。保留该模型：最大滑动 0.4–0.8 m，选定 FF 模型的 Tmain 为 15.0 秒、t95 为 25.9 秒。上限不等于破裂速度。"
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
        "en": "Synthetic tests with the real stations: only H1 should fit worse at high caps, and only H2 should give a clear directional change in pulse width. Not yet run.",
        "zh": "用真实台站做合成检验：只有 H1 在高上限下拟合变差，只有 H2 给出明显的脉宽方向变化。尚未进行。"
      },
      "preSources": [
        "suzuki2011"
      ],
      "postSources": [
        "usgs_us7000myfa"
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
        "en": "Two slabs of different shape lie in this region [[zhangq2017]] [[fan2018]], so the slab orientation cannot be assumed.",
        "zh": "该区有两条形态不同的板片 [[zhangq2017]] [[fan2018]]，因此不能预设板片产状。"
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
        "en": "H1: slip on the steep plane, growing mainly up or down. H2: slip on the gentle plane, growing horizontally. H3: too compact to tell.",
        "zh": "H1：陡倾面滑动，主要向上或向下扩展。H2：缓倾面滑动，水平扩展。H3：震源过于紧凑，无法判断。"
      },
      "test": {
        "en": "H1 predicts different pulse widths for pP and P at one station; H2 predicts a change with azimuth; H3 predicts neither. Not yet run.",
        "zh": "H1 预测同一台站 pP 与 P 脉宽不同；H2 预测随方位变化；H3 两者都不预测。尚未进行。"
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
