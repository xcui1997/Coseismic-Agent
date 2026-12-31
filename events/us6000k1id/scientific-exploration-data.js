window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2023-04-02 18:04:11.261 UTC",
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
      "id": "cooper1987",
      "phase": "pre",
      "title": "Seismotectonics of New Guinea: A model for arc reversal following arc-continent collision",
      "authors": "P. Cooper and B. Taylor",
      "journal": "Tectonics, 6, 53–67",
      "date": "1987-02",
      "url": "https://doi.org/10.1029/tc006i001p00053",
      "summary": {
        "en": "Publisher abstract: seismicity west of 144°E indicates a south-dipping zone; the proposed Solomon-lithosphere fold lies west of 149°E. These are regional interpretations.",
        "zh": "出版方摘要：144°E 以西的地震活动显示南倾带；推断的所罗门岩石圈褶皱位于 149°E 以西。这些是区域解释。"
      }
    },
    {
      "id": "holm2013",
      "phase": "pre",
      "title": "A re-evaluation of arc–continent collision and along-arc variation in the Bismarck Sea region, Papua New Guinea",
      "authors": "R. J. Holm and S. W. Richards",
      "journal": "Australian Journal of Earth Sciences, 60, 605–619",
      "date": "2013-07",
      "url": "https://doi.org/10.1080/08120099.2013.824505",
      "summary": {
        "en": "Original data and interpretation: seismicity, gravity, geology and a 3-D slab map motivate a proposed underthrust Australian continental block and along-arc structural variation.",
        "zh": "原文数据与解释：地震活动、重力、地质及三维板片图支持提出的澳大利亚大陆底冲块体及沿弧构造变化。"
      }
    },
    {
      "id": "hubbard2023c",
      "phase": "post",
      "title": "M7 earthquake in Papua New Guinea related to collision of Australian and Pacific plates",
      "authors": "J. Hubbard and K. Bradley",
      "journal": "Earthquake Insights (commentary, not peer reviewed)",
      "date": "2023-04-02",
      "url": "https://doi.org/10.62481/ae37259b",
      "summary": {
        "en": "Only the title and opening are accessible; the publisher is Earthquake Insights.",
        "zh": "仅能读取标题和开头；出版方为 Earthquake Insights。"
      }
    },
    {
      "id": "usgs_us6000k1id",
      "phase": "post",
      "title": "M 7.0 – 40 km ESE of Ambunti, Papua New Guinea: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2023-04-02",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us6000k1id",
      "summary": {
        "en": "Product data read: Mww 7.0, 60.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 60.5 km。仅作对照。"
      }
    },
    {
      "id": "geoscope2023ambunti",
      "phase": "post",
      "title": "New Guinea, Papua New Guinea, 2 April 2023: SCARDEC solution",
      "authors": "GEOSCOPE / IPGP",
      "journal": "SCARDEC event page",
      "date": "2023-04-02",
      "url": "https://geoscope.ipgp.fr/index.php/en/catalog/earthquake-description?seis=us6000k1id",
      "summary": {
        "en": "Same-event SCARDEC body-wave solution, Mw 7.2 and solution depth 38 km.",
        "zh": "同事件 SCARDEC 体波解，Mw 7.2、解深 38 km。"
      }
    }
  ],
  "questions": [
    {
      "id": "composite-source",
      "category": {
        "en": "Source complexity",
        "zh": "震源复杂性"
      },
      "title": {
        "en": "Does deviatoric 2|ε| of 45% reflect a composite source?",
        "zh": "偏张量 2|ε| 为 45% 是否反映复合震源？"
      },
      "background": {
        "en": "The region contains more than one slab structure: a south-dipping zone in the west and a folded Solomon plate in the east [[cooper1987]]. A source that breaks differently oriented faults would not be a pure double couple.",
        "zh": "该区不只有一种板片结构：西侧为向南倾的地震带，东侧为褶皱的所罗门板块 [[cooper1987]]。若破裂涉及不同取向的断层，震源就不是纯双力偶。"
      },
      "finding": {
        "en": "Our W-phase deviatoric 2|ε| is 45.2%, but its stability angle is large (27°) and its centroid depth (50 km) differs from the finite-fault value (69 km). The finite fault has one main pulse of about 16 s and a weak later release; t95 is 37–40 s across seeds. This cannot separate a composite source from an unstable tensor.",
        "zh": "我们的 W 震相偏张量 2|ε| 为 45.2%，但稳定性角较大（27°），质心深度（50 km）也与有限断层（69 km）不同。有限断层有一个约 16 秒的主脉冲和较弱的后期释放；不同种子的 t95 为 37–40 秒。这不能区分复合震源与不稳定的矩张量。"
      },
      "approach": {
        "en": "Fit one and two point sources to the same long-period data, with the depth fixed at several values between 50 and 70 km.",
        "zh": "用同一组长周期资料分别拟合单点源与双点源，并把深度固定在 50–70 km 的若干数值。"
      },
      "hypotheses": {
        "en": "H1: two sources with different mechanisms. H2: one double-couple source, with the non-double-couple part caused by noise, depth error or Earth structure.",
        "zh": "H1：两个机制不同的子源。H2：单一双力偶震源，非双力偶分量来自噪声、深度误差或地球结构。"
      },
      "test": {
        "en": "Use realistic station and velocity-model ensembles to compare one- and two-source fits on held-out traces, including possible non-double-couple artifacts.",
        "zh": "在实际台站与多种速度模型下，用留出波形比较单源和双源拟合，并评估可能的非双力偶假象。"
      },
      "preSources": [
        "cooper1987",
        "holm2013"
      ],
      "postSources": [
        "usgs_us6000k1id",
        "geoscope2023ambunti"
      ]
    },
    {
      "id": "intraslab-plane",
      "category": {
        "en": "Fault plane",
        "zh": "断层面"
      },
      "title": {
        "en": "Which of the two steep planes broke at about 70 km depth?",
        "zh": "约 70 km 深处破裂的是两个陡倾面中的哪一个？"
      },
      "background": {
        "en": "West of 144°E a regional seismic zone dips south; a proposed Solomon plate fold west of 149°E plunges gently west [[cooper1987]]. The relation to this event requires local comparison.",
        "zh": "区域地震带在 144°E 以西向南倾；拟议的所罗门板片褶皱位于 149°E 以西、向西缓伏 [[cooper1987]]。其与本事件的关系需进行当地比较。"
      },
      "finding": {
        "en": "The mechanism is mainly strike-slip and agrees with the USGS planes (mean difference 17°). The fit slightly prefers strike 61°, dip 87°, but the gap to the other plane (2.94%) barely exceeds the seed noise (2.62%), so the plane is not resolved. No back-projection frame is usable.",
        "zh": "机制以走滑为主，与 USGS 节面一致（平均相差 17°）。拟合略偏好走向 61°、倾角 87° 的节面，但与另一节面的差距（2.94%）仅略高于种子噪声（2.62%），故节面未分辨。没有可用的反投影帧。"
      },
      "approach": {
        "en": "Relocate the aftershocks relative to the mainshock with regional and depth phases, then compare their distribution with both planes.",
        "zh": "利用区域震相与深度震相，相对主震重定位余震，再与两个节面比较。"
      },
      "hypotheses": {
        "en": "H1: the ENE-striking plane broke. H2: the conjugate, NNW-striking plane broke.",
        "zh": "H1：ENE 走向节面破裂。H2：与之共轭的 NNW 走向节面破裂。"
      },
      "test": {
        "en": "Compare the uncertainty volume of relocated aftershocks and synthetic directivity for both planes; a spatial trend alone does not prove a fault plane.",
        "zh": "比较重定位余震的不确定范围及两节面的合成方向性；仅凭空间趋势不能证明断层面。"
      },
      "preSources": [
        "cooper1987"
      ],
      "postSources": [
        "hubbard2023c",
        "usgs_us6000k1id"
      ],
      "researchHighlights": [
        {
          "sourceId": "hubbard2023c",
          "finding": {
            "en": "The title relates the event to the collision of the Australian and Pacific plates (title only).",
            "zh": "标题将本次地震与澳大利亚—太平洋板块碰撞联系起来（仅读标题）。"
          },
          "learning": {
            "en": "The fault plane would test how the collision is expressed at this depth.",
            "zh": "确定断层面可检验碰撞在该深度的表现方式。"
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
