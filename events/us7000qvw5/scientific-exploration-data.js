window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2025-09-13 02:37:56.761 UTC",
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
      "id": "burgmann2005",
      "phase": "pre",
      "title": "Interseismic coupling and asperity distribution along the Kamchatka subduction zone",
      "authors": "R. Bürgmann, M. G. Kogan, G. M. Steblov, G. Hilley, V. E. Levin and E. Apel",
      "journal": "Journal of Geophysical Research: Solid Earth, 110",
      "date": "2005-07",
      "url": "https://doi.org/10.1029/2005jb003648",
      "summary": {
        "en": "Abstract read. GPS velocities suggest a locked interface above about 50 km depth in southern Kamchatka, where the 1952 Mw 9 earthquake occurred, and significant aseismic slip north of about 53°N.",
        "zh": "已读摘要。GPS 速度表明堪察加南部约 50 km 以浅的界面闭锁（1952 年 Mw 9 地震发生段），约 53°N 以北有明显无震滑动。"
      }
    },
    {
      "id": "rousset2023",
      "phase": "pre",
      "title": "The 2013 Slab-Wide Kamchatka Earthquake Sequence",
      "authors": "B. Rousset, M. Campillo, N. M. Shapiro, A. Walpersdorf, N. Titkov and D. V. Chebrov",
      "journal": "Geophysical Research Letters, 50",
      "date": "2023-02-22",
      "url": "https://doi.org/10.1029/2022gl101856",
      "summary": {
        "en": "Abstract read. Before the 2013 M8.3 deep earthquake, shallow clusters, a landward GNSS transient and doubled intermediate-depth seismicity suggest a transient slab pull.",
        "zh": "已读摘要。2013 年 M8.3 深震之前，浅部震群、GNSS 向陆瞬态运动以及中等深度地震活动率加倍，表明存在瞬态板片拉力。"
      }
    },
    {
      "id": "filippova2026",
      "phase": "post",
      "title": "Source Parameters of Strong Kamchatka Earthquakes in 2025 (MW > 7.0) from Surface Wave Data",
      "authors": "A. Filippova and A. Fomochkina",
      "journal": "Russian Journal of Earth Sciences",
      "date": "2026-07-01",
      "url": "https://doi.org/10.2205/2026es001122",
      "summary": {
        "en": "Full text read. Surface waves: Mw 7.3, depth 50 km, plane 215°/30°/90°, length 120 km and duration 20 s for this event.",
        "zh": "已读全文。面波结果：本事件 Mw 7.3，深度 50 km，断层面 215°/30°/90°，长度 120 km，持续时间 20 秒。"
      }
    },
    {
      "id": "hubbard2025",
      "phase": "post",
      "title": "M7.4 earthquake shakes Kamchatka: largest aftershock of the M8.8 earthquake",
      "authors": "J. Hubbard and K. Bradley",
      "journal": "Temblor (magazine, not peer reviewed)",
      "date": "2025-09-13",
      "url": "https://doi.org/10.62481/b32675e0",
      "summary": {
        "en": "Title only. The title calls the event the largest aftershock of the M8.8.",
        "zh": "仅读标题。标题称其为 M8.8 的最大余震。"
      }
    },
    {
      "id": "usgs_us7000qvw5",
      "phase": "post",
      "title": "M 7.4 – 105 km E of Petropavlovsk-Kamchatsky, Russia: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2025-09-13",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000qvw5",
      "summary": {
        "en": "Product data read: Mww 7.4, 40.5 km; finite fault peak slip 1.09 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.4, 40.5 km；有限断层最大滑动 1.09 m。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "length-43",
      "category": {
        "en": "Rupture length",
        "zh": "破裂长度"
      },
      "title": {
        "en": "Why does our model give a compact source when surface waves give 120 km?",
        "zh": "为什么我们的模型给出紧凑震源，而面波给出 120 km？"
      },
      "background": {
        "en": "GPS modelling suggests small locked cores inside larger rupture zones in Kamchatka [[burgmann2005]]. Core size and full length may therefore differ.",
        "zh": "GPS 模拟表明，堪察加的较大破裂区内只有较小的闭锁核心 [[burgmann2005]]。因此核心尺度与总长度可能不同。"
      },
      "finding": {
        "en": "In all three seeds 80 % of the moment lies within 28 km along strike. All 12 usable back-projection frames are within 3 km of the slip, but they cover only the time before the depth phases. The published 120 km is a different measure. The selected FF model has Tmain 26.2 s and t95 24.5 s; the published estimate is 20 s, with its own definition.",
        "zh": "三个种子中 80 % 的矩都沿走向集中在 28 km 内。12 个可用反投影帧都在滑动区 3 km 内，但只覆盖深度震相到达之前。已发表的 120 km 是不同的度量。选定 FF 模型的 Tmain 为 26.2 秒、t95 为 24.5 秒；该文估计为 20 秒，定义不同。"
      },
      "approach": {
        "en": "Compute the published length measure from our slip model. Then test synthetic ruptures of 30 and 120 km with the real stations.",
        "zh": "用我们的滑动模型计算该文定义的长度，再用真实台站检验 30 km 与 120 km 的合成破裂。"
      },
      "hypotheses": {
        "en": "H1: a compact rupture; the difference is mainly definition and resolution. H2: a long rupture whose weak ends our data miss.",
        "zh": "H1：破裂紧凑，差异主要来自定义与分辨率。H2：破裂较长，其较弱的两端未被我们的数据分辨。"
      },
      "test": {
        "en": "If the synthetic 120 km rupture is recovered as long, H2 is unlikely. If it is recovered as compact, our data cannot reject H2. Not yet run.",
        "zh": "若 120 km 合成破裂能恢复为长破裂，则 H2 不太可能；若恢复为紧凑源，则我们的数据不能排除 H2。尚未进行。"
      },
      "preSources": [
        "burgmann2005"
      ],
      "postSources": [
        "filippova2026",
        "usgs_us7000qvw5"
      ],
      "researchHighlights": [
        {
          "sourceId": "filippova2026",
          "finding": {
            "en": "Length 120 km, longer than scaling relations predict; the short axis is poorly resolved.",
            "zh": "长度 120 km，大于标度关系预测；短轴分辨差。"
          },
          "learning": {
            "en": "The length is three times a model half-axis, so it should not be compared directly with our 80 % length.",
            "zh": "该长度为模型半轴的三倍，不宜与我们的 80 % 长度直接比较。"
          }
        }
      ]
    },
    {
      "id": "downdip-43",
      "category": {
        "en": "Lower edge of the interface",
        "zh": "界面下缘"
      },
      "title": {
        "en": "Did this earthquake break the lower edge of the locked interface or the slab below it?",
        "zh": "这次地震破裂的是闭锁界面下缘，还是其下的板片？"
      },
      "background": {
        "en": "GPS data put the lower limit of locking near 50 km depth in southern Kamchatka [[burgmann2005]].",
        "zh": "GPS 资料将堪察加南部闭锁下限置于约 50 km 深处 [[burgmann2005]]。"
      },
      "finding": {
        "en": "Our centroid depth is 50–52 km. The published surface-wave depth is also 50 km; the USGS moment tensor gives 40.5 km. The kept plane is steep (strike 37°, dip 65°), but three seeds do not resolve the plane (3.47 % difference, 2.58 % noise).",
        "zh": "我们的矩心深度为 50–52 km；已发表的面波深度也是 50 km，USGS 矩张量为 40.5 km。保留节面较陡（走向 37°，倾角 65°），但三个种子不能分辨节面（差 3.47 %，噪声 2.58 %）。"
      },
      "approach": {
        "en": "Relocate aftershocks with depth phases and compare them with a slab surface model.",
        "zh": "用深度震相重新定位余震，并与板片表面模型比较。"
      },
      "hypotheses": {
        "en": "H1: thrust on the interface near its lower edge. H2: reverse faulting inside the slab.",
        "zh": "H1：界面下缘附近的逆冲。H2：板片内部的逆断层。"
      },
      "test": {
        "en": "H1 predicts a centroid at the slab surface and gently dipping aftershocks. H2 predicts a centroid below the surface and a steep aftershock band. Not yet run.",
        "zh": "H1 预测矩心位于板片表面、余震面缓倾。H2 预测矩心低于板片表面、余震呈陡倾条带。尚未进行。"
      },
      "preSources": [
        "burgmann2005",
        "rousset2023"
      ],
      "postSources": [
        "filippova2026",
        "usgs_us7000qvw5"
      ],
      "researchHighlights": [
        {
          "sourceId": "filippova2026",
          "finding": {
            "en": "The shallow plane (215°/30°) fits surface waves slightly better.",
            "zh": "缓倾节面（215°/30°）对面波拟合略好。"
          },
          "learning": {
            "en": "Two data types prefer different planes, each by a small margin. A joint test is needed.",
            "zh": "两类数据偏好不同节面，优势都很小，需要联合检验。"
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
