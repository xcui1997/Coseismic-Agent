window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2020-06-18 12:49:53.844 UTC",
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
      "id": "collot1998",
      "phase": "pre",
      "title": "Forearc structures and tectonic regimes at the oblique subduction zone between the Hikurangi Plateau and the southern Kermadec margin",
      "authors": "J.-Y. Collot and B. Davy",
      "journal": "Journal of Geophysical Research: Solid Earth, 103, 623–650",
      "date": "1998-01-10",
      "url": "https://doi.org/10.1029/97jb02474",
      "summary": {
        "en": "Abstract read. Swath bathymetry and geophysical data show a segmented inner trench wall at the southern Kermadec margin. Transcurrent faults cut the lower margin, and strike-slip deformation is linked to strong coupling with the Hikurangi Plateau.",
        "zh": "已读摘要。多波束测深与地球物理资料显示克马德克南段海沟内壁分段。下部边缘被走滑断层切割，走滑变形与希库朗伊高原的强耦合有关。"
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
        "en": "Abstract read. Gravity and topography along trench-parallel ship tracks indicate that flexural rigidity of the Pacific plate falls by 3–5 orders of magnitude from the outer rise to the Kermadec trench axis.",
        "zh": "已读摘要。平行海沟测线的重力与地形表明，太平洋板块的挠曲刚度从外缘隆起到克马德克海沟轴部降低 3–5 个数量级。"
      }
    },
    {
      "id": "oliveira2021",
      "phase": "post",
      "title": "T-wave propagation from the Pacific to the Atlantic: The 2020 Mw7.4 Kermadec Trench earthquake case",
      "authors": "T. C. A. Oliveira, Y.-T. Lin, N. Kushida, S. M. Jesus and P. Nielsen",
      "journal": "JASA Express Letters, 1",
      "date": "2021-12-01",
      "url": "https://doi.org/10.1121/10.0008939",
      "summary": {
        "en": "Abstract read. T-waves from this earthquake were recorded near Ascension Island, 15 127 km away. A 3-D sound model confirms horizontal diffraction at the Drake Passage. No source parameter is given.",
        "zh": "已读摘要。本次地震的 T 波在 15 127 km 外的阿森松岛附近被记录到。三维声传播模型证实其在德雷克海峡发生水平衍射。未给出震源参数。"
      }
    },
    {
      "id": "usgs_us6000ae4n",
      "phase": "post",
      "title": "M 7.4 – south of the Kermadec Islands: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2020-06-18",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us6000ae4n",
      "summary": {
        "en": "Product data read: Mww 7.4, 35.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.4, 35.5 km。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "fault-plane-37",
      "category": {
        "en": "Fault geometry",
        "zh": "断层几何"
      },
      "title": {
        "en": "Which nodal plane ruptured in this strike-slip earthquake?",
        "zh": "这次走滑地震破裂的是哪个节面？"
      },
      "background": {
        "en": "Strike-slip faults are known in the southern Kermadec forearc wedge [[collot1998]], and the incoming Pacific plate is weakened near the trench [[billen2005]].",
        "zh": "已知克马德克南段弧前增生楔内有走滑断层 [[collot1998]]，俯冲的太平洋板块在海沟附近弱化 [[billen2005]]。"
      },
      "finding": {
        "en": "Our kept model uses strike 119° and dip 64°. Three seeds fit the other plane 1.70 % worse. This exceeds this event's seed noise (0.47 %) but not the median noise of the 62 events (2.02 %), so it is only a weak preference of the fit. The single usable back-projection frame, at the epicentre, cannot test it.",
        "zh": "保留模型的走向为 119°、倾角 64°。三个种子对另一节面的拟合差 1.70 %，超过本事件的种子噪声（0.47 %），但低于 62 个事件的噪声中位数（2.02 %），因此只是拟合的弱偏好。唯一可用的反投影帧位于震中，无法检验。"
      },
      "approach": {
        "en": "Relocate the aftershocks with regional New Zealand stations and compare their trend with the two strikes.",
        "zh": "用新西兰区域台站重新定位余震，将其走向与两个节面比较。"
      },
      "hypotheses": {
        "en": "H1: rupture on the plane striking about 119°. H2: rupture on the plane striking about 211°. H3: slip on both planes.",
        "zh": "H1：沿走向约 119° 的节面破裂。H2：沿走向约 211° 的节面破裂。H3：两个节面都有滑动。"
      },
      "test": {
        "en": "H1 and H2 predict aftershock trends about 90° apart; H3 predicts two trends. Not yet run.",
        "zh": "H1 与 H2 预测的余震走向相差约 90°；H3 预测出现两个走向。尚未进行。"
      },
      "preSources": [
        "collot1998",
        "billen2005"
      ],
      "postSources": [
        "usgs_us6000ae4n",
        "oliveira2021"
      ],
      "researchHighlights": [
        {
          "sourceId": "oliveira2021",
          "finding": {
            "en": "T-waves crossed from the Pacific into the Atlantic; the abstract gives no fault plane.",
            "zh": "T 波由太平洋传入大西洋；摘要未给出断层面。"
          },
          "learning": {
            "en": "Hydroacoustic records are independent of our seismic data. Whether they carry source information for this event is still to be tested.",
            "zh": "水声记录独立于我们的地震资料。它们能否提供本事件的震源信息仍待检验。"
          }
        },
        {
          "sourceId": "usgs_us6000ae4n",
          "finding": {
            "en": "The post-event USGS mechanism reports planes striking 211° and 120°.",
            "zh": "震后 USGS 机制给出走向分别为 211° 和 120° 的两个节面。"
          },
          "learning": {
            "en": "Compare both mechanisms and their uncertainties; the agency product is an event result, not pre-event context.",
            "zh": "比较两个机制及其不确定性；机构产品是本次事件结果，不是震前背景。"
          }
        }
      ]
    },
    {
      "id": "composite-37",
      "category": {
        "en": "Source complexity",
        "zh": "震源复杂性"
      },
      "title": {
        "en": "Does the large non-double-couple part mean a composite source?",
        "zh": "较大的非双力偶成分是否意味着复合震源？"
      },
      "background": {
        "en": "Bathymetry shows several fault systems at this margin [[collot1998]], so rupture on more than one fault is plausible.",
        "zh": "海底地形显示该边缘存在多组断层 [[collot1998]]，因此多条断层共同破裂是可能的。"
      },
      "finding": {
        "en": "Our moment tensor has a 56 % non-double-couple part, below our 61.7 % threshold for a source effect. The one-plane model has a later moment-rate peak at 14 s, but its 30–55 s tail changes with the seed. The selected FF model has Tmain 51.5 s and t95 46.8 s. Depth also differs: 38 km in the point source and 18.6 km in the fault model. A composite source is possible but not shown.",
        "zh": "矩张量的非双力偶成分为 56 %，低于我们判定震源效应的 61.7 % 阈值。单一断层模型在 14 秒有第二个矩率峰，但 30–55 秒的尾部随种子变化，选定 FF 模型的 Tmain 为 51.5 秒，t95 为 46.8 秒。深度也不同：点源为 38 km，断层模型为 18.6 km。复合震源可能存在，但尚未证实。"
      },
      "approach": {
        "en": "Invert for two point sources with free mechanisms, then compare with one double couple using the same data.",
        "zh": "反演两个机制自由的点源，并用相同数据与单一双力偶比较。"
      },
      "hypotheses": {
        "en": "H1: two subevents with different mechanisms. H2: one double couple, with the non-double-couple part caused by noise or structure.",
        "zh": "H1：两个机制不同的子事件。H2：单一双力偶，非双力偶成分来自噪声或结构误差。"
      },
      "test": {
        "en": "H1 predicts a clear misfit drop and stable subevent mechanisms when stations are resampled. H2 predicts a similar non-double-couple part in synthetics of one double couple. Not yet run.",
        "zh": "H1 预测拟合差明显下降，且台站重采样时子事件机制稳定。H2 预测单一双力偶的合成数据也出现相近的非双力偶成分。尚未进行。"
      },
      "preSources": [
        "collot1998"
      ],
      "postSources": [
        "usgs_us6000ae4n"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
