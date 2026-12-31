window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2023-04-24 00:41:55.894 UTC",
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
      "id": "todd2013",
      "phase": "pre",
      "title": "The 2011 Northern Kermadec earthquake doublet and subduction zone faulting interactions",
      "authors": "E. K. Todd and T. Lay",
      "journal": "Journal of Geophysical Research: Solid Earth, 118, 249–261",
      "date": "2013-01",
      "url": "https://doi.org/10.1029/2012jb009711",
      "summary": {
        "en": "Paper sections 3–5: the 2011 normal and thrust events were a different intraslab doublet; their aftershocks and modelled interface stress changes provide regional context.",
        "zh": "论文第 3–5 节：2011 年正断与逆冲事件为另一组板内双震；其余震及模拟的界面应力变化提供区域背景。"
      }
    },
    {
      "id": "bonnardot2007",
      "phase": "pre",
      "title": "Seismicity and state of stress within the overriding plate of the Tonga-Kermadec subduction zone",
      "authors": "M.-A. Bonnardot, M. Régnier, E. Ruellan, C. Christova and E. Tric",
      "journal": "Tectonics, 26",
      "date": "2007-10",
      "url": "https://doi.org/10.1029/2006tc002044",
      "summary": {
        "en": "Paper sections 1–2 and 6: seismicity and moment tensors show upper-plate stress segmentation along Tonga–Kermadec.",
        "zh": "论文第 1–2、6 节：地震活动及矩张量显示汤加—克马德克上覆板块应力分段。"
      }
    },
    {
      "id": "hirose2019",
      "phase": "pre",
      "title": "Tidal Forcing of Interplate Earthquakes Along the Tonga-Kermadec Trench",
      "authors": "F. Hirose, K. Maeda and O. Kamigaichi",
      "journal": "Journal of Geophysical Research: Solid Earth, 124, 10498–10521",
      "date": "2019-10",
      "url": "https://doi.org/10.1029/2019jb018088",
      "summary": {
        "en": "Methods and section 5: a population study of 661 interplate events finds a correlation with tidal normal stress, with regional variation.",
        "zh": "方法及第 5 节：661 个板间地震的统计显示地震活动与潮汐法向应力相关，且存在区域变化。"
      }
    },
    {
      "id": "usgs_us6000k6mg",
      "phase": "post",
      "title": "M 7.1 – Kermadec Islands, New Zealand: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2023-04-24",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us6000k6mg",
      "summary": {
        "en": "Product data read: Mww 7.1, 50.5 km; finite fault peak slip 1.28 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.1, 50.5 km；有限断层最大滑动 1.28 m。仅作对照。"
      }
    },
    {
      "id": "earthscope2023kermadec",
      "phase": "post",
      "title": "Back Projections for Mww 7.1 Kermadec Islands, 24 April 2023",
      "authors": "EarthScope Consortium",
      "journal": "EarthScope Data Products, DOI 10.17611/DP/21117821",
      "date": "2023-04-24",
      "url": "https://doi.org/10.17611/DP/21117821",
      "summary": {
        "en": "Same-event AU and NA BP summary figures.",
        "zh": "本事件 AU 与 NA 反投影总结图。"
      }
    }
  ],
  "questions": [
    {
      "id": "interface-or-slab",
      "category": {
        "en": "Fault plane",
        "zh": "断层面"
      },
      "title": {
        "en": "Did the plate interface slip, or a steep fault inside a plate?",
        "zh": "滑动发生在板块界面，还是板块内的陡断层？"
      },
      "background": {
        "en": "Todd and Lay studied a 1976 interplate doublet and the 2011 intraslab doublet in northern Kermadec [[todd2013]].",
        "zh": "Todd 和 Lay 研究了北克马德克 1976 年板间双震与 2011 年板内双震 [[todd2013]]。"
      },
      "finding": {
        "en": "Our lower-misfit plane is steep (strike 23°, dip 56°) and dips east, opposite to the subduction direction. The west-dipping plane is only 1.0 % worse, against 4.0 % noise. The slip centroid at 48 km could be on the interface or in the slab.",
        "zh": "我们拟合较好的是陡面（走向 23°、倾角 56°），向东倾，与俯冲方向相反。向西倾的面只差 1.0%，噪声为 4.0%。滑动质心深 48 km，可能在界面上，也可能在板片内。"
      },
      "approach": {
        "en": "Compare the west-dipping plane with the local interface dip and relocate aftershocks with island and regional stations.",
        "zh": "将西倾面与当地界面倾角比较，并用岛屿及区域台站重定位余震。"
      },
      "hypotheses": {
        "en": "H1: slip on the west-dipping interface. H2: slip on an east-dipping fault inside the slab.",
        "zh": "H1：滑动发生在向西倾的界面上。H2：滑动发生在板片内向东倾的断层上。"
      },
      "test": {
        "en": "Relocate aftershocks and compare their uncertainty volumes with both fault planes and plausible slab-interface geometries.",
        "zh": "对余震重定位，将不确定范围与两个断层面及可能的板块界面几何比较。"
      },
      "preSources": [
        "todd2013"
      ],
      "postSources": [
        "usgs_us6000k6mg"
      ]
    },
    {
      "id": "late-bump",
      "category": {
        "en": "Source duration",
        "zh": "震源持续时间"
      },
      "title": {
        "en": "Is there a second source 30–45 s after the start?",
        "zh": "起始后 30–45 秒是否存在第二个震源？"
      },
      "background": {
        "en": "The 2011 intraslab doublet was followed by aftershocks on minute-to-hour time scales [[todd2013]]; the 30–45 s feature in this event is a separate test.",
        "zh": "2011 年板内双震后的余震发生在数分钟至数小时尺度 [[todd2013]]；本事件 30–45 秒的特征需要单独检验。"
      },
      "finding": {
        "en": "The selected A model has Tmain 14.5 s and t95 35.8 s. A 25.1 s subfault-onset cap yields t95 28.8 s and data-misfit change +1.28% relative to the three-seed A-grid control mean.",
        "zh": "所选 A 模型的 Tmain 为 14.5 秒、t95 为 35.8 秒。25.1 秒子断层起始时间上限得到 t95 28.8 秒，相对三种子 A 网格对照均值的数据误差变化 +1.28%。"
      },
      "approach": {
        "en": "Add a second point source at 30–45 s and search its position and mechanism with P and SH waves.",
        "zh": "在 30–45 秒加入第二个点源，用 P 与 SH 波搜索其位置与机制。"
      },
      "hypotheses": {
        "en": "H1: a real late subevent. H2: unmodelled depth phases or structure near the source.",
        "zh": "H1：真实的晚期子事件。H2：未模拟的深度震相或震源附近结构。"
      },
      "test": {
        "en": "H1 predicts one stable position and a gain at most stations; H2 predicts a time shift that follows depth-phase delays. Not yet run.",
        "zh": "H1 预测位置稳定且多数台站拟合改善；H2 预测时间偏移随深度震相延迟变化。尚未进行。"
      },
      "preSources": [
        "todd2013"
      ],
      "postSources": [
        "usgs_us6000k6mg",
        "earthscope2023kermadec"
      ],
      "researchHighlights": [
        {
          "sourceId": "earthscope2023kermadec",
          "finding": {
            "en": "The AU and NA summary figures mark early local maxima rather than a separate 30–45 s maximum.",
            "zh": "AU 与 NA 总结图标出早期局部峰，并未标出 30–45 秒独立峰。"
          },
          "learning": {
            "en": "Weaker late energy, detection thresholds, shared waveforms and depth phases should be considered in a joint test.",
            "zh": "综合检验时应考虑较弱晚期能量、检测门槛、共享波形及深度震相。"
          }
        }
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
