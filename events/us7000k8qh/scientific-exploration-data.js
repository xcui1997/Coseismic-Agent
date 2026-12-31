window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2023-06-15 18:06:28.572 UTC",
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
      "id": "warren2007",
      "phase": "pre",
      "title": "Earthquake mechanics and deformation in the Tonga-Kermadec subduction zone from fault plane orientations of intermediate- and deep-focus earthquakes",
      "authors": "L. M. Warren, A. N. Hughes and P. G. Silver",
      "journal": "Journal of Geophysical Research: Solid Earth, 112",
      "date": "2007-05",
      "url": "https://doi.org/10.1029/2006jb004677",
      "summary": {
        "en": "Abstract read. Directivity of 82 earthquakes at 100 km depth or more identifies 25 fault planes. Between 100 and 300 km all of them are subhorizontal and ruptures propagate subhorizontally.",
        "zh": "已读摘要。对 82 次深度不小于 100 km 的地震做方向性分析，识别出 25 个断层面；100–300 km 深处全部近水平，破裂也沿近水平方向传播。"
      }
    },
    {
      "id": "wei2017",
      "phase": "pre",
      "title": "Slab temperature controls on the Tonga double seismic zone and slab mantle dehydration",
      "authors": "S. S. Wei, D. A. Wiens, P. E. van Keken and C. Cai",
      "journal": "Science Advances, 3, e1601755",
      "date": "2017-01-06",
      "url": "https://doi.org/10.1126/sciadv.1601755",
      "summary": {
        "en": "Abstract read. The Tonga double seismic zone extends to about 300 km depth, with an upper plane in downdip compression and a lower plane in downdip tension about 30 km apart.",
        "zh": "已读摘要。汤加双地震带延伸到约 300 km 深，上层沿倾向挤压，下层沿倾向拉张，两层相距约 30 km。"
      }
    },
    {
      "id": "christensen1988",
      "phase": "pre",
      "title": "LARGE EARTHQUAKES IN THE TONGA REGION ASSOCIATED WITH SUBDUCTION OF THE LOUISVILLE RIDGE",
      "authors": "D. H. Christensen and T. Lay",
      "journal": "Journal of Geophysical Research: Solid Earth, 93, 13367–13389",
      "date": "1988-11-10",
      "url": "https://doi.org/10.1029/jb093ib11p13367",
      "summary": {
        "en": "Abstract read. Five large earthquakes at 22–26°S include two intermediate-depth normal-faulting events (1977, Mw 8.1; 1980, Mw 7.6). The Louisville Ridge is thought to perturb the slab stress.",
        "zh": "已读摘要。南纬 22–26° 的五次大震包括两次中深源正断层事件（1977 年 Mw 8.1；1980 年 Mw 7.6）。路易斯维尔海岭被认为扰动了板片应力。"
      }
    },
    {
      "id": "usgs_us7000k8qh",
      "phase": "post",
      "title": "M 7.2 – 274 km SW of Houma, Tonga: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2023-06-15",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000k8qh",
      "summary": {
        "en": "Product data read: Mww 7.2, 170.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.2, 170.5 km。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "subhorizontal-fault",
      "category": {
        "en": "Fault plane",
        "zh": "断层面"
      },
      "title": {
        "en": "Did a subhorizontal fault slip, as in earlier Tonga earthquakes?",
        "zh": "滑动是否像以往汤加地震那样发生在近水平断层上？"
      },
      "background": {
        "en": "All fault planes identified at 100–300 km depth in Tonga–Kermadec are subhorizontal, in both layers of the double seismic zone [[warren2007]].",
        "zh": "汤加—克马德克 100–300 km 深处已识别的断层面全部近水平，双地震带的两层都如此 [[warren2007]]。"
      },
      "finding": {
        "en": "One nodal plane dips 15° and the other 86°. Our kept model uses the 15° plane, but the three-seed means differ by only 0.15 %, against 1.3 % noise. Our fit gives no evidence for either plane.",
        "zh": "两个节面倾角分别为 15° 与 86°。我们保留的模型采用 15° 的面，但三个种子的平均值只差 0.15%，而噪声为 1.3%，因此拟合不支持任何一个面。"
      },
      "approach": {
        "en": "Use pulse widths against azimuth and take-off angle, and the depth spread of relocated aftershocks.",
        "zh": "利用脉冲宽度随方位角与离源角的变化，以及重定位余震的深度分布。"
      },
      "hypotheses": {
        "en": "H1: the subhorizontal plane, with little depth extent. H2: the near-vertical plane, with slip over a depth range.",
        "zh": "H1：近水平面，深度范围很小。H2：近直立面，滑动跨越一定深度。"
      },
      "test": {
        "en": "H1 predicts aftershocks at nearly one depth; H2 predicts a vertical spread. Vertical rupture in H2 also changes the up-going pP and down-going P pulses in opposite ways. Not yet run.",
        "zh": "H1 预测余震深度几乎相同；H2 预测垂向展布，且垂向破裂会使上行 pP 与下行 P 的脉冲宽度反向变化。尚未进行。"
      },
      "preSources": [
        "warren2007",
        "wei2017"
      ],
      "postSources": [
        "usgs_us7000k8qh"
      ]
    },
    {
      "id": "far-bp-energy",
      "category": {
        "en": "Rupture extent",
        "zh": "破裂范围"
      },
      "title": {
        "en": "What produced the array energy more than 60 km from the epicentre?",
        "zh": "距震中 60 km 以外的台阵能量来自什么？"
      },
      "background": {
        "en": "Ruptures at this depth in Tonga–Kermadec propagate subhorizontally, usually away from the top of the slab [[warren2007]]. A rupture longer than 60 km would be a strong case.",
        "zh": "该区这一深度的破裂沿近水平方向传播，通常背离板片顶面 [[warren2007]]。若破裂长于 60 km，将是很强的例证。"
      },
      "finding": {
        "en": "Slip in our model is compact (L80 34 km, main pulse 17 s). However, 11 of 29 usable frames of the Australian array lie beyond the 63 km end of the fault grid. A longer grid did not lower the data misfit. The two methods disagree.",
        "zh": "我们模型的滑动紧凑（L80 为 34 km，主脉冲 17 秒），但澳大利亚台阵 29 个可用帧中有 11 个位于断层网格 63 km 末端之外。加长网格并未降低数据误差。两种方法不一致。"
      },
      "approach": {
        "en": "Repeat the back-projection with an aftershock for calibration and with a second array that passes the resolution test.",
        "zh": "用余震标定，并用第二个通过分辨率检验的台阵重做反投影。"
      },
      "hypotheses": {
        "en": "H1: a weak, long rupture that our fit misses. H2: an array artefact, or waves scattered near the source.",
        "zh": "H1：拟合遗漏了一段较弱的长破裂。H2：台阵假象或震源附近的散射波。"
      },
      "test": {
        "en": "H1 predicts the same moving source in both arrays; H2 predicts a drift that depends on the array, also for a small aftershock. Not yet run.",
        "zh": "H1 预测两个台阵显示同一移动震源；H2 预测漂移取决于台阵，小余震也会出现。尚未进行。"
      },
      "preSources": [
        "warren2007",
        "christensen1988"
      ],
      "postSources": [
        "usgs_us7000k8qh"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
