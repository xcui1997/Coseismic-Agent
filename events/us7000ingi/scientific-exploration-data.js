window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2022-11-09 09:51:04.068 UTC",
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
      "id": "liu2021",
      "phase": "pre",
      "title": "Tonga Slab Morphology and Stress Variations Controlled by a Relic Slab: Implications for Deep Earthquakes in the Tonga-Fiji Region",
      "authors": "H. Liu, M. Gurnis, W. Leng, Z. Jia and Z. Zhan",
      "journal": "Geophysical Research Letters, 48",
      "date": "2021-04-09",
      "url": "https://doi.org/10.1029/2020gl091331",
      "summary": {
        "en": "Abstract read. Geodynamic models suggest that a relic slab from the Vanuatu Trench collides with the Tonga slab and controls its steeper dip and transition-zone earthquakes; about two-thirds of global deep-focus earthquakes occur here.",
        "zh": "已读摘要。地球动力学模型表明，来自瓦努阿图海沟的残留板片与汤加板片碰撞，控制其较陡倾角与过渡带地震；全球约三分之二的深源地震发生于此。"
      }
    },
    {
      "id": "yu2012",
      "phase": "pre",
      "title": "Deep-Focus Repeating Earthquakes in the Tonga-Fiji Subduction Zone",
      "authors": "W.-C. Yu and L. Wen",
      "journal": "Bulletin of the Seismological Society of America, 102, 1829–1849",
      "date": "2012-08-01",
      "url": "https://doi.org/10.1785/0120110272",
      "summary": {
        "en": "Abstract read. Among similar deep earthquakes at 480–650 km depth, only one pair appears to re-rupture the same fault; the other pairs are offset or do not overlap.",
        "zh": "已读摘要。在 480–650 km 深处的相似深震中，只有一对似乎在同一断层上重复破裂；其余地震对相互错开或不重叠。"
      }
    },
    {
      "id": "duputel2012",
      "phase": "pre",
      "title": "W phase source inversion for moderate to large earthquakes (1990-2010)",
      "authors": "Z. Duputel, L. Rivera, H. Kanamori and G. Hayes",
      "journal": "Geophysical Journal International, 189, 1125–1147",
      "date": "2012-03-27",
      "url": "https://doi.org/10.1111/j.1365-246x.2012.05419.x",
      "summary": {
        "en": "Abstract read. W-phase solutions for 815 earthquakes agree well with Global CMT; when a large earthquake occurs shortly before the target, its synthetics are subtracted before the inversion.",
        "zh": "已读摘要。815 次地震的 W 震相解与 Global CMT 吻合良好；若目标地震前不久有另一大地震，则先减去其合成波形再反演。"
      }
    },
    {
      "id": "usgs_us7000ingi",
      "phase": "post",
      "title": "M 7.0 – south of the Fiji Islands: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2022-11-09",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000ingi",
      "summary": {
        "en": "Product data read: Mwb 7.0, 657 km. Comparison only.",
        "zh": "已读产品数据：Mwb 7.0, 657 km。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "overlapping-events",
      "category": {
        "en": "Overlapping earthquakes",
        "zh": "地震重叠"
      },
      "title": {
        "en": "How much do two nearby large earthquakes change our magnitude?",
        "zh": "附近两次大地震对本分析震级有多大影响？"
      },
      "background": {
        "en": "W-phase waveforms may be disturbed by an earlier large earthquake. Duputel et al. modeled and subtracted earlier-event synthetics in such cases [[duputel2012]].",
        "zh": "W-phase 波形可能受到先前大震扰动。Duputel 等在这类情形下模拟并减去前一事件合成波形 [[duputel2012]]。"
      },
      "finding": {
        "en": "An M6.8 occurred 741 s before the target. The saved ak135 test predicts its direct P/S outside all 30 body-wave windows; coda, other phases and W-phase remain to be checked. The possible magnitude bias is unquantified.",
        "zh": "目标事件前 741 秒发生 M6.8。保存的 ak135 检验预测其直达 P/S 均在 30 条体波窗外；尾波、其他震相与 W-phase 仍需检查，可能的震级偏差尚未量化。"
      },
      "approach": {
        "en": "Invert the three earthquakes together, or subtract synthetics of the M 6.8 and M 6.6 events before the W-phase inversion.",
        "zh": "联合反演三次地震，或在 W 震相反演前减去 M 6.8 与 M 6.6 地震的合成波形。"
      },
      "hypotheses": {
        "en": "H1: prior-event coda or long-period energy changes the inversion. H2: its effect on the selected records is small.",
        "zh": "H1：前一事件尾波或长周期能量改变反演。H2：其对选定记录的影响较小。"
      },
      "test": {
        "en": "Fit or subtract a modeled earlier source and compare held-out traces, tensors and moment estimates across station subsets and source uncertainties.",
        "zh": "拟合或减去前一震源模型，比较留出台站波形、矩张量及矩估计，并考虑台站子集与震源不确定度。"
      },
      "preSources": [
        "duputel2012"
      ],
      "postSources": [
        "usgs_us7000ingi"
      ]
    },
    {
      "id": "same-patch",
      "category": {
        "en": "Deep earthquake sequence",
        "zh": "深震序列"
      },
      "title": {
        "en": "Did the M 6.8 earthquake and this one break neighbouring parts of one fault?",
        "zh": "M 6.8 地震与本次地震是否破裂了同一断层的相邻部分？"
      },
      "background": {
        "en": "Most similar deep earthquakes in this slab are offset from each other or do not overlap [[yu2012]]. Whether two large events 12 min apart share a fault is a separate question.",
        "zh": "该板片中多数相似深震相互错开或不重叠 [[yu2012]]。相隔 12 分钟的两次大地震是否同属一条断层，是另一个问题。"
      },
      "finding": {
        "en": "The retained FF has L80 26 km, Tmain 12.7 s and t95 25.3 s. The eleven-frame near-slip statistic is from an earlier reference-clock selection, not the current continuous BP figure; the M6.8 has not been relocated here.",
        "zh": "保留 FF 的 L80 为 26 km、Tmain 12.7 秒、t95 25.3 秒。11 帧邻近滑动统计来自早期参考时钟选择，并非当前连续 BP 图的新测量；此处尚未重定位 M6.8。"
      },
      "approach": {
        "en": "Relocate the three events and their aftershocks relative to each other with differential P and pP times.",
        "zh": "用 P 与 pP 到时差对三次地震及余震作相对重定位。"
      },
      "hypotheses": {
        "en": "H1: neighbouring patches on one plane. H2: separate faults in the same slab volume. H3: overlapping rupture.",
        "zh": "H1：同一平面上的相邻块体。H2：同一板片区域内的不同断层。H3：破裂区重叠。"
      },
      "test": {
        "en": "Relocate the events with uncertainty and compare possible plane geometry and rupture extent; hypocentre separation alone does not determine rupture overlap.",
        "zh": "对事件重定位并估计误差，比较可能的断层几何与破裂范围；单靠震源间距不能确定破裂是否重叠。"
      },
      "preSources": [
        "yu2012",
        "liu2021"
      ],
      "postSources": [
        "usgs_us7000ingi"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
