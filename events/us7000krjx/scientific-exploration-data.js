window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2023-08-28 19:55:30.875 UTC",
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
      "id": "widiyantoro1996",
      "phase": "pre",
      "title": "Structure and Evolution of Lithospheric Slab Beneath the Sunda Arc, Indonesia",
      "authors": "S. Widiyantoro and R. van der Hilst",
      "journal": "Science, 271, 1566–1570",
      "date": "1996-03-15",
      "url": "https://doi.org/10.1126/science.271.5255.1566",
      "summary": {
        "en": "Original pp. 1566–1570: regional tomography images a continuous Java slab toward the lower mantle with a local deflection; the model is not a 2023 rupture measurement.",
        "zh": "原刊第 1566–1570 页：区域层析成像显示爪哇板片连续延伸向下地幔并局部偏折；模型并非 2023 年破裂观测。"
      }
    },
    {
      "id": "cardwell1978",
      "phase": "pre",
      "title": "Geometry of the subducted lithosphere beneath the Banda Sea in eastern Indonesia from seismicity and fault plane solutions",
      "authors": "R. K. Cardwell and B. L. Isacks",
      "journal": "Journal of Geophysical Research: Solid Earth, 83, 2825–2838",
      "date": "1978-06-10",
      "url": "https://doi.org/10.1029/jb083ib06p02825",
      "summary": {
        "en": "Original pp. 2825–2838: regional hypocentres and 41 new or published mechanisms support an interpreted curved Banda slab to about 600 km. The regional interpretation does not determine this event’s fault or stress.",
        "zh": "原刊第 2825–2838 页：区域震源与 41 个新测或已发表震源机制支持弯曲的班达板片延伸至约 600 km 的解释；该区域解释不能确定本事件断层或应力。"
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
        "en": "Original methods and discussion: teleseismic P back-projection of selected deep earthquakes gives speeds below 60% of shear velocity outside 530–610 km; this is a sample result, not a universal cap.",
        "zh": "原文方法与讨论：对选定深震进行远震 P 波反投影，530–610 km 以外的速度低于剪切波速的 60%；这是样本结果，并非普适速度上限。"
      }
    },
    {
      "id": "hasanah2024",
      "phase": "post",
      "title": "The new insight of tectonic setting in Sunda–Banda transition zone using tomography seismic. Case study: 7.1 M deep earthquake 29 August 2023",
      "authors": "M. U. Hasanah, P. Supendi, A. D. Nugraha, S. Widiyantoro and F. Syaifuddin",
      "journal": "Open Geosciences, 16, 20220710",
      "date": "2024-11-09",
      "url": "https://doi.org/10.1515/geo-2022-0710",
      "summary": {
        "en": "Full text: 1964–2020 P arrivals yield regional tomography; the 2023 event is compared with the imaged high-velocity anomaly.",
        "zh": "全文：用 1964–2020 年 P 波到时进行区域层析，将 2023 年事件与高速异常比较。"
      }
    },
    {
      "id": "hubbard2023b",
      "phase": "post",
      "title": "Ultra-deep M7.1 earthquake in Indonesia shakes Bali",
      "authors": "J. Hubbard and K. Bradley",
      "journal": "Earthquake Insights (not peer reviewed)",
      "date": "2023-08-29",
      "url": "https://doi.org/10.62481/07470e45",
      "summary": {
        "en": "Title only. The title calls the event ultra-deep; no parameter was read.",
        "zh": "仅见题名。题名称其为超深地震；未读到参数。"
      }
    },
    {
      "id": "usgs_us7000krjx",
      "phase": "post",
      "title": "M 7.1 – 180 km NNE of Gili Air, Indonesia: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2023-08-28",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000krjx",
      "summary": {
        "en": "Product data read: Mww 7.1, 520.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.1, 520.5 km。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "stress-500km",
      "category": {
        "en": "Stress in the slab",
        "zh": "板片内应力"
      },
      "title": {
        "en": "Does this event show slab pull or down-dip compression?",
        "zh": "本事件反映板片拖曳还是沿倾向压缩？"
      },
      "background": {
        "en": "Tomography images a slab beneath Java [[widiyantoro1996]]; earthquakes outline a bent Banda slab farther east to about 600 km [[cardwell1978]]. Local slab dip is one constraint on stress interpretation.",
        "zh": "层析成像显示爪哇下方的板片 [[widiyantoro1996]]；更东侧地震勾画出深约 600 km 的弯曲班达板片 [[cardwell1978]]。当地板片倾角是解释应力的一项约束。"
      },
      "finding": {
        "en": "Our nodal planes dip 44° and 46° with near-normal rake, placing the P axis close to vertical. Its relation to slab geometry requires the local dip; a focal-mechanism axis alone is not a direct measurement of the full stress field.",
        "zh": "本分析两个节面倾角分别为 44° 与 46°、滑动角接近正断，P 轴接近垂直；需要局部板片倾角才能比较二者方向。单次机制轴不是完整应力场的直接测量。"
      },
      "approach": {
        "en": "Rotate the moment tensors of nearby deep earthquakes into the local slab frame.",
        "zh": "将邻近深震的矩张量旋转到局部板片坐标系。"
      },
      "hypotheses": {
        "en": "H1: down-dip compression. H2: down-dip extension from slab pull. H3: local bending, with axes that change across the slab.",
        "zh": "H1：沿倾向压缩。H2：板片拖曳造成的沿倾向拉张。H3：局部弯曲，应力轴随板片内位置变化。"
      },
      "test": {
        "en": "H1 puts the pressure axis, H2 the tension axis, within about 30° of the dip direction; H3 predicts a change between the upper and lower slab. Not yet run.",
        "zh": "H1 要求压力轴、H2 要求张力轴与倾向夹角在约 30° 内；H3 预测板片上下部之间有变化。尚未进行。"
      },
      "preSources": [
        "widiyantoro1996",
        "cardwell1978"
      ],
      "postSources": [
        "hasanah2024",
        "usgs_us7000krjx"
      ],
      "researchHighlights": [
        {
          "sourceId": "hasanah2024",
          "finding": {
            "en": "The study associates the event with a regional high-velocity anomaly and proposes slab pull and phase transformation as possible explanations.",
            "zh": "该研究将事件与区域高速异常联系起来，并提出板片拖曳和相变等可能解释。"
          },
          "learning": {
            "en": "Test the mechanism against independently estimated local slab geometry and material properties.",
            "zh": "结合独立估计的局部板片几何和物质性质，检验可能机制。"
          }
        }
      ]
    },
    {
      "id": "speed-500km",
      "category": {
        "en": "Deep earthquake rupture",
        "zh": "深震破裂过程"
      },
      "title": {
        "en": "Was the rupture slow, as proposed for this depth?",
        "zh": "破裂是否如该深度的推测那样缓慢？"
      },
      "background": {
        "en": "A selected deep-earthquake back-projection sample reported speeds below 60% of shear velocity outside 530–610 km [[suzuki2011]]; our event is at about 500 km.",
        "zh": "一组选定深震的反投影结果显示，530–610 km 以外的破裂速度低于剪切波速的 60% [[suzuki2011]]；本事件约在 500 km。"
      },
      "finding": {
        "en": "A 2 km/s cap fits 12.9 % worse and 6 km/s 3.1 % better than our 3.125 km/s model (noise 2.0 %). A cap is not a measured speed, the source is compact (L80 31 km), and there is no back-projection.",
        "zh": "与 3.125 km/s 模型相比，2 km/s 上限拟合差 12.9%，6 km/s 好 3.1%（噪声 2.0%）。上限不是实测速度；震源紧凑（L80 31 km），且无反投影。"
      },
      "approach": {
        "en": "Measure P and S pulse widths against direction and fit a moving source.",
        "zh": "测量 P 与 S 脉冲宽度随方向的变化，拟合移动震源。"
      },
      "hypotheses": {
        "en": "H1: slow rupture, below 60 % of the shear-wave speed. H2: faster rupture. H3: a nearly stationary source, for which speed has no meaning.",
        "zh": "H1：慢破裂，低于剪切波速度的 60%。H2：更快的破裂。H3：近于静止的震源，速度无意义。"
      },
      "test": {
        "en": "H1 and H2 predict width changes with direction of different size; H3 predicts none beyond the noise. Not yet run.",
        "zh": "H1 与 H2 预测大小不同的方向性变化；H3 预测无超出噪声的变化。尚未进行。"
      },
      "preSources": [
        "suzuki2011"
      ],
      "postSources": [
        "usgs_us7000krjx"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
