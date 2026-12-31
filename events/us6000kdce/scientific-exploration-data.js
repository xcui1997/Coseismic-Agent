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
        "en": "Original sections 1–4 and conclusions: marine geophysics and regional kinematics support a model of trench retreat and upper-plate extension. Linking Loyalty Ridge collision to the ~1.78 Ma spreading age is a proposed reconstruction, not an event-specific measurement.",
        "zh": "原文第 1–4 节及结论：海洋地球物理与区域运动学支持海沟后退和上盘拉张模型；将洛亚尔蒂海岭碰撞与约 1.78 Ma 扩张年龄联系是提出的重建，并非本事件的测量。"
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
        "en": "Original abstract, methods and results: in analyzed outer-rise regions, shallow normal events lie above deeper thrust events; individual event depths require their own constraint.",
        "zh": "原文摘要、方法与结果：所分析外隆起区的浅部正断层事件位于较深逆冲事件之上；单次事件深度需另行约束。"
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
        "en": "Original pp. 2999–3002: water-column oscillations localized near trenches follow P/Pdiff in separate 1995 Chile and 1994 Kurile earthquakes; excitation depends on geometry and spectrum.",
        "zh": "原刊第 2999–3002 页：另两次 1995 年智利与 1994 年千岛地震中，海沟附近水柱振荡跟随 P/Pdiff；激发取决于几何和频谱。"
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
        "en": "Conference abstract. The conference abstract discusses the earlier M7.7 and mentions an M7.1 about one hour later without an event ID; this report’s event occurred approximately 22.9 hours later. The identity of the abstract’s M7.1 is therefore unresolved.",
        "zh": "会议摘要。会议摘要讨论此前的 M7.7，并提到约一小时后的 M7.1，但未给出事件编号；本报告事件发生在约 22.9 小时后，因此摘要所指 M7.1 的身份尚不明确。"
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
    },
    {
      "id": "earthscope2023loyalty",
      "phase": "post",
      "title": "Back Projections for Mww 7.1 Southeast of Loyalty Islands, 20 May 2023",
      "authors": "EarthScope Consortium",
      "journal": "EarthScope Data Products, DOI 10.17611/DP/21186704",
      "date": "2023-05-20",
      "url": "https://doi.org/10.17611/DP/21186704",
      "summary": {
        "en": "Same-event AU and NA BP summaries; waveform inputs may overlap our analysis.",
        "zh": "本事件 AU 与 NA 反投影总结图；波形输入可能与本分析重叠。"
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
        "en": "The selected FF has Tmain 34.7 s, t95 34.2 s and L80 65 km, with three pulses. The saved BP selection has no usable frame before pP; it does not independently confirm the late FF pulse.",
        "zh": "所选 FF 的 Tmain 为 34.7 秒、t95 为 34.2 秒、L80 为 65 km，有三个脉冲。保存的 BP 选择中 pP 前没有可用帧，因此不能独立确认 FF 的晚期脉冲。"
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
        "en": "Compare one- and two-source fits with and without a water layer, on held-out stations and with synthetic resolution tests; a single outcome need not uniquely identify a cause.",
        "zh": "在有无水层条件下比较单源和双源模型的留出台站拟合，并做合成分辨率检验；单项结果未必唯一确定原因。"
      },
      "preSources": [
        "craig2014",
        "ihmle1996"
      ],
      "postSources": [
        "roger2025b",
        "usgs_us6000kdce",
        "earthscope2023loyalty"
      ],
      "researchHighlights": [
        {
          "sourceId": "roger2025b",
          "finding": {
            "en": "None of the finite-fault sources tried for the Mw 7.7 fits all tsunami records.",
            "zh": "用于 Mw 7.7 的各有限断层源都不能完全拟合海啸记录。"
          },
          "learning": {
            "en": "The earlier event’s tsunami mismatch motivates testing alternative sources; it does not select a fault plane for this event.",
            "zh": "此前事件的海啸拟合差异提示检验不同震源，但不能据此为本事件选定断层面。"
          }
        },
        {
          "sourceId": "earthscope2023loyalty",
          "finding": {
            "en": "The external AU and NA summaries emphasize early energy with different spatial patterns.",
            "zh": "外部 AU 与 NA 总结图突出早期能量，但空间形态不同。"
          },
          "learning": {
            "en": "Compare the full array and phase responses before interpreting late FF pulses.",
            "zh": "解释 FF 晚期脉冲前需比较完整阵列及震相响应。"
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
        "en": "In analyzed outer-rise regions, normal-faulting events occur in the upper part of the bending plate and deeper events can be thrusting [[craig2014]].",
        "zh": "在已分析的外隆起区域，正断层地震位于弯曲板块上部，较深处可发生逆冲事件 [[craig2014]]。"
      },
      "finding": {
        "en": "Our W-phase centroid is 6 km and FF moment centroid 25 km; the plane is unresolved. An M6.5 event occurred 1135 s later. Its magnitude-derived moment ratio is 0.126; the effect on long-period records and actual waveform bias remain to be checked.",
        "zh": "本分析 W-phase 矩心为 6 km、FF 矩心为 25 km，节面未分辨。1135 秒后发生 M6.5 地震；按震级估算的矩比为 0.126，其对长周期记录及波形偏差的影响仍需检验。"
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
        "en": "Relocate the sequence and compare depth-phase arrivals against synthetic models for both events, propagating errors and possible overlap; separation below 5 km alone does not prove common faulting.",
        "zh": "联合重定位序列，并比较两次事件的深度震相与合成模型，同时传播误差和可能的窗重叠；相距小于 5 km 本身不能证明同一断层。"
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
