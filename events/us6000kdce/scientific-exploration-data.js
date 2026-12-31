window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2023-05-20 01:50:59.158 UTC",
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
      "id": "patriat2015",
      "phase": "pre",
      "title": "Propagation of back‐arc extension into the arc lithosphere in the southern New Hebrides volcanic arc",
      "authors": "M. Patriat et al.",
      "journal": "Geochemistry, Geophysics, Geosystems, 16, 3142–3159",
      "date": "2015-09",
      "url": "https://doi.org/10.1002/2015gc005717",
      "summary": {
        "en": "Abstract read. Marine geophysics at the southern New Hebrides arc: the 90° bend is due to trench retreat, and convergence stays normal to the trench. Loyalty Ridge collision probably started the deformation.",
        "zh": "已读摘要。新赫布里底弧南段的海洋地球物理：90° 弯转源于海沟后退，汇聚方向始终垂直海沟。洛亚蒂海岭碰撞可能引发了变形。"
      }
    },
    {
      "id": "craig2014",
      "phase": "pre",
      "title": "A reassessment of outer-rise seismicity and its implications for the mechanics of oceanic lithosphere",
      "authors": "T. J. Craig, A. Copley and J. Jackson",
      "journal": "Geophysical Journal International, 197, 63–89",
      "date": "2014-02-14",
      "url": "https://doi.org/10.1093/gji/ggu013",
      "summary": {
        "en": "Abstract read. Body-waveform modelling of outer-rise earthquakes worldwide: shallow normal faulting at the top of the plate is separated in depth from deeper thrust faulting.",
        "zh": "已读摘要。全球外缘隆起地震的体波模拟：板块顶部的浅部正断层与更深的逆冲在深度上分开。"
      }
    },
    {
      "id": "ihmle1996",
      "phase": "pre",
      "title": "Monochromatic body waves excited by great subduction zone earthquakes",
      "authors": "P. F. Ihmlé and R. Madariaga",
      "journal": "Geophysical Research Letters, 23, 2999–3002",
      "date": "1996-10-15",
      "url": "https://doi.org/10.1029/96gl02892",
      "summary": {
        "en": "Abstract read. Long single-frequency waves after P in two great subduction earthquakes come from the trench and are explained by oscillation of the water column.",
        "zh": "已读摘要。两次俯冲带大地震 P 波后的长时间单频波来自海沟，可用水层振荡解释。"
      }
    },
    {
      "id": "roger2025b",
      "phase": "post",
      "title": "The 2023 South Vanuatu doublet of earthquakes and tsunamis: observations, numerical simulations and gray areas",
      "authors": "J. Roger, A. Gusman, Y. Faugère, L. Rolland, H. Hébert, B. Delouis and A. O'Kane",
      "journal": "EGU General Assembly, conference abstract",
      "date": "2025-03-18",
      "url": "https://doi.org/10.5194/egusphere-egu25-7571",
      "summary": {
        "en": "Abstract read. Mainly about the Mw 7.7 outer-rise event of 19 May 2023. It calls this Mw 7.1 an aftershock “~1 hour” later; catalogue origin times give about 22.9 h.",
        "zh": "已读摘要。主要研究 2023 年 5 月 19 日 Mw 7.7 外缘隆起地震。称本次 Mw 7.1 为约 1 小时后的余震；目录发震时刻给出约 22.9 小时。"
      }
    },
    {
      "id": "usgs_us6000kdce",
      "phase": "post",
      "title": "M 7.1 – southeast of the Loyalty Islands: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2023-05-20",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us6000kdce",
      "summary": {
        "en": "Product data read: Mww 7.1, 25.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.1, 25.5 km。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "long-source",
      "category": {
        "en": "Outer-rise faulting",
        "zh": "外缘隆起断层"
      },
      "title": {
        "en": "Why does this M<sub>w</sub> 7.1 normal-faulting event look long?",
        "zh": "为何这次 M<sub>w</sub> 7.1 正断层地震显得很长？"
      },
      "background": {
        "en": "Bending makes shallow normal faults at the outer rise [[craig2014]]. Near trenches, the water layer can also add long oscillations after P [[ihmle1996]].",
        "zh": "板块弯曲在外缘隆起产生浅部正断层 [[craig2014]]。在海沟附近，水层还会在 P 波后产生长时间振荡 [[ihmle1996]]。"
      },
      "finding": {
        "en": "The selected FF model has Tmain 34.7 s and t95 34.2 s, with L80 65 km. It has three separate pulses. Both 45° planes fit equally well. No back-projection frame precedes pP, so nothing independent supports the late moment.",
        "zh": "选定 FF 模型的 Tmain 为 34.7 秒、t95 为 34.2 秒，L80 为 65 km。它有三个分开的脉冲。两个 45° 节面拟合相当。没有早于 pP 的反投影帧，因此晚期矩没有独立支持。"
      },
      "approach": {
        "en": "Fit the same waveforms with a water layer in the Green’s functions, and with one or two fault planes.",
        "zh": "用含水层的格林函数，以及一个或两个断层面，重新拟合同一波形。"
      },
      "hypotheses": {
        "en": "H1: one long normal fault. H2: two normal faults with opposite dip, broken in turn. H3: water-layer waves mapped into late slip.",
        "zh": "H1：一条长正断层。H2：两条倾向相反的正断层先后破裂。H3：水层波被映射为晚期滑动。"
      },
      "test": {
        "en": "H3 predicts that the late moment vanishes with a water layer. H2 predicts a clear misfit gain for two planes and two aftershock trends; H1 predicts neither. Not yet run.",
        "zh": "H3 预测加入水层后晚期矩消失。H2 预测双断层面明显降低误差并出现两条余震带；H1 两者都不预测。尚未进行。"
      },
      "preSources": [
        "craig2014",
        "ihmle1996"
      ],
      "postSources": [
        "roger2025b",
        "usgs_us6000kdce"
      ],
      "researchHighlights": [
        {
          "sourceId": "roger2025b",
          "finding": {
            "en": "None of the finite-fault sources tried for the Mw 7.7 fits all tsunami records.",
            "zh": "用于 Mw 7.7 的各有限断层源都不能完全拟合海啸记录。"
          },
          "learning": {
            "en": "Fault geometry is uncertain for the whole sequence, so both dips should be kept here too.",
            "zh": "整个序列的断层几何都不确定，因此本事件也应保留两种倾向。"
          }
        }
      ]
    },
    {
      "id": "sequence-link",
      "category": {
        "en": "Earthquake sequence",
        "zh": "地震序列"
      },
      "title": {
        "en": "Is this event on the fault of the M7.7 one day earlier?",
        "zh": "本事件是否与一天前的 M7.7 位于同一断层？"
      },
      "background": {
        "en": "Outer-rise normal faults are confined to the top of the bending plate [[craig2014]].",
        "zh": "外缘隆起正断层局限于弯曲板块顶部 [[craig2014]]。"
      },
      "finding": {
        "en": "Our depths disagree (W-phase 6 km, finite fault 25 km) and the plane is unresolved. An M6.5 19 min later lies in our long-period windows; it could raise Mw 7.17 by at most 0.03.",
        "zh": "本分析深度不一致（W-phase 6 km，有限断层 25 km），节面未分辨。19 分钟后的 M6.5 位于长周期窗内，最多使 Mw 7.17 偏高 0.03。"
      },
      "approach": {
        "en": "Relocate the sequence together and use depth phases to fix the depths.",
        "zh": "对整个序列联合重定位，并用深度震相确定深度。"
      },
      "hypotheses": {
        "en": "H1: re-rupture or extension of the M7.7 fault. H2: a neighbouring outer-rise fault. H3: a deeper fault below the bending-related normal faults.",
        "zh": "H1：M7.7 断层的再破裂或延伸。H2：相邻的外缘隆起断层。H3：位于弯曲正断层之下的更深断层。"
      },
      "test": {
        "en": "Relative locations with errors below 5 km separate H1 from H2; pP and sP delays separate H3. Not yet run.",
        "zh": "误差小于 5 km 的相对定位可区分 H1 与 H2；pP 与 sP 时差可区分 H3。尚未进行。"
      },
      "preSources": [
        "craig2014",
        "patriat2015"
      ],
      "postSources": [
        "roger2025b",
        "usgs_us6000kdce"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
