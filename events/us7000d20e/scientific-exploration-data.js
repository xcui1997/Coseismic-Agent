window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2021-01-21 12:23:04.255 UTC",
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
      "id": "lallemand1998",
      "phase": "pre",
      "title": "Genetic relations between the central and southern Philippine Trench and the Sangihe Trench",
      "authors": "S. E. Lallemand, M. Popoff, J.-P. Cadet, A.-G. Bader, M. Pubellier, C. Rangin and B. Deffontaines",
      "journal": "Journal of Geophysical Research: Solid Earth, 103, 933–950",
      "date": "1998-01-10",
      "url": "https://doi.org/10.1029/97jb02620",
      "summary": {
        "en": "Abstract read. Marine survey and seismicity near 6°N: part of the Halmahera arc is subducted beneath the Sangihe margin, seismicity is concentrated beneath the Miangas–Talaud Ridge, and the southern Philippine Trench is slowing.",
        "zh": "已读摘要。6°N 附近的海洋调查与地震活动：哈马黑拉弧的一段俯冲到桑义赫边缘之下，地震集中于米昂阿斯—塔劳海岭之下，菲律宾海沟南段的俯冲减慢。"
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
        "en": "Original sections 3–5: P tomography traces the Philippine Sea slab to 450–600 km in three regional profiles; one profile has limited resolution.",
        "zh": "原文第 3–5 节：P 波层析在三条区域剖面将菲律宾海板片追踪至 450–600 km；另有一条剖面分辨率有限。"
      }
    },
    {
      "id": "zhangq2017",
      "phase": "pre",
      "title": "Geodynamics of divergent double subduction: 3‐D numerical modeling of a Cenozoic example in the Molucca Sea region, Indonesia",
      "authors": "Q. Zhang, F. Guo, L. Zhao and Y. Wu",
      "journal": "Journal of Geophysical Research: Solid Earth, 122, 3977–3998",
      "date": "2017-05",
      "url": "https://doi.org/10.1002/2017jb013991",
      "summary": {
        "en": "Original sections 3–4: numerical 3-D double-subduction experiments vary slab geometry and boundary conditions; they are scenarios, not an individual event image.",
        "zh": "原文第 3–4 节：三维双向俯冲数值实验改变板片几何与边界条件；是模拟情景而非单次事件成像。"
      }
    },
    {
      "id": "usgs_us7000d20e",
      "phase": "post",
      "title": "M 7.0 – 211 km SE of Pondaguitan, Philippines: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2021-01-21",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000d20e",
      "summary": {
        "en": "Product data read: Mww 7.0, 80.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 80.5 km。仅作对照。"
      }
    },
    {
      "id": "madlazim2024",
      "phase": "post",
      "title": "Implementing and evaluating an automatic centroid moment tensor procedure for the Indonesia region and surrounding areas",
      "authors": "Madlazim et al.",
      "journal": "Earth and Planetary Physics, 8, 609–620",
      "date": "2024",
      "url": "https://doi.org/10.26464/epp2024039",
      "summary": {
        "en": "Full article: the 2021 Talaud event is listed in Tables 2 and 3.",
        "zh": "全文：表 2 与表 3 列出 2021 年塔劳群岛事件。"
      }
    }
  ],
  "questions": [
    {
      "id": "which-slab",
      "category": {
        "en": "Slab collision",
        "zh": "板片碰撞"
      },
      "title": {
        "en": "In which slab did this 80 km deep earthquake occur?",
        "zh": "这次 80 km 深的地震发生在哪条板片内？"
      },
      "background": {
        "en": "Regional tomography and numerical reconstructions describe Philippine Sea and Molucca slab systems [[fan2018]] [[zhangq2017]]; a marine study proposes subducted arc material [[lallemand1998]]. Their local geometry at this ~80 km hypocentre needs testing.",
        "zh": "区域层析与数值重建描述菲律宾海和马鲁古板片系统 [[fan2018]] [[zhangq2017]]；海上研究还提出岛弧物质俯冲 [[lallemand1998]]。这些结构在本次约 80 km 震源处的几何需检验。"
      },
      "finding": {
        "en": "Our FF moment centroid is at 82.1 km and the W-phase centroid at 90 km. The mechanism is reverse, with nodal planes dipping 67° and 25°; the far-field fit does not resolve the plane.",
        "zh": "本分析 FF 矩心为 82.1 km、W-phase 矩心为 90 km。机制为逆断，两个节面分别倾 67° 与 25°；远场拟合尚未分辨断层面。"
      },
      "approach": {
        "en": "Relocate regional earthquakes at 50–150 km depth and map the slab surfaces around the hypocentre.",
        "zh": "重定位区域内 50–150 km 深的地震，圈定震源周围的板片面。"
      },
      "hypotheses": {
        "en": "H1: inside the Philippine Sea slab. H2: inside the Molucca Sea plate. H3: at the contact between two bodies.",
        "zh": "H1：菲律宾海板片内。H2：马鲁古海板块内。H3：两块体的接触面上。"
      },
      "test": {
        "en": "H1 and H2 predict aftershocks inside one dipping band with opposite dips. H3 predicts aftershocks along a plane between two bands, parallel to one nodal plane. Not yet run.",
        "zh": "H1 与 H2 预测余震位于单一倾斜带内，但倾向相反。H3 预测余震沿两带之间的面分布，并平行于一个节面。尚未进行。"
      },
      "preSources": [
        "lallemand1998",
        "fan2018",
        "zhangq2017"
      ],
      "postSources": [
        "usgs_us7000d20e",
        "madlazim2024"
      ],
      "researchHighlights": [
        {
          "sourceId": "madlazim2024",
          "finding": {
            "en": "The published regional CMT has a nodal plane of 189°/73°/97°.",
            "zh": "发表的区域 CMT 给出一个节面 189°/73°/97°。"
          },
          "learning": {
            "en": "Compare mechanisms and independent depth estimates before relating the event to a slab.",
            "zh": "结合独立深度估计比较机制，再判断事件与板片的关系。"
          }
        }
      ]
    },
    {
      "id": "weak-tail",
      "category": {
        "en": "Rupture duration",
        "zh": "破裂持续时间"
      },
      "title": {
        "en": "Is the weak moment near 30 s part of the source?",
        "zh": "约 30 秒处的弱矩释放是否属于震源？"
      },
      "background": {
        "en": "Several dipping slabs lie around the source [[fan2018]], so waves can bounce or bend near it.",
        "zh": "震源周围有多条倾斜板片 [[fan2018]]，波在近源处可能反射或弯折。"
      },
      "finding": {
        "en": "The selected FF model has Tmain 15.6 s and t95 30.7 s. The late bump disappears with a 6 km/s cap, which fits 2.7 % better (noise 1.9 %), only a weak gain. We retain the model. No array passes the resolution check.",
        "zh": "选定 FF 模型的 Tmain 为 15.6 秒、t95 为 30.7 秒。采用 6 km/s 上限时晚期小峰消失，拟合好 2.7%（噪声 1.9%），改善很弱。保留本分析模型。没有台阵通过分辨率检查。"
      },
      "approach": {
        "en": "Compare the late signal between stations and against a nearby smaller event of similar mechanism.",
        "zh": "比较各台站的晚期信号，并与机制相近的邻近小震对比。"
      },
      "hypotheses": {
        "en": "H1: a real late subevent. H2: waves scattered by structure near the source. H3: a by-product of the speed cap.",
        "zh": "H1：真实的晚期子事件。H2：近源结构散射的波。H3：速度上限的副产物。"
      },
      "test": {
        "en": "H2 predicts the same late signal in the smaller event; H1 does not. H3 predicts that it vanishes with any looser cap while the residuals stay the same. Not yet run.",
        "zh": "H2 预测小震中有相同的晚期信号，H1 则无。H3 预测放宽上限后其消失而残差不变。尚未进行。"
      },
      "preSources": [
        "fan2018"
      ],
      "postSources": [
        "usgs_us7000d20e"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
