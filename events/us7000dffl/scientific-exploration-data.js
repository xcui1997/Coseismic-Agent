window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2021-03-04 13:27:34.647 UTC",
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
      "id": "koulali2017",
      "phase": "pre",
      "title": "Slow slip events and the 2016 Te Araroa Mw 7.1 earthquake interaction: Northern Hikurangi subduction, New Zealand",
      "authors": "A. Koulali, S. McClusky, L. Wallace et al.",
      "journal": "Geophysical Research Letters, 44, 8336–8344",
      "date": "2017-08-28",
      "url": "https://doi.org/10.1002/2017gl074776",
      "summary": {
        "en": "Abstract read. Three slow-slip events preceded the 2016 Mw 7.1 Te Araroa earthquake about 30 km off East Cape; a transient deformation followed it.",
        "zh": "已读摘要。2016 年东角近海约 30 km 的 Mw 7.1 蒂阿拉罗阿地震之前有三次慢滑移事件，之后出现瞬态形变。"
      }
    },
    {
      "id": "eberhart2015",
      "phase": "pre",
      "title": "3-D imaging of the northern Hikurangi subduction zone, New Zealand: variations in subducted sediment, slab fluids and slow slip",
      "authors": "D. Eberhart-Phillips and S. Bannister",
      "journal": "Geophysical Journal International, 201, 838–855",
      "date": "2015-03-13",
      "url": "https://doi.org/10.1093/gji/ggv057",
      "summary": {
        "en": "Abstract read. 3-D velocity structure from 8 to 70 km depth along the northern Hikurangi margin; subducted sediment varies along strike and is linked to high fluid pressure.",
        "zh": "已读摘要。希库朗伊边缘北段 8–70 km 深的三维速度结构；俯冲沉积物沿走向变化，并与高流体压力有关。"
      }
    },
    {
      "id": "okuwaki2021",
      "phase": "post",
      "title": "Illuminating a Contorted Slab With a Complex Intraslab Rupture Evolution During the 2021 Mw 7.3 East Cape, New Zealand Earthquake",
      "authors": "R. Okuwaki, S. P. Hicks, T. J. Craig et al.",
      "journal": "Geophysical Research Letters, 48, e2021GL095117",
      "date": "2021-12-21",
      "url": "https://doi.org/10.1029/2021gl095117",
      "summary": {
        "en": "Full text reviewed: a flexible 2D source domain extends from 7–107 km depth and allows distinct mechanisms.",
        "zh": "已核对全文：7–107 km 深的可变二维震源域允许不同机制。"
      }
    },
    {
      "id": "xie2022",
      "phase": "post",
      "title": "The 2021 Mw 7.3 East Cape Earthquake: Triggered Rupture in Complex Faulting Revealed by Multi‐Array Back‐Projections",
      "authors": "Y. Xie, L. Meng, T. Zhou et al.",
      "journal": "Geophysical Research Letters, 49, e2022GL099643",
      "date": "2022-10-18",
      "url": "https://doi.org/10.1029/2022gl099643",
      "summary": {
        "en": "Full text reviewed: four-array 3D MUSIC BP uses 10 s windows and 1 s increments; deep and shallow episodes are interpreted.",
        "zh": "已核对全文：四台阵 3D MUSIC BP 使用 10 秒窗、1 秒步长；解释出深、浅破裂阶段。"
      }
    },
    {
      "id": "prado2026",
      "phase": "post",
      "title": "More Than a Quake? Exploring a multi-mechanism source of the 2021 East Cape Tsunami",
      "authors": "C. Rapson Nuñez del Prado, J. Roger and S. Davidson",
      "journal": "EGU General Assembly 2026",
      "date": "2026-03-14",
      "url": "https://doi.org/10.5194/egusphere-egu26-855",
      "summary": {
        "en": "Conference abstract reviewed: tested earthquake-only tsunami models do not fit all gauge records; mixed earthquake–landslide tests were ongoing, with no result reported in the abstract.",
        "zh": "已核对会议摘要：所试地震单源海啸模型未能拟合全部测站；地震—滑坡混合源测试仍在进行，摘要未报告其结果。"
      }
    },
    {
      "id": "usgs_us7000dffl",
      "phase": "post",
      "title": "M 7.3 – 182 km NE of Gisborne, New Zealand: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2021-03-04",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000dffl",
      "summary": {
        "en": "Product data read: Mww 7.3, 50.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.3, 50.5 km。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "two-depth-source",
      "category": {
        "en": "Compound intraslab source",
        "zh": "复合板内震源"
      },
      "title": {
        "en": "Can our data separate sources at different depths?",
        "zh": "本分析能否区分不同深度的震源？"
      },
      "background": {
        "en": "A Mw 7.1 earthquake struck about 30 km off East Cape in 2016 [[koulali2017]], and tomography covers this margin down to 70 km [[eberhart2015]]. The abstracts of these studies do not discuss one rupture that spans the whole depth range.",
        "zh": "2016 年东角近海约 30 km 处发生过 Mw 7.1 地震 [[koulali2017]]，层析成像覆盖该边缘至 70 km 深 [[eberhart2015]]。这些研究的摘要均未讨论跨越整个深度范围的单次破裂。"
      },
      "finding": {
        "en": "The saved W-phase tensor has a 57.8% non-double-couple component. Its centroid is 44 km; the FF moment centroid is 22 km, and the shallow FF grid cannot represent a source near 70 km. A two-source inversion has not been run.",
        "zh": "已保存 W-phase 矩张量的非双力偶分量为 57.8%，矩心深 44 km；FF 矩心深 22 km，浅部 FF 网格无法表示约 70 km 深的震源。双源反演尚未运行。"
      },
      "approach": {
        "en": "Invert long-period data for two double couples at free depths, then rebuild the finite fault as two planes.",
        "zh": "用长周期数据反演两个深度自由的双力偶，再将有限断层改为两个断面。"
      },
      "hypotheses": {
        "en": "H1: distinct sources occur at different depths. H2: one source plus noise or structural effects explains the observations. H3: more than two sources are needed.",
        "zh": "H1：不同深度存在不同震源。H2：单一震源与噪声或结构效应解释观测。H3：需要两个以上震源。"
      },
      "test": {
        "en": "H1 predicts a clear misfit drop for two sources with depths that stay apart when stations are resampled; under H2 the drop is no larger than for a synthetic single source; H3 leaves structured residuals. Not yet run.",
        "zh": "H1 预测双源使误差明显下降，且重采样台站时两深度保持分离；H2 下误差降幅不大于单源合成试验；H3 会留下有规律的残差。尚未进行。"
      },
      "preSources": [
        "koulali2017",
        "eberhart2015"
      ],
      "postSources": [
        "okuwaki2021",
        "xie2022",
        "prado2026",
        "usgs_us7000dffl"
      ],
      "researchHighlights": [
        {
          "sourceId": "okuwaki2021",
          "finding": {
            "en": "Finds several episodes mixing reverse, strike-slip and normal faulting, with deep compression and shallow extension.",
            "zh": "发现多个破裂阶段，兼有逆断、走滑与正断，深部挤压、浅部拉张。"
          },
          "learning": {
            "en": "A single plane, as in our model, averages over these episodes; its slip map should not be read as one fault.",
            "zh": "我们模型中的单一断面会平均这些阶段；其滑动图不应当作一条断层来解释。"
          }
        },
        {
          "sourceId": "prado2026",
          "finding": {
            "en": "The conference abstract reports that tested earthquake-only models do not reproduce all tsunami records; mixed earthquake–landslide tests were still in progress.",
            "zh": "会议摘要报告所试地震单源模型无法再现全部海啸记录；地震—滑坡混合源测试当时仍在进行。"
          },
          "learning": {
            "en": "Future tsunami modelling can compare the earthquake-source alternatives and any additional source, while tracking observations and modelling uncertainty.",
            "zh": "后续可用海啸模拟比较不同地震震源与可能的附加震源，并追踪观测和建模不确定度。"
          }
        }
      ]
    },
    {
      "id": "upward-rupture",
      "category": {
        "en": "Depth migration",
        "zh": "深度迁移"
      },
      "title": {
        "en": "Did the rupture climb slowly from the slab towards the surface?",
        "zh": "破裂是否从板片缓慢向浅部推进？"
      },
      "background": {
        "en": "The margin has a contrast between fluid-rich shallow zones and the deeper slab [[eberhart2015]]. A rupture moving upward would cross this contrast.",
        "zh": "该边缘的浅部富流体区与较深板片存在差异 [[eberhart2015]]。向上推进的破裂会穿过这一差异带。"
      },
      "finding": {
        "en": "We cannot test this. Fewer than 30 stations are available for back-projection, and a horizontal image does not follow depth. All rupture-speed caps from 2 to 5 km/s fit equally within the 0.40 % noise.",
        "zh": "我们无法检验。可用于反投影的台站少于 30 个，且水平成像不能追踪深度。2–5 km/s 的破裂速度上限拟合差异都在 0.40% 噪声内。"
      },
      "approach": {
        "en": "Use the delay between P and its surface reflections, window by window, at stations over a wide azimuth range.",
        "zh": "在方位分布较宽的台站上，逐时窗测量 P 与其地表反射震相的时差。"
      },
      "hypotheses": {
        "en": "H1: rupture migrates upward continuously. H2: a deeper episode triggers a shallower one. H3: activity occurs at multiple depths without a resolved migration.",
        "zh": "H1：破裂连续向浅部迁移。H2：深部阶段触发浅部阶段。H3：不同深度存在活动但没有可分辨的迁移。"
      },
      "test": {
        "en": "Model P and depth-phase delays for the competing depth histories, including source duration and station geometry, then compare with the observations. Proposed test.",
        "zh": "考虑震源持续时间与台站几何，模拟不同深度历程对应的 P 波及深度震相时差，再与观测比较。检验计划中。"
      },
      "preSources": [
        "eberhart2015"
      ],
      "postSources": [
        "xie2022"
      ],
      "researchHighlights": [
        {
          "sourceId": "xie2022",
          "finding": {
            "en": "Four-array BP images an apparent upward migration near 1 km/s before two groups separate; the authors also examine resolution and triggering.",
            "zh": "四台阵 BP 在两组辐射分离前给出约 1 km/s 的表观向浅迁移；作者同时讨论分辨率和触发作用。"
          },
          "learning": {
            "en": "The published speed is a depth migration, so it cannot be compared with our along-fault speed caps.",
            "zh": "发表的速度是深度方向的迁移，不能与我们的断层面速度上限直接比较。"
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
