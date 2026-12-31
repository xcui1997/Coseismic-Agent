window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2022-11-12 07:09:13.514 UTC",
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
      "id": "fan2019",
      "phase": "pre",
      "title": "Complex and Diverse Rupture Processes of the 2018 Mw 8.2 and Mw 7.9 Tonga-Fiji Deep Earthquakes",
      "authors": "W. Fan, S. S. Wei, D. Tian, J. J. McGuire and D. A. Wiens",
      "journal": "Geophysical Research Letters, 46, 2434–2448",
      "date": "2019-03-04",
      "url": "https://doi.org/10.1029/2018gl080997",
      "summary": {
        "en": "Abstract read. The two 2018 deep earthquakes ruptured at 4.1 km/s (Mw 8.2) and 2.5 km/s (Mw 7.9); at least two mechanisms are proposed for deep rupture in the region.",
        "zh": "已读摘要。2018 年两次深震的破裂速度分别为 4.1 km/s（Mw 8.2）与 2.5 km/s（Mw 7.9）；作者提出该区深震破裂至少有两种机制。"
      }
    },
    {
      "id": "mcguire1997",
      "phase": "pre",
      "title": "The March 9, 1994 (Mw 7.6), deep Tonga earthquake: Rupture outside the seismically active slab",
      "authors": "J. J. McGuire, D. A. Wiens, P. J. Shore and M. G. Bevis",
      "journal": "Journal of Geophysical Research: Solid Earth, 102, 15163–15182",
      "date": "1997-07-10",
      "url": "https://doi.org/10.1029/96jb03185",
      "summary": {
        "en": "Abstract read. Waveforms and aftershocks indicate rupture on the near-vertical plane of the 1994 deep Tonga earthquake; rupture ended 10–20 km outside the previously active seismic zone.",
        "zh": "已读摘要。波形与余震表明 1994 年汤加深震沿近直立节面破裂；破裂止于原有地震活动带之外 10–20 km。"
      }
    },
    {
      "id": "warren2010",
      "phase": "pre",
      "title": "Measurement of differential rupture duration as constraints on the source finiteness of deep-focus earthquakes: 2. Synthetic tests to estimate errors in rupture vectors and their effect on fault plane identification",
      "authors": "L. M. Warren",
      "journal": "Journal of Geophysical Research: Solid Earth, 115",
      "date": "2010-09",
      "url": "https://doi.org/10.1029/2009jb007071",
      "summary": {
        "en": "Abstract read. Synthetic tests show that differences in rupture duration between stations can identify the fault plane of deep earthquakes when stations surround the event; earlier work found only subhorizontal planes at 100–300 km in Tonga and Middle America.",
        "zh": "已读摘要。合成检验表明，若台站环绕震源，各台破裂持续时间的差异可识别深震断层面；此前研究在汤加与中美洲 100–300 km 深处只识别出近水平断层面。"
      }
    },
    {
      "id": "usgs_us7000ip8h",
      "phase": "post",
      "title": "M 7.0 – Fiji region: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2022-11-12",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000ip8h",
      "summary": {
        "en": "Product data read: Mww 7.0, 580.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 580.5 km。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "vertical-or-flat",
      "category": {
        "en": "Deep fault plane",
        "zh": "深震断层面"
      },
      "title": {
        "en": "Did the rupture follow the near-vertical plane or the near-horizontal one?",
        "zh": "破裂沿近直立面还是近水平面？"
      },
      "background": {
        "en": "The 1994 deep Tonga earthquake broke its near-vertical plane; waveforms and aftershocks agree on this [[mcguire1997]]. Differences in pulse length between stations can identify the plane of a deep earthquake [[warren2010]].",
        "zh": "1994 年汤加深震沿近直立面破裂，波形与余震结论一致 [[mcguire1997]]。各台脉冲长度的差异可识别深震断层面 [[warren2010]]。"
      },
      "finding": {
        "en": "We cannot tell. Our model uses the flat plane (240°/13°), but the steep plane (54°/77°) has a slightly lower three-seed mean (0.4 %), far inside the noise of 7.5 %. All 10 usable back-projection frames lie within 3 km of the slip.",
        "zh": "本分析无法区分。模型采用平缓节面（240°/13°），但陡倾节面（54°/77°）三种子均值略低（0.4%），远小于 7.5% 的噪声。10 个可用反投影帧都在滑动区 3 km 内。"
      },
      "approach": {
        "en": "Measure P and S pulse durations and compare aftershock positions with both planes.",
        "zh": "测量 P 与 S 脉冲持续时间，并将余震位置与两个节面比较。"
      },
      "hypotheses": {
        "en": "H1: rupture on the steep plane, as in 1994. H2: rupture on the flat plane. H3: too compact to separate.",
        "zh": "H1：沿陡面破裂，与 1994 年相同。H2：沿平缓面破裂。H3：过于紧凑，无法区分。"
      },
      "test": {
        "en": "H1 predicts aftershocks spread in depth; H2 predicts a spread in map view at nearly constant depth. H3 predicts pulse lengths equal within the noise. Not yet run.",
        "zh": "H1 预测余震沿深度展布；H2 预测余震在近等深面上展布；H3 预测脉冲长度在噪声内相同。尚未进行。"
      },
      "preSources": [
        "mcguire1997",
        "warren2010"
      ],
      "postSources": [
        "usgs_us7000ip8h"
      ]
    },
    {
      "id": "fast-or-slow-deep",
      "category": {
        "en": "Deep rupture speed",
        "zh": "深震破裂速度"
      },
      "title": {
        "en": "Is this a fast rupture like the 2018 M<sub>w</sub> 8.2 event, or a slow one like the M<sub>w</sub> 7.9 event?",
        "zh": "本次破裂是像 2018 年 M<sub>w</sub> 8.2 地震那样快，还是像 M<sub>w</sub> 7.9 地震那样慢？"
      },
      "background": {
        "en": "The two 2018 earthquakes ruptured at 4.1 and 2.5 km/s, although they occurred in the same region within days [[fan2019]].",
        "zh": "2018 年两次地震发生在同一区域、相隔数日，破裂速度却分别为 4.1 与 2.5 km/s [[fan2019]]。"
      },
      "finding": {
        "en": "Caps of 2.5 km/s or less fit worse than the best cap by more than the noise, and higher caps fit slightly better. This is a weak lower limit on the cap, not a rupture speed: the source is compact (L80 28 km) and seed noise is large (7.5 %).",
        "zh": "2.5 km/s 及以下的上限比最佳上限拟合更差，差异超过噪声；更高上限拟合略好。这只是对上限的弱下界，并非破裂速度：震源紧凑（L80 28 km），种子噪声较大（7.5%）。"
      },
      "approach": {
        "en": "Reduce the seed noise with more seeds, then test caps against synthetic sources of known speed.",
        "zh": "增加种子数以降低噪声，再用已知速度的合成震源检验上限。"
      },
      "hypotheses": {
        "en": "H1: above 3.5 km/s. H2: near 2.5 km/s. H3: the preference for high caps only reflects a looser constraint.",
        "zh": "H1：高于 3.5 km/s。H2：约 2.5 km/s。H3：对高上限的偏好只反映约束放宽。"
      },
      "test": {
        "en": "Synthetic slow sources should not prefer high caps if H1 holds; if they do, H3 explains our result. H2 predicts longer pulses opposite to the rupture direction. Not yet run.",
        "zh": "若 H1 成立，合成慢速震源不应偏好高上限；若仍偏好，则 H3 可解释本结果。H2 预测破裂反方向的脉冲更长。尚未进行。"
      },
      "preSources": [
        "fan2019"
      ],
      "postSources": [
        "usgs_us7000ip8h"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
