window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2026-04-20 07:52:58.908 UTC",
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
      "id": "yamanaka2004",
      "phase": "pre",
      "title": "Asperity map along the subduction zone in northeastern Japan inferred from regional seismic data",
      "authors": "Y. Yamanaka and M. Kikuchi",
      "journal": "Journal of Geophysical Research: Solid Earth, 109, 2003JB002683",
      "date": "2004-07",
      "url": "https://doi.org/10.1029/2003jb002683",
      "summary": {
        "en": "Abstract read. Slip models of eight large interplate earthquakes since 1930 give an asperity map off Tohoku. Individual asperities are typically M 7 size; at 39–40°N they are small and little moment was released.",
        "zh": "已读摘要。1930 年以来 8 次大型板间地震的滑动模型给出东北近海凹凸体分布图。单个凹凸体典型为 M 7 级；39–40°N 处较小，释放的矩很少。"
      }
    },
    {
      "id": "uchida2003",
      "phase": "pre",
      "title": "Interplate quasi‐static slip off Sanriku, NE Japan, estimated from repeating earthquakes",
      "authors": "N. Uchida, T. Matsuzawa, A. Hasegawa and T. Igarashi",
      "journal": "Geophysical Research Letters, 30, 2003GL017452",
      "date": "2003-08",
      "url": "https://doi.org/10.1029/2003gl017452",
      "summary": {
        "en": "Abstract read. 2509 repeating earthquakes over 17 years map quasi-static slip on the plate boundary off Sanriku; deeper parts slide almost stably.",
        "zh": "已读摘要。17 年间 2509 次重复地震给出三陆近海板块界面的准静态滑动；较深部分近于稳定滑动。"
      }
    },
    {
      "id": "moses2026",
      "phase": "post",
      "title": "Characterisation of Coseismic Ionospheric Perturbations Associated with the 20 April 2026 Mw 7.4 Miyako, Japan Earthquake",
      "authors": "M. Moses, H. Haralambous and T. Biswas",
      "journal": "Geosciences, 16, 389",
      "date": "2026-09-24",
      "url": "https://doi.org/10.3390/geosciences16100389",
      "summary": {
        "en": "Abstract read. GNSS and ionosonde study of ionospheric disturbances after the earthquake; no source parameter in the abstract.",
        "zh": "已读摘要。用 GNSS 与电离层测高仪研究震后电离层扰动；摘要中无震源参数。"
      }
    },
    {
      "id": "kubo2026",
      "phase": "post",
      "title": "Source Process of the 2026 Mw 7.5 Off-Iwate Earthquake, Japan: Implications for Accelerated Re-rupture of a Recurrent Interplate Asperity Following the 2011 Tohoku Earthquake",
      "authors": "H. Kubo",
      "journal": "ESS Open Archive (preprint)",
      "date": "2026-07-16",
      "url": "https://doi.org/10.22541/essoar.15006173/v1",
      "summary": {
        "en": "Abstract read (preprint). Joint strong-motion and geodetic inversion: large slip at 20–35 km depth, down-dip of the hypocentre; main rupture about 50 × 30 km.",
        "zh": "已读摘要（预印本）。强震动与大地测量联合反演：大滑动位于 20–35 km 深、震源的下倾方向；主破裂区约 50 × 30 km。"
      }
    },
    {
      "id": "usgs_us6000sri7",
      "phase": "post",
      "title": "M 7.4 – 102 km ENE of Miyako, Japan: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2026-04-20",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us6000sri7",
      "summary": {
        "en": "Product data read: Mww 7.4, 35.5 km; finite fault peak slip 4.73 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.4, 35.5 km；有限断层最大滑动 4.73 m。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "iwate-asperity",
      "category": {
        "en": "Interplate asperities",
        "zh": "板间凹凸体"
      },
      "title": {
        "en": "Did the 2026 earthquake break the same off-Iwate asperity as earlier M 7 events?",
        "zh": "2026 年地震是否再次破裂了岩手近海以往 M 7 地震的同一凹凸体？"
      },
      "background": {
        "en": "Before 2026 the asperities at 39–40°N were described as small, with little moment released [[yamanaka2004]], and the deeper interface as almost stably sliding [[uchida2003]].",
        "zh": "2026 年之前，39–40°N 的凹凸体被描述为较小、释放矩很少 [[yamanaka2004]]，较深界面则近于稳定滑动 [[uchida2003]]。"
      },
      "finding": {
        "en": "The moment-centroid depth (25.5–26.0 km) and the L80 extent (37–50 km) are compatible with the published main rupture. But our kept model lies on the steep nodal plane (dip 79°), not on a gently dipping plate interface, and the plane is not resolved. We therefore cannot say that slip was down-dip on the interface, nor map an asperity.",
        "zh": "矩心深度（25.5–26.0 km）与 L80 范围（37–50 km）与发表的主破裂区相容。但保留的模型位于陡节面（倾角 79°），而非缓倾的板块界面，且节面未分辨。因此不能断言滑动位于界面下倾方向，也不能圈定凹凸体。"
      },
      "approach": {
        "en": "Compare seismograms of the 1960, 1989 and 2026 earthquakes at common stations, and run our inversion on the plate-interface geometry with near-coast data.",
        "zh": "比较 1960、1989 与 2026 年地震在共同台站的波形，并在板块界面几何上结合近岸数据重做反演。"
      },
      "hypotheses": {
        "en": "H1: the same patch slipped again. H2: neighbouring patches slipped with little overlap. H3: the teleseismic data cannot tell the two apart.",
        "zh": "H1：同一滑动区再次破裂。H2：相邻滑动区破裂，几乎不重叠。H3：远震数据无法区分两者。"
      },
      "test": {
        "en": "H1 predicts nearly identical moment-rate pulses and centroids at common stations; H2 predicts a centroid shift larger than its error. Synthetic tests with the real stations show whether H3 holds. Not yet run.",
        "zh": "H1 预测共同台站上矩率脉冲与矩心近乎相同；H2 预测矩心偏移大于误差。用真实台站做合成试验可判断 H3 是否成立。尚未进行。"
      },
      "preSources": [
        "yamanaka2004",
        "uchida2003"
      ],
      "postSources": [
        "kubo2026",
        "usgs_us6000sri7"
      ],
      "researchHighlights": [
        {
          "sourceId": "kubo2026",
          "finding": {
            "en": "Reports a main rupture of about 50 × 30 km that broadly overlaps the 1960, 1989 and 2011 off-Iwate earthquakes.",
            "zh": "报告约 50 × 30 km 的主破裂区，与 1960、1989 和 2011 年岩手近海地震大致重叠。"
          },
          "learning": {
            "en": "Strong-motion and geodetic data can place slip on the interface. We can test whether teleseismic data alone support the overlap.",
            "zh": "强震动与大地测量数据可将滑动定位到界面上。我们可检验仅用远震数据是否支持这种重叠。"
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
