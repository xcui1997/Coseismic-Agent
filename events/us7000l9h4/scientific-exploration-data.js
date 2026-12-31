window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2023-11-08 04:53:49.631 UTC",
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
      "id": "mccaffrey1988",
      "phase": "pre",
      "title": "Active tectonics of the Eastern Sunda and Banda Arcs",
      "authors": "R. McCaffrey",
      "journal": "Journal of Geophysical Research: Solid Earth, 93, 15163–15182",
      "date": "1988-12-10",
      "url": "https://doi.org/10.1029/jb093ib12p15163",
      "summary": {
        "en": "Abstract read. Source parameters of 63 large earthquakes, 1962–1984. Thrust and strike-slip events in the Banda Basin take up part of Australia’s northward motion; strike-slip faulting moves the arc eastward.",
        "zh": "已读摘要。1962–1984 年 63 次大震的震源参数。班达盆地的逆冲与走滑地震吸收澳大利亚北向运动的一部分；走滑断层使岛弧向东移动。"
      }
    },
    {
      "id": "pownall2016",
      "phase": "pre",
      "title": "Rolling open Earth’s deepest forearc basin",
      "authors": "J. M. Pownall, R. Hall and G. S. Lister",
      "journal": "Geology, 44, 947–950",
      "date": "2016-11-01",
      "url": "https://doi.org/10.1130/g38051.1",
      "summary": {
        "en": "Abstract read. Bathymetry reveals a low-angle normal fault system, the Banda detachment, in the Weber Deep; it is explained by extension above a slab rolling back eastward.",
        "zh": "已读摘要。海底地形揭示韦伯海渊的低角度正断层系统（班达拆离断层），解释为板片向东后撤造成的拉张。"
      }
    },
    {
      "id": "bradley2023",
      "phase": "post",
      "title": "Mw7.1, 6.7, and 6.7 earthquakes in the Banda Sea",
      "authors": "K. Bradley",
      "journal": "Earthquake Insights (not peer reviewed)",
      "date": "2023-11-09",
      "url": "https://doi.org/10.62481/75d61e07",
      "summary": {
        "en": "Title only. The title describes this Mw 7.1 and two Mw 6.7 earthquakes as shallow strike-slip events; no parameter was read.",
        "zh": "仅见题名。题名称这次 Mw 7.1 与两次 Mw 6.7 为浅部走滑地震；未读到参数。"
      }
    },
    {
      "id": "usgs_us7000l9h4",
      "phase": "post",
      "title": "M 7.1 – Banda Sea: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2023-11-08",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000l9h4",
      "summary": {
        "en": "Product data read: Mww 7.1, 23.5 km; finite fault peak slip 6.07 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.1, 23.5 km；有限断层最大滑动 6.07 m。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "foreshock-moment",
      "category": {
        "en": "Earthquake sequence",
        "zh": "地震序列"
      },
      "title": {
        "en": "How much of the signal belongs to the M6.7 that began 58 s earlier?",
        "zh": "58 秒前的 M6.7 贡献了多少信号？"
      },
      "background": {
        "en": "Strike-slip faulting on several faults is expected inside the Banda Basin [[mccaffrey1988]].",
        "zh": "班达盆地内预期有多条走滑断层活动 [[mccaffrey1988]]。"
      },
      "finding": {
        "en": "An M6.7 about 0.2° away began 58 s earlier. The existing ak135 screen predicts no direct P/S arrival inside the 36 saved body-wave windows; coda, other phases and long-period windows remain to be checked. The possible effect on Mw, slip and duration is unquantified. A second M6.7 occurred about 8 h later.",
        "zh": "距约 0.2° 的 M6.7 早 58 秒发生。既有 ak135 筛查预测其直达 P/S 均不落入 36 条已保存体波窗；尾波、其他震相及长周期时窗仍需检查。对 Mw、滑动和持续时间的可能影响尚未量化。另一次 M6.7 约在 8 小时后发生。"
      },
      "approach": {
        "en": "Invert both events together: two point sources for the W phase and two fault planes for the body waves.",
        "zh": "联合反演两次事件：W-phase 用两个点源，体波用两个断层面。"
      },
      "hypotheses": {
        "en": "H1: separate events, and our moment is too high. H2: the M6.7 is well separated in the body waves and changes little. H3: both are one rupture in two stages.",
        "zh": "H1：两次独立地震，本分析矩偏高。H2：M6.7 在体波中可清楚分开，影响很小。H3：两者为同一破裂的两个阶段。"
      },
      "test": {
        "en": "H1 predicts a drop in Mw above 0.03 in the two-source fit, H2 less. H3 predicts continuous moment release between them and touching aftershock zones. Not yet run.",
        "zh": "H1 预测双源拟合使 Mw 降低超过 0.03，H2 小于此值。H3 预测两者之间矩释放连续且余震区相接。尚未进行。"
      },
      "preSources": [
        "mccaffrey1988"
      ],
      "postSources": [
        "bradley2023",
        "usgs_us7000l9h4"
      ],
      "researchHighlights": [
        {
          "sourceId": "bradley2023",
          "finding": {
            "en": "The title groups one Mw 7.1 and two Mw 6.7 events.",
            "zh": "题名将一次 Mw 7.1 与两次 Mw 6.7 归为一组。"
          },
          "learning": {
            "en": "The sequence must be modelled as several sources, not as one mainshock.",
            "zh": "该序列应按多个震源模拟，而非单一主震。"
          }
        }
      ]
    },
    {
      "id": "conjugate-plane",
      "category": {
        "en": "Fault plane",
        "zh": "断层面"
      },
      "title": {
        "en": "Did the northeast- or the northwest-striking fault slip?",
        "zh": "滑动的是北东向还是北西向断层？"
      },
      "background": {
        "en": "Strike-slip faulting carries the Banda arc eastward [[mccaffrey1988]], but the abstract does not say on which strike.",
        "zh": "走滑断层使班达弧向东移动 [[mccaffrey1988]]，但摘要未说明断层走向。"
      },
      "finding": {
        "en": "The fit prefers the northeast-striking plane (strike 50°, dip 90°) by 4.4 %, beyond the 1.0 % noise. This is a preference of the fit, not proof. No back-projection exists, and the M6.7 may bias the test.",
        "zh": "拟合偏好北东向节面（走向 50°，倾角 90°），优 4.4%，超过 1.0% 的噪声。这只是拟合偏好，不是证明。无反投影，且 M6.7 可能使检验产生偏差。"
      },
      "approach": {
        "en": "Relocate the aftershocks of the first eight hours and compare their trend with both planes.",
        "zh": "重定位前八小时的余震，将其走向与两个节面比较。"
      },
      "hypotheses": {
        "en": "H1: left-lateral slip on the northeast-striking fault. H2: right-lateral slip on the northwest-striking fault. H3: both faults slipped.",
        "zh": "H1：北东向断层左旋滑动。H2：北西向断层右旋滑动。H3：两条断层都滑动。"
      },
      "test": {
        "en": "H1 and H2 predict one aftershock trend, near 50° or 140°; H3 predicts both. Repeat the plane test with the M6.7 modelled. Not yet run.",
        "zh": "H1 与 H2 预测单一余震走向，约 50° 或 140°；H3 预测两者并存。并在模拟 M6.7 后重做节面检验。尚未进行。"
      },
      "preSources": [
        "mccaffrey1988",
        "pownall2016"
      ],
      "postSources": [
        "usgs_us7000l9h4"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
