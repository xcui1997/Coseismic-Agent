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
        "en": "Abstract read. A 10-month local network shows that the interplate seismogenic zone reaches about 45 km depth, with a double seismic zone 20–30 km below it; convergence is 25–43 mm/yr in the central section.",
        "zh": "已读摘要。10 个月的本地台网观测显示，板间发震带延伸至约 45 km 深，其下 20–30 km 有双地震带；中段汇聚速率为 25–43 mm/yr。"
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
        "en": "Abstract read. Rupture along dip affects P and the depth phases in opposite ways, which can resolve the fault plane; the method can fail for along-strike rupture and very shallow events.",
        "zh": "已读摘要。沿倾向破裂对 P 波与深度震相的影响相反，可用于分辨断层面；沿走向破裂或极浅地震时方法可能失效。"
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
        "en": "Here the interface is seismogenic down to about 45 km, and the plate below it has its own double seismic zone [[baillard2015]]. Both settings can produce reverse faulting at these depths.",
        "zh": "此处界面在约 45 km 以浅可发震，其下板块另有双地震带 [[baillard2015]]。在这些深度，两种环境都可能产生逆断层地震。"
      },
      "finding": {
        "en": "Our model uses the west-dipping plane (167°/49°). The east-dipping plane (334°/42°), which is closer to an interface, is not excluded: the difference of 1.7 % is below the noise of 4.5 %. Slip centroid 32 km, W-phase 20 km, USGS 45.5 km.",
        "zh": "本分析模型采用西倾节面（167°/49°）。东倾节面（334°/42°）更接近界面，不能排除：1.7% 的差异小于 4.5% 的噪声。滑动矩心 32 km，W 震相 20 km，USGS 为 45.5 km。"
      },
      "approach": {
        "en": "Fix the depth with pP and sP, then compare P with the depth phases for along-dip rupture on each plane [[he2017]].",
        "zh": "用 pP 与 sP 确定深度，再针对各节面的沿倾向破裂比较 P 波与深度震相 [[he2017]]。"
      },
      "hypotheses": {
        "en": "H1: thrust slip on the interface. H2: reverse faulting inside the slab. H3: reverse faulting in the upper plate.",
        "zh": "H1：界面上的逆冲滑动。H2：板片内逆断层。H3：上覆板块内逆断层。"
      },
      "test": {
        "en": "Depth relative to the local interface separates them: on it (H1), more than 10 km below (H2) or above (H3). H1 also needs the gentle dip of the interface. Not yet run.",
        "zh": "相对当地界面的深度可区分：位于界面（H1），低于界面 10 km 以上（H2）或高于界面（H3）。H1 还要求与界面一致的缓倾角。尚未进行。"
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
        "en": "Our slip is compact: L80 is 26 km and the peak is 1.2 m (1.0–1.4 m). The selected FF model has Tmain 15.7 s and t95 26.4 s. No back-projection frame is usable, and the model was not compared with the block boundary.",
        "zh": "本分析滑动区紧凑：L80 为 26 km，最大滑动 1.2 m（1.0–1.4 m）。选定 FF 模型的 Tmain 为 15.7 秒、t95 为 26.4 秒。没有可用的反投影帧，模型也未与块体边界比较。"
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
        "en": "H1 predicts slip and aftershocks that end sharply at the boundary; H2 predicts that they cross it or end elsewhere. Not yet run.",
        "zh": "H1 预测滑动与余震在边界处骤然终止；H2 预测它们越过边界或止于别处。尚未进行。"
      },
      "preSources": [
        "taylor1980",
        "baillard2015"
      ],
      "postSources": [
        "usgs_us7000j2yw"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
