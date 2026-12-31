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
        "en": "Abstract read. Tomography shows a continuous slab from the surface to the lower mantle below Java, deflected where it enters the lower mantle, and slab material to at least 1500 km depth.",
        "zh": "已读摘要。层析成像显示爪哇之下的板片从地表连续至下地幔，在进入下地幔处偏折；板片物质至少延伸到 1500 km。"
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
        "en": "Abstract read. Slab folds in the transition zone concentrate deep earthquakes; synforms show in-plane compression, antiforms in-plane extension or a mixture.",
        "zh": "已读摘要。地幔过渡带中的板片褶皱使深震集中；向形处为板片面内挤压，背形处为面内拉张或两者混合。"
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
        "en": "Abstract read. Scaled durations of 600 intermediate-depth and deep earthquakes show no depth dependence, but differ between subduction zones.",
        "zh": "已读摘要。600 次中深源与深源地震的归一化持续时间不随深度变化，但在不同俯冲带之间有差异。"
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
        "en": "The slab is deflected where it enters the lower mantle below Java [[widiyantoro1996]]. Elsewhere, slab antiforms show in-plane extension and synforms show compression [[myhill2012]].",
        "zh": "爪哇之下的板片在进入下地幔处偏折 [[widiyantoro1996]]。在其他地区，板片背形处为面内拉张，向形处为挤压 [[myhill2012]]。"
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
        "en": "Did the rupture end after about 11 s, or is there a weak tail?",
        "zh": "破裂在约 11 秒后结束，还是存在微弱的尾部？"
      },
      "background": {
        "en": "A global study of 600 events found that scaled durations do not depend on depth but differ between subduction zones [[poli2014]]. Reliable durations are therefore needed for each region.",
        "zh": "对 600 次地震的全球研究发现，归一化持续时间不随深度变化，但在俯冲带之间有差异 [[poli2014]]。因此需要各区域可靠的持续时间。"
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
        "en": "H1: a single compact rupture of about 11 s; the tail is an artefact. H2: weak slip continues to 25 s or later.",
        "zh": "H1：约 11 秒的单一紧凑破裂，尾部是假象。H2：微弱滑动持续到 25 秒或更晚。"
      },
      "test": {
        "en": "H2 predicts late energy at the same source time at all azimuths; H1 predicts that it disappears after deconvolution. Not yet run.",
        "zh": "H2 预测各方位在相同震源时间都有后期能量；H1 预测反卷积后后期能量消失。尚未进行。"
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
