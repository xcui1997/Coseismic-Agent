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
        "en": "Abstract read. Two 2011 intraslab events (Mw 7.6 normal, Mw 7.4 thrust) lay seaward of a coupled megathrust that last broke in 1976. The doublet may have advanced a future megathrust event.",
        "zh": "已读摘要。2011 年两次板内事件（Mw 7.6 正断层、Mw 7.4 逆冲）位于 1976 年曾破裂的耦合界面的向海一侧；该双震可能使未来的界面大震提前。"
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
        "en": "Abstract read. Global seismicity and focal mechanisms show that the stress state of the upper plate varies along Tonga–Kermadec, with a major boundary linked to the Louisville Seamount Chain.",
        "zh": "已读摘要。全球地震活动与震源机制显示，汤加—克马德克上覆板块的应力状态沿弧变化，主要分界与路易斯维尔海山链有关。"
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
        "en": "Abstract read. Interplate earthquakes along the trench tend to occur when tidal stress promotes slip; the correlation is strongest near 20–22°S and 27–29°S.",
        "zh": "已读摘要。沿海沟的板间地震倾向于在潮汐应力促进滑动时发生；相关性在南纬 20–22° 与 27–29° 附近最强。"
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
        "en": "The northern Kermadec interface is thought to be coupled and last had large thrust earthquakes in 1976. Thrust faulting also occurs inside the Pacific plate, as in October 2011 [[todd2013]].",
        "zh": "克马德克北段界面被认为处于耦合状态，上一次大型逆冲地震在 1976 年。太平洋板块内部也有逆冲断层活动，如 2011 年 10 月 [[todd2013]]。"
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
        "todd2013",
        "hirose2019"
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
        "en": "In 2011 the first event was followed by aftershocks in the slab within minutes and near the interface within hours [[todd2013]]. Early triggered slip is therefore plausible here.",
        "zh": "2011 年第一次事件后数分钟内板片中即有余震，数小时内界面附近也有余震 [[todd2013]]，因此该区可能出现早期触发滑动。"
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
