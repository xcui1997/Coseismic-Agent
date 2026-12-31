window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2023-04-14 09:55:45.220 UTC",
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
      "id": "widiyantoro1996",
      "phase": "pre",
      "title": "Structure and Evolution of Lithospheric Slab Beneath the Sunda Arc, Indonesia",
      "authors": "S. Widiyantoro and R. van der Hilst",
      "journal": "Science, 271, 1566–1570",
      "date": "1996-03-15",
      "url": "https://doi.org/10.1126/science.271.5255.1566",
      "summary": {
        "en": "Original pp. 1566–1570: regional tomography images the Java slab to the lower mantle with a local deflection; this is a structural model, not the 2023 source mechanism.",
        "zh": "原刊第 1566–1570 页：区域层析成像显示爪哇板片延伸向下地幔并局部偏折；这是构造模型，不是 2023 年震源机制。"
      }
    },
    {
      "id": "myhill2012",
      "phase": "pre",
      "title": "Slab buckling and its effect on the distributions and focal mechanisms of deep-focus earthquakes",
      "authors": "R. Myhill",
      "journal": "Geophysical Journal International, 192, 837–853",
      "date": "2012-12-05",
      "url": "https://doi.org/10.1093/gji/ggs054",
      "summary": {
        "en": "Original methods and regional examples: slab synforms commonly show in-plane compression; antiforms show extension or mixed mechanisms. These are regional interpreted trends.",
        "zh": "原文方法和区域实例：板片向形常见面内挤压；背形可表现拉张或混合机制。这些是区域解释趋势。"
      }
    },
    {
      "id": "poli2014",
      "phase": "pre",
      "title": "Global and along-strike variations of source duration and scaling for intermediate-depth and deep-focus earthquakes",
      "authors": "P. Poli and G. Prieto",
      "journal": "Geophysical Research Letters, 41, 8315–8324",
      "date": "2014-12-12",
      "url": "https://doi.org/10.1002/2014gl061916",
      "summary": {
        "en": "Original methods and sections 3–4: 642 retained source time functions were corrected for magnitude and velocity; moment–duration scaling shows no systematic depth trend, while scaled duration varies by region.",
        "zh": "原文方法及第 3–4 节：642 个保留的震源时间函数经震级和速度校正；矩—持续时间标度无系统性深度变化，归一化持续时间有区域差异。"
      }
    },
    {
      "id": "fahmi2026",
      "phase": "post",
      "title": "Deep intraslab deformation offshore northern Java revealed by time-domain moment tensor (TDMT) inversion",
      "authors": "M. N. Fahmi, Y. Indrawati, A. Realita and M. Madlazim",
      "journal": "Indonesian Physical Review, 9, 176–189",
      "date": "2026-03-04",
      "url": "https://doi.org/10.29303/ipr.v9i2.564",
      "summary": {
        "en": "Full text read. Regional moment tensor from six stations: M<sub>w</sub> 6.96, depth 594 km, oblique normal faulting.",
        "zh": "已读全文。用六个台站求得区域矩张量：M<sub>w</sub> 6.96，深度 594 km，斜向正断层机制。"
      }
    },
    {
      "id": "hubbard2023d",
      "phase": "post",
      "title": "Very deep M7 earthquake north of Java felt across the island, but not dangerous",
      "authors": "J. Hubbard and K. Bradley",
      "journal": "Temblor (magazine, not peer-reviewed)",
      "date": "2023-04-14",
      "url": "https://doi.org/10.62481/594cfd60",
      "summary": {
        "en": "Title only. Magazine article, not peer reviewed; the subtitle places the event within the subducting Australian plate.",
        "zh": "仅读标题。杂志文章，未经同行评审；副标题称地震发生在俯冲的澳大利亚板块内部。"
      }
    },
    {
      "id": "usgs_us6000k49j",
      "phase": "post",
      "title": "M 7.0 – Java, Indonesia: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2023-04-14",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us6000k49j",
      "summary": {
        "en": "Product data read: Mww 7.0, 580.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 580.5 km。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "slab-bending",
      "category": {
        "en": "Slab deformation",
        "zh": "板片变形"
      },
      "title": {
        "en": "Does this normal-faulting event record slab folding or slab pull near 595 km?",
        "zh": "这次约 595 km 深的正断层地震反映板片褶皱还是板片拉力？"
      },
      "background": {
        "en": "Tomography interprets a deflection where the slab enters the lower mantle below Java [[widiyantoro1996]]. Other regional examples associate synforms with in-plane compression and antiforms with extension or mixed mechanisms [[myhill2012]].",
        "zh": "层析模型解释爪哇下方板片在进入下地幔处发生偏折 [[widiyantoro1996]]。其他区域实例显示向形常伴面内挤压，背形可表现拉张或混合机制 [[myhill2012]]。"
      },
      "finding": {
        "en": "We also find a normal mechanism (290/63/280), and its two planes agree with the USGS planes (mean difference 4°). The finite-fault centroid is 596 km deep, but the W-phase centroid is at 540 km. The fault plane is not resolved. One event cannot show a bend.",
        "zh": "我们同样得到正断层机制（290/63/280），两个节面与 USGS 一致（平均相差 4°）。有限断层的矩心深度为 596 km，而 W 震相质心深度为 540 km。断层面未分辨。单次地震不能证明板片弯曲。"
      },
      "approach": {
        "en": "Combine relocated deep earthquakes and their mechanisms to map the slab shape and strain axes around the event.",
        "zh": "结合重定位的深震及其机制，绘制震源附近的板片形态与应变轴。"
      },
      "hypotheses": {
        "en": "H1: extension comes from bending at a fold. H2: extension comes from slab pull along the whole deep slab.",
        "zh": "H1：拉张来自褶皱处的弯曲。H2：拉张来自整个深部板片的拉力。"
      },
      "test": {
        "en": "H1 predicts that the extension axis is perpendicular to a mapped hinge and changes to compression across the slab or along dip. H2 predicts similar down-dip extension over a wide area. Not yet run.",
        "zh": "H1 预测拉张轴垂直于已绘出的枢纽，并在板片厚度或倾向上转为挤压。H2 预测大范围内都是相似的沿倾向拉张。尚未进行。"
      },
      "preSources": [
        "widiyantoro1996",
        "myhill2012"
      ],
      "postSources": [
        "fahmi2026",
        "hubbard2023d",
        "usgs_us6000k49j"
      ],
      "researchHighlights": [
        {
          "sourceId": "fahmi2026",
          "finding": {
            "en": "The 2020 and 2023 events both show oblique normal faulting with a dextral part, read as slab-pull extension plus internal shear.",
            "zh": "2020 年与 2023 年两次地震均为带右旋分量的斜向正断层机制，被解释为板片拉力引起的拉张加内部剪切。"
          },
          "learning": {
            "en": "Two events are too few to separate pull from bending; more mechanisms with depth are needed.",
            "zh": "两次地震不足以区分拉力与弯曲；需要更多不同深度的机制解。"
          }
        }
      ]
    },
    {
      "id": "deep-duration",
      "category": {
        "en": "Deep earthquake rupture",
        "zh": "深震破裂过程"
      },
      "title": {
        "en": "How well is the deep source-time history resolved?",
        "zh": "深源地震的源时间过程能被约束到什么程度？"
      },
      "background": {
        "en": "A global study retained 642 source time functions and found no systematic depth trend in moment–duration scaling; corrected durations differ among subduction zones [[poli2014]].",
        "zh": "一项全球研究保留 642 个震源时间函数，发现矩—持续时间标度无系统性深度趋势；经校正的持续时间在不同俯冲带间存在差异 [[poli2014]]。"
      },
      "finding": {
        "en": "The main pulse ends at 11–12 s, but t95 is 25–28 s because of a weak tail. Speed caps of 4–6 km/s fit better and shorten t95 to 18–24 s. A cap is not a measured speed, and no back-projection frame is usable.",
        "zh": "主脉冲在 11–12 秒结束，但微弱尾部使 t95 达 25–28 秒。4–6 km/s 的速度上限拟合更好，并使 t95 缩短到 18–24 秒。速度上限不是测得的破裂速度，且没有可用的反投影帧。"
      },
      "approach": {
        "en": "Deconvolve a nearby smaller deep earthquake from the mainshock P waves to obtain source time functions without a fault model.",
        "zh": "用附近较小深震对主震 P 波做反卷积，不依赖断层模型求取震源时间函数。"
      },
      "hypotheses": {
        "en": "H1: the rupture is compact and the tail reflects modelling or propagation. H2: weaker moment release continues later.",
        "zh": "H1：破裂较集中，晚期尾部反映建模或传播效应。H2：较弱的地震矩释放持续到更晚。"
      },
      "test": {
        "en": "Compare deconvolved source histories across station geometry with phase-aware synthetic recovery. Tests are planned.",
        "zh": "比较不同台站几何下反卷积得到的源时间过程，并结合考虑震相的合成恢复。检验计划中。"
      },
      "preSources": [
        "poli2014"
      ],
      "postSources": [
        "usgs_us6000k49j"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
