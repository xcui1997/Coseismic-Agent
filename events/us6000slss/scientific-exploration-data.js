window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2026-04-01 22:48:13.063 UTC",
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
      "id": "silver1978",
      "phase": "pre",
      "title": "The Molucca Sea Collision Zone, Indonesia",
      "authors": "E. A. Silver and J. C. Moore",
      "journal": "Journal of Geophysical Research: Solid Earth, 83, 1681–1691",
      "date": "1978-04-10",
      "url": "https://doi.org/10.1029/jb083ib04p01681",
      "summary": {
        "en": "Abstract read. The Sangihe and Halmahera arcs face each other above oppositely dipping seismic zones, with a deformed collision complex between them.",
        "zh": "已读摘要。桑义赫弧与哈马黑拉弧相向，其下地震带倾向相反，两弧之间为变形的碰撞杂岩。"
      }
    },
    {
      "id": "mccaffrey1982",
      "phase": "pre",
      "title": "Lithospheric deformation within the Molucca Sea arc-arc collision: Evidence from shallow and intermediate earthquake activity",
      "authors": "R. McCaffrey",
      "journal": "Journal of Geophysical Research: Solid Earth, 87, 3663–3678",
      "date": "1982-05-10",
      "url": "https://doi.org/10.1029/jb087ib05p03663",
      "summary": {
        "en": "Abstract read. A local survey finds most activity at 10–50 km depth beneath the Talaud–Mayu Ridge, which suggests shortening inside the Molucca Sea plate by steep reverse faults.",
        "zh": "已读摘要。当地台网观测显示地震活动多在塔劳—马尤海岭下 10–50 km 深处，表明马鲁古海板块内部以高角度逆断层缩短。"
      }
    },
    {
      "id": "mccaffrey1991",
      "phase": "pre",
      "title": "Earthquakes and ophiolite emplacement in the Molucca Sea Collision Zone, Indonesia",
      "authors": "R. McCaffrey",
      "journal": "Tectonics, 10, 433–453",
      "date": "1991-04",
      "url": "https://doi.org/10.1029/90tc02553",
      "summary": {
        "en": "Abstract read. Waveform inversion of 18 large earthquakes gives thrust faulting at 16–36 km depth. The steeper planes, dipping 53±9° to the west-northwest, are inferred to be the faults.",
        "zh": "已读摘要。对 18 次大地震的波形反演给出 16–36 km 深的逆冲。较陡、向西北西倾 53±9° 的节面被推断为断层面。"
      }
    },
    {
      "id": "khalqillah2026",
      "phase": "post",
      "title": "Estimating Ground Motion Amplification Directivity Using Azimuthal HVSR Method: Mw 7.6 Molucca Sea Earthquake, Indonesia (2026)",
      "authors": "A. Khalqillah and M. Umar",
      "journal": "E3S Web of Conferences, 744, 01007",
      "date": "2026",
      "url": "https://doi.org/10.1051/e3sconf/202674401007",
      "summary": {
        "en": "Abstract read. Site-amplification study at three stations. It names an Mw 7.6 event on 1 April 2026; the date matches this event, but USGS gives Mw 7.4.",
        "zh": "已读摘要。三个台站的场地放大研究。文中称 2026 年 4 月 1 日的 Mw 7.6 地震；日期与本事件相同，但 USGS 为 Mw 7.4。"
      }
    },
    {
      "id": "usgs_us6000slss",
      "phase": "post",
      "title": "M 7.4 – 129 km ESE of Bitung, Indonesia: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2026-04-01",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us6000slss",
      "summary": {
        "en": "Product data read: Mww 7.4, 30.5 km; finite fault peak slip 1.02 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.4, 30.5 km；有限断层最大滑动 1.02 m。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "west-dipping-fault-45",
      "category": {
        "en": "Fault geometry",
        "zh": "断层几何"
      },
      "title": {
        "en": "Was this another rupture on a steep fault dipping to the west?",
        "zh": "这是否又是一次陡倾、向西倾断层的破裂？"
      },
      "background": {
        "en": "Large thrusts beneath the central ridge were placed on planes dipping 53±9° to the west-northwest, supported by seismic refraction and gravity data [[mccaffrey1991]].",
        "zh": "中部海岭下的大型逆冲地震被归于向西北西倾 53±9° 的节面，并有地震折射与重力资料支持 [[mccaffrey1991]]。"
      },
      "finding": {
        "en": "Our kept plane is similar: strike 199°, dip 51°, so it dips to the west-northwest. The slip centroid is at 29–32 km depth. However, three seeds do not resolve the plane: the other one fits 2.21 % worse, and the noise is 2.42 %. The match with older earthquakes is suggestive, not a test. No back-projection frame is usable.",
        "zh": "保留节面与之相似：走向 199°、倾角 51°，即向西北西倾。滑动矩心深 29–32 km。但三个种子不能分辨节面：另一节面拟合差 2.21 %，噪声为 2.42 %。与以往地震相似只是提示，不构成检验。没有可用的反投影帧。"
      },
      "approach": {
        "en": "Relocate aftershocks with regional stations and depth phases, then compare them with both planes.",
        "zh": "用区域台站与深度震相重新定位余震，再与两个节面比较。"
      },
      "hypotheses": {
        "en": "H1: rupture on the plane dipping west-northwest. H2: rupture on the plane dipping east-southeast.",
        "zh": "H1：沿西北西倾节面破裂。H2：沿东南东倾节面破裂。"
      },
      "test": {
        "en": "H1 predicts aftershocks that deepen to the west-northwest; H2 predicts the opposite. Not yet run.",
        "zh": "H1 预测余震向西北西加深；H2 预测相反。尚未进行。"
      },
      "preSources": [
        "mccaffrey1991",
        "mccaffrey1982"
      ],
      "postSources": [
        "usgs_us6000slss"
      ]
    },
    {
      "id": "depth-reach-45",
      "category": {
        "en": "Depth of faulting",
        "zh": "断层深度"
      },
      "title": {
        "en": "Did slip reach below the crust?",
        "zh": "滑动是否延伸到地壳以下？"
      },
      "background": {
        "en": "Steep thrusts here were inferred to reach at least 15 km into the upper mantle [[mccaffrey1991]].",
        "zh": "此处陡倾逆冲断层被推断至少深入上地幔 15 km [[mccaffrey1991]]。"
      },
      "finding": {
        "en": "The fault model gives a centroid at 32 km, the point source 20 km and USGS 30.5 km. Peak slip is 2.04 m, but tests range from 1.30 to 3.09 m. The lower limit of slip is therefore not known.",
        "zh": "断层模型矩心深 32 km，点源为 20 km，USGS 为 30.5 km。最大滑动为 2.04 m，但各项检验范围为 1.30–3.09 m。因此滑动下界未知。"
      },
      "approach": {
        "en": "Fit pP and sP delays, and repeat the inversion with grids of different depth.",
        "zh": "拟合 pP 与 sP 延迟，并用不同深度的网格重复反演。"
      },
      "hypotheses": {
        "en": "H1: slip stays above about 35 km. H2: slip continues into the upper mantle.",
        "zh": "H1：滑动限于约 35 km 以浅。H2：滑动延伸到上地幔。"
      },
      "test": {
        "en": "H2 predicts a misfit gain larger than the seed noise when deeper rows are added; H1 predicts none. Not yet run.",
        "zh": "H2 预测加入更深网格行后，拟合改善超过种子噪声；H1 预测无改善。尚未进行。"
      },
      "preSources": [
        "mccaffrey1991"
      ],
      "postSources": [
        "usgs_us6000slss",
        "khalqillah2026"
      ],
      "researchHighlights": [
        {
          "sourceId": "khalqillah2026",
          "finding": {
            "en": "Uses Mw 7.6 for a Molucca Sea event on 1 April 2026.",
            "zh": "对 2026 年 4 月 1 日马鲁古海地震采用 Mw 7.6。"
          },
          "learning": {
            "en": "Its value is not a source study. Our Mw (7.39) and the USGS value (7.4) agree.",
            "zh": "该数值并非震源研究结果。我们的 Mw（7.39）与 USGS（7.4）一致。"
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
