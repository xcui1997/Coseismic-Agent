window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2022-09-14 11:04:06.558 UTC",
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
      "id": "pascal1978",
      "phase": "pre",
      "title": "Precise relocations of earthquakes and seismotectonics of the New Hebrides Island Arc",
      "authors": "G. Pascal, B. L. Isacks, M. Barazangi and J. Dubois",
      "journal": "Journal of Geophysical Research: Solid Earth, 83, 4957–4973",
      "date": "1978-10-10",
      "url": "https://doi.org/10.1029/jb083ib10p04957",
      "summary": {
        "en": "Abstract read. The intermediate-depth seismic zone dips about 70° and is about 20 km thick along at least 700 km; the central arc, where the d’Entrecasteaux fracture zone subducts, has a gentler shallow zone and a seismic gap at 50–120 km.",
        "zh": "已读摘要。中深地震带倾角约 70°、厚约 20 km，至少延续 700 km；当特尔卡斯托破裂带俯冲处的中段弧浅部倾角较缓，并在 50–120 km 深处有地震空缺。"
      }
    },
    {
      "id": "baillard2018",
      "phase": "pre",
      "title": "Tracking subducted ridges through intermediate-depth seismicity in the Vanuatu subduction zone",
      "authors": "C. Baillard, W. C. Crawford, V. Ballu, B. Pelletier and E. Garaebiti",
      "journal": "Geology, 46, 767–770",
      "date": "2018-07-19",
      "url": "https://doi.org/10.1130/g45010.1",
      "summary": {
        "en": "Abstract read. Aligned intermediate-depth earthquakes beneath Vanuatu are interpreted as traces of subducted ridges, probably caused by stronger hydration of the plate before subduction.",
        "zh": "已读摘要。瓦努阿图之下呈线状排列的中深地震被解释为俯冲海岭的痕迹，可能由俯冲前板块水化较强引起。"
      }
    },
    {
      "id": "warren2010",
      "phase": "pre",
      "title": "Measurement of differential rupture duration as constraints on the source finiteness of deep-focus earthquakes: 2. Synthetic tests to estimate errors in rupture vectors and their effect on fault plane identification",
      "authors": "L. M. Warren",
      "journal": "Journal of Geophysical Research: Solid Earth, 115",
      "date": "2010-09",
      "url": "https://doi.org/10.1029/2009jb007071",
      "summary": {
        "en": "Abstract read. Synthetic tests show that differences in rupture duration between stations can identify the fault plane of deep earthquakes when stations surround the event; earlier work found only subhorizontal planes at 100–300 km in Tonga and Middle America.",
        "zh": "已读摘要。合成检验表明，若台站环绕震源，各台破裂持续时间的差异可识别深震断层面；此前研究在汤加与中美洲 100–300 km 深处只识别出近水平断层面。"
      }
    },
    {
      "id": "usgs_us7000i7ya",
      "phase": "post",
      "title": "M 7.0 – 209 km SSE of Isangel, Vanuatu: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2022-09-14",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000i7ya",
      "summary": {
        "en": "Product data read: Mww 7.0, 150.5 km; finite fault peak slip 1.39 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 150.5 km；有限断层最大滑动 1.39 m。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "intraslab-plane",
      "category": {
        "en": "Intraslab fault plane",
        "zh": "板内断层面"
      },
      "title": {
        "en": "Which plane broke: the steep east–west one or the gentle one?",
        "zh": "破裂的是陡倾的东西向节面，还是缓倾节面？"
      },
      "background": {
        "en": "Studies of 100–300 km deep earthquakes in Tonga and Middle America found only subhorizontal fault planes. Synthetic tests suggest that this is not a bias of the method [[warren2010]].",
        "zh": "对汤加与中美洲 100–300 km 深地震的研究只识别出近水平断层面；合成检验表明这并非方法偏差 [[warren2010]]。"
      },
      "finding": {
        "en": "Our model uses the steep plane (275°/81°). The gentle plane (19°/32°) fits 3.1 % worse, which we do not count as resolved (noise 2.6 %). All 10 usable back-projection frames lie within 12 km of the slip, so the source is compact and its direction is not claimed.",
        "zh": "本分析模型采用陡倾节面（275°/81°）。缓倾节面（19°/32°）拟合差 3.1%，本分析不视为可分辨（噪声 2.6%）。10 个可用反投影帧都在滑动区 12 km 内，因此震源紧凑，不声称方向。"
      },
      "approach": {
        "en": "Measure the P-pulse duration at all distances and azimuths, and compare it with synthetic pulses for both planes.",
        "zh": "测量各距离与方位的 P 脉冲持续时间，并与两个节面的合成脉冲比较。"
      },
      "hypotheses": {
        "en": "H1: rupture on the steep plane across the slab. H2: rupture on the gentle plane. H3: a source too compact to tell.",
        "zh": "H1：沿横切板片的陡面破裂。H2：沿缓倾面破裂。H3：震源过于紧凑，无法区分。"
      },
      "test": {
        "en": "H1 allows pulse lengths that change with take-off angle through vertical rupture; H2 predicts change mainly with azimuth. H3 predicts no change above the noise. Not yet run.",
        "zh": "H1 允许垂向破裂使脉冲长度随离源角变化；H2 预测主要随方位变化；H3 预测变化不超过噪声。尚未进行。"
      },
      "preSources": [
        "warren2010",
        "pascal1978"
      ],
      "postSources": [
        "usgs_us7000i7ya"
      ]
    },
    {
      "id": "depth-in-slab",
      "category": {
        "en": "Depth in the slab",
        "zh": "板片内深度"
      },
      "title": {
        "en": "Did the earthquake start in the upper or the lower part of the slab?",
        "zh": "地震发生在板片上部还是下部？"
      },
      "background": {
        "en": "The seismic zone here is only about 20 km thick [[pascal1978]], so the position inside the slab needs a depth error well below 20 km.",
        "zh": "该区地震带仅厚约 20 km [[pascal1978]]，因此判定板片内位置要求深度误差远小于 20 km。"
      },
      "finding": {
        "en": "Our depths disagree: the slip centroid is at 132 km (131–133 km) and the W-phase depth is 110 km, while the USGS moment tensor gives 150.5 km. The spread is twice the thickness of the seismic zone.",
        "zh": "本分析的深度不一致：滑动矩心在 132 km（131–133 km），W 震相深度为 110 km，而 USGS 矩张量为 150.5 km。差异达地震带厚度的两倍。"
      },
      "approach": {
        "en": "Pick pP and sP at many stations and relocate the event together with nearby earthquakes.",
        "zh": "在多个台站拾取 pP 与 sP，并与附近地震一起重定位。"
      },
      "hypotheses": {
        "en": "H1: near the top of the slab, in hydrated crust or uppermost mantle. H2: in the slab interior.",
        "zh": "H1：靠近板片顶部，位于水化地壳或最上部地幔。H2：位于板片内部。"
      },
      "test": {
        "en": "Relative depth to earthquakes near the slab top separates them: less than about 10 km for H1, more for H2. Not yet run.",
        "zh": "与板片顶部附近地震的相对深度可区分：H1 小于约 10 km，H2 更大。尚未进行。"
      },
      "preSources": [
        "pascal1978",
        "baillard2018"
      ],
      "postSources": [
        "usgs_us7000i7ya"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
