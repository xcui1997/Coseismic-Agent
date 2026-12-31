window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2023-01-08 12:32:42.372 UTC",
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
      "id": "baillard2015",
      "phase": "pre",
      "title": "Seismicity and shallow slab geometry in the central Vanuatu subduction zone",
      "authors": "C. Baillard, W. C. Crawford, V. Ballu, M. Régnier, B. Pelletier and E. Garaebiti",
      "journal": "Journal of Geophysical Research: Solid Earth, 120, 5606–5623",
      "date": "2015-08",
      "url": "https://doi.org/10.1002/2014jb011853",
      "summary": {
        "en": "Original pp. 5606, 5611 and 5619: central-interface seismicity declines below about 45 km; the lower layer of a double seismic zone lies 20–30 km below the interface.",
        "zh": "原刊第 5606、5611、5619 页：中段界面地震活动在约 45 km 以下显著减少；双地震带下层位于界面下 20–30 km。"
      }
    },
    {
      "id": "taylor1980",
      "phase": "pre",
      "title": "Coseismic and Quaternary vertical tectonic movements, Santo and Malekula Islands, New Hebrides Island Arc",
      "authors": "F. W. Taylor, B. L. Isacks, C. Jouannic, A. L. Bloom and J. Dubois",
      "journal": "Journal of Geophysical Research: Solid Earth, 85, 5367–5381",
      "date": "1980-10-10",
      "url": "https://doi.org/10.1029/jb085ib10p05367",
      "summary": {
        "en": "Abstract read. Santo and Malekula are divided into separately uplifted blocks; a boundary across Santo nearly coincides with the ends of the 1965 and 1973–1974 rupture zones.",
        "zh": "已读摘要。桑托岛与马勒库拉岛分为各自抬升的块体；横穿桑托岛的边界与 1965 年及 1973–1974 年破裂区的端点大致重合。"
      }
    },
    {
      "id": "he2017",
      "phase": "pre",
      "title": "Rapid rupture directivity determination of moderate dip-slip earthquakes with teleseismic body waves assuming reduced finite source approximation",
      "authors": "X. He and S. Ni",
      "journal": "Journal of Geophysical Research: Solid Earth, 122, 5344–5368",
      "date": "2017-07",
      "url": "https://doi.org/10.1002/2016jb013924",
      "summary": {
        "en": "Original sections 3–9: forward tests and eight moderate dip-slip events examine P and depth-phase directivity. Plane resolution is conditional on geometry and source parameters; along-strike, very shallow or complex multifault ruptures can fail.",
        "zh": "原文第 3–9 节：正演及 8 次中等规模倾滑地震检验 P 波与深度震相方向性；节面分辨取决于几何和震源参数，沿走向、极浅或复杂多断层破裂可能失效。"
      }
    },
    {
      "id": "usgs_us7000j2yw",
      "phase": "post",
      "title": "M 7.0 – 23 km WNW of Port-Olry, Vanuatu: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2023-01-08",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000j2yw",
      "summary": {
        "en": "Product data read: Mww 7.0, 45.5 km; finite fault peak slip 1.34 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 45.5 km；有限断层最大滑动 1.34 m。仅作对照。"
      }
    },
    {
      "id": "earthscope2023vanuatujan",
      "phase": "post",
      "title": "Back Projections for Mw 7.0 Vanuatu, 8 January 2023",
      "authors": "EarthScope Consortium",
      "journal": "EarthScope Data Products, DOI 10.17611/DP/20748992",
      "date": "2023-01-08",
      "url": "https://doi.org/10.17611/DP/20748992",
      "summary": {
        "en": "Same-event AU and NA BP summary images with different array sizes and selection.",
        "zh": "本事件 AU 与 NA 反投影总结图，台阵规模和选取标准不同。"
      }
    }
  ],
  "questions": [
    {
      "id": "interface-or-slab",
      "category": {
        "en": "Interface or intraslab",
        "zh": "界面或板内"
      },
      "title": {
        "en": "Did this earthquake break the plate interface or a fault inside the slab?",
        "zh": "本次地震破裂的是板块界面还是板内断层？"
      },
      "background": {
        "en": "The central Vanuatu network finds that interface seismicity decreases below ~45 km and a lower intraslab seismic layer lies 20–30 km below the interface [[baillard2015]]. These regional observations motivate testing both settings.",
        "zh": "瓦努阿图中段台网发现界面地震活动在约 45 km 以下减少，板内地震下层位于界面下 20–30 km [[baillard2015]]。这些区域观测提示应检验两种位置。"
      },
      "finding": {
        "en": "Our model uses the west-dipping plane (167°/49°). The east-dipping plane (334°/42°), which is closer to an interface, is not excluded: the difference of 1.7 % is below the noise of 4.5 %. Slip centroid 32 km, W-phase 20 km, USGS 45.5 km.",
        "zh": "本分析模型采用西倾节面（167°/49°）。东倾节面（334°/42°）更接近界面，不能排除：1.7% 的差异小于 4.5% 的噪声。滑动矩心 32 km，W 震相 20 km，USGS 为 45.5 km。"
      },
      "approach": {
        "en": "Estimate depth and its uncertainty with pP and sP, then test P and depth-phase directivity on each plane [[he2017]].",
        "zh": "用 pP 与 sP 估计深度及其不确定性，再检验各节面的 P 波与深度震相方向性 [[he2017]]。"
      },
      "hypotheses": {
        "en": "H1: thrust slip on the interface. H2: reverse faulting inside the slab. H3: reverse faulting in the upper plate.",
        "zh": "H1：界面上的逆冲滑动。H2：板片内逆断层。H3：上覆板块内逆断层。"
      },
      "test": {
        "en": "Compare relocated-event uncertainty and both fault planes with several local slab-interface models; depth relative to an uncertain interface alone cannot uniquely identify the fault.",
        "zh": "将重定位误差范围及两个节面与多种当地板块界面模型比较；仅依据相对不确定界面的深度不能唯一确定断层。"
      },
      "preSources": [
        "baillard2015",
        "he2017"
      ],
      "postSources": [
        "usgs_us7000j2yw"
      ]
    },
    {
      "id": "segment-boundary",
      "category": {
        "en": "Segmentation",
        "zh": "分段"
      },
      "title": {
        "en": "Did the rupture stop at the boundary across Santo?",
        "zh": "破裂是否止于横穿桑托岛的边界？"
      },
      "background": {
        "en": "The uplifted reefs of Santo and Malekula show separate blocks, and one end of the 1965 rupture and the south end of the 1973–1974 rupture lie near their boundaries [[taylor1980]].",
        "zh": "桑托与马勒库拉的抬升珊瑚礁显示出独立块体；1965 年破裂的一端与 1973–1974 年破裂的南端位于块体边界附近 [[taylor1980]]。"
      },
      "finding": {
        "en": "The retained FF has L80 26 km, Tmain 15.7 s and t95 26.4 s. No BP frame met our saved selection; the slip model was not compared with the mapped block boundary.",
        "zh": "保留 FF 的 L80 为 26 km、Tmain 15.7 秒、t95 26.4 秒。本流程保存条件下没有选入 BP 帧；滑动模型尚未与已绘块体边界比较。"
      },
      "approach": {
        "en": "Relocate the aftershocks and plot them with the slip, the ridge and the block boundary.",
        "zh": "对余震重定位，并与滑动、海岭和块体边界一起成图。"
      },
      "hypotheses": {
        "en": "H1: the subducted ridge stops rupture at the boundary. H2: the rupture size is unrelated to it.",
        "zh": "H1：俯冲海岭使破裂止于边界。H2：破裂尺度与其无关。"
      },
      "test": {
        "en": "Compare the mapped boundary with ensembles of relocated aftershocks, fault geometry and array-resolution simulations; an apparent stopping point can have several causes.",
        "zh": "将边界与多组重定位余震、断层几何及阵列分辨率模拟比较；表观停止位置可能有多种原因。"
      },
      "preSources": [
        "taylor1980",
        "baillard2015"
      ],
      "postSources": [
        "usgs_us7000j2yw",
        "earthscope2023vanuatujan"
      ],
      "researchHighlights": [
        {
          "sourceId": "earthscope2023vanuatujan",
          "finding": {
            "en": "External AU and NA arrays show southwest-extended cumulative energy with different shapes.",
            "zh": "外部 AU 和 NA 阵列显示形态不同、向西南延伸的累计能量。"
          },
          "learning": {
            "en": "Inspect point-spread functions and phase times before testing whether the observed pattern reaches the segment boundary.",
            "zh": "检验能量分布是否达到分段边界前，应先检查点扩散函数与震相时刻。"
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
