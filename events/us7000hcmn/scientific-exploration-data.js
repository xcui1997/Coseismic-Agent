window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2022-05-26 12:02:21.110 UTC",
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
      "id": "scire2015",
      "phase": "pre",
      "title": "Imaging the transition from flat to normal subduction: variations in the structure of the Nazca slab and upper mantle under southern Peru and northwestern Bolivia",
      "authors": "A. Scire, G. Zandt, S. Beck, M. Long, L. Wagner and E. Minaya",
      "journal": "Geophysical Journal International, 204, 457–479",
      "date": "2015-11-25",
      "url": "https://doi.org/10.1093/gji/ggv452",
      "summary": {
        "en": "Abstract read. Teleseismic tomography shows that the Nazca slab dips about 70° from about 150 to 410 km depth once it steepens inboard of the Peruvian flat slab. A slab tear along the north edge of the Nazca Ridge is proposed tentatively.",
        "zh": "已读摘要。远震层析成像显示，纳斯卡板片在秘鲁平板段内侧变陡后，在约 150–410 km 深处倾角约 70°；初步提出纳斯卡海岭北缘可能有板片撕裂。"
      }
    },
    {
      "id": "dougherty2014",
      "phase": "pre",
      "title": "Seismic structure in southern Peru: evidence for a smooth contortion between flat and normal subduction of the Nazca Plate",
      "authors": "S. L. Dougherty and R. W. Clayton",
      "journal": "Geophysical Journal International, 200, 534–555",
      "date": "2014-11-26",
      "url": "https://doi.org/10.1093/gji/ggu415",
      "summary": {
        "en": "Abstract read. The slab dip increases gradually from flat to normal subduction, with no gap or vertical offset in the intraslab seismicity; the slab is warped, not torn.",
        "zh": "已读摘要。板片倾角由平板向正常俯冲逐渐增大，板内地震活动没有空缺或垂向错断；板片是弯曲而非撕裂。"
      }
    },
    {
      "id": "warren2014",
      "phase": "pre",
      "title": "Dominant fault plane orientations of intermediate-depth earthquakes beneath South America",
      "authors": "L. M. Warren",
      "journal": "Journal of Geophysical Research: Solid Earth, 119, 5762–5785",
      "date": "2014-07",
      "url": "https://doi.org/10.1002/2013jb010856",
      "summary": {
        "en": "Abstract read. Directivity of 163 earthquakes (Mw ≥ 5.7, 60–360 km deep) shows mainly subhorizontal faults where the slab dips normally; in strongly curved segments either nodal plane may slip.",
        "zh": "已读摘要。163 次地震（Mw ≥ 5.7，深 60–360 km）的方向性显示，正常倾斜段以近水平断层为主；强烈弯曲段两个节面都可能滑动。"
      }
    },
    {
      "id": "usgs_us7000hcmn",
      "phase": "post",
      "title": "M 7.2 – 10 km W of Azángaro, Peru: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2022-05-26",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000hcmn",
      "summary": {
        "en": "Product data read: Mww 7.2, 230.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.2, 230.5 km。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "plane-in-curved-slab",
      "category": {
        "en": "Fault plane",
        "zh": "断层面"
      },
      "title": {
        "en": "Which nodal plane slipped in this part of the Nazca slab?",
        "zh": "在纳斯卡板片的这一部位，哪个节面发生了滑动？"
      },
      "background": {
        "en": "Most identified intermediate-depth faults in normally dipping parts of the South American slab are subhorizontal. In strongly curved parts either plane may slip [[warren2014]].",
        "zh": "在南美板片正常倾斜段，已识别的中深源断层多为近水平；在强烈弯曲段，两个节面都可能滑动 [[warren2014]]。"
      },
      "finding": {
        "en": "Both nodal planes are steep (dips 74° and about 61°), so a subhorizontal fault is not an option. The planes differ by 1.0 % in misfit against 2.2 % seed noise. No array passes the resolution test, so the plane is unknown.",
        "zh": "两个节面都较陡（倾角 74° 与约 61°），因此不存在近水平断层的可能。两面误差相差 1.0%，种子噪声为 2.2%；没有台阵通过分辨率检验，断层面未知。"
      },
      "approach": {
        "en": "Measure P and SH pulse widths against azimuth and relocate the aftershocks with regional stations.",
        "zh": "测量 P 与 SH 脉冲宽度随方位的变化，并用区域台站重定位余震。"
      },
      "hypotheses": {
        "en": "H1: the plane striking about 276°. H2: the plane striking about 177°, close to north–south.",
        "zh": "H1：走向约 276° 的面。H2：走向约 177°、近南北的面。"
      },
      "test": {
        "en": "Each plane predicts its own azimuth for the shortest pulses if rupture was unilateral; a compact bilateral source predicts none. Aftershocks would decide in that case. Not yet run.",
        "zh": "若为单侧破裂，每个面都预测各自的最短脉冲方位；紧凑的双侧震源则没有方位变化，此时由余震判定。尚未进行。"
      },
      "preSources": [
        "warren2014",
        "scire2015"
      ],
      "postSources": [
        "usgs_us7000hcmn"
      ]
    },
    {
      "id": "compact-or-fast",
      "category": {
        "en": "Rupture speed",
        "zh": "破裂速度"
      },
      "title": {
        "en": "Was the 16 s source compact, or a fast and longer rupture?",
        "zh": "这一 16 秒的震源是紧凑的，还是较长的快速破裂？"
      },
      "background": {
        "en": "Directivity studies of South American events of this type give rupture direction and speed, and find that most consist of several subevents [[warren2014]].",
        "zh": "对南美此类地震的方向性研究可给出破裂方向与速度，并发现多数由数个子事件组成 [[warren2014]]。"
      },
      "finding": {
        "en": "Speed caps of 5 and 6 km/s fit 2.2–2.4 % better than our kept cap of 3.125 km/s, above the 0.7 % seed noise. They also spread the slip and lower its peak from 1.0 to 0.7–0.9 m. This is not a measured rupture speed.",
        "zh": "5 与 6 km/s 的速度上限比我们保留的 3.125 km/s 拟合好 2.2–2.4%，高于 0.7% 的种子噪声；滑动也更分散，最大滑动由 1.0 m 降为 0.7–0.9 m。这并不是测得的破裂速度。"
      },
      "approach": {
        "en": "Invert synthetic data from a compact and from a long, fast source with the same stations and noise.",
        "zh": "用相同台站与噪声，对紧凑震源和较长快速震源的合成数据做反演。"
      },
      "hypotheses": {
        "en": "H1: a compact source; high caps only relax the fit. H2: a fast rupture over a longer distance.",
        "zh": "H1：紧凑震源；高上限只是放宽了约束。H2：较长距离的快速破裂。"
      },
      "test": {
        "en": "Under H1 the synthetic compact source also prefers high caps; under H2 only the fast source does. Not yet run.",
        "zh": "若 H1 成立，紧凑震源的合成数据也会偏好高上限；若 H2 成立，只有快速震源如此。尚未进行。"
      },
      "preSources": [
        "warren2014"
      ],
      "postSources": [
        "usgs_us7000hcmn"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
