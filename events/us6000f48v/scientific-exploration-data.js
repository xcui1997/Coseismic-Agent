window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2021-08-11 17:46:13.143 UTC",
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
      "id": "stewart1979",
      "phase": "pre",
      "title": "The 1976 August 16, Mindanao, Philippine earthquake (Ms = 7.8) - evidence for a subduction zone south of Mindanao",
      "authors": "G. S. Stewart and S. N. Cohn",
      "journal": "Geophysical Journal International, 57, 51–65",
      "date": "1979-04-01",
      "url": "https://doi.org/10.1111/j.1365-246x.1979.tb03771.x",
      "summary": {
        "en": "Abstract read. The 1976 Moro Gulf earthquake was a shallow thrust event on a less prominent trench south of Mindanao, not on the Philippine Trench; most seismicity there is deeper than 500 km.",
        "zh": "已读摘要。1976 年莫罗湾地震是棉兰老岛以南一条次要海沟上的浅源逆冲事件，而非发生在菲律宾海沟；该处地震大多深于 500 km。"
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
        "en": "Original pp. 3663–3665: shallow and intermediate seismicity and high-angle reverse faulting constrain the separate Molucca Sea collision zone; this is regional context, not a local 2021 source observation.",
        "zh": "原刊第 3663–3665 页：浅至中深源地震及高角度逆断层约束另一区域的马鲁古海碰撞带，是区域背景，并非 2021 年震源的当地观测。"
      }
    },
    {
      "id": "quebral1996",
      "phase": "pre",
      "title": "The onset of movement on the Philippine Fault in eastern Mindanao: A transition from a collision to a strike-slip environment",
      "authors": "R. D. Quebral, M. Pubellier and C. Rangin",
      "journal": "Tectonics, 15, 713–726",
      "date": "1996-08",
      "url": "https://doi.org/10.1029/95tc00480",
      "summary": {
        "en": "Abstract read. Eastern Mindanao evolved from arc–arc collision to strike-slip motion on the Philippine Fault, which reuses older collision structures.",
        "zh": "已读摘要。棉兰老岛东部由弧弧碰撞演变为沿菲律宾断层的走滑运动，该断层利用了较早的碰撞构造。"
      }
    },
    {
      "id": "usgs_us6000f48v",
      "phase": "post",
      "title": "M 7.1 – 60 km ENE of Pondaguitan, Philippines: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2021-08-11",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us6000f48v",
      "summary": {
        "en": "Product data read: Mww 7.1, 50.5 km; finite fault peak slip 0.76 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.1, 50.5 km；有限断层最大滑动 0.76 m。仅作对照。"
      }
    },
    {
      "id": "madlazim2024",
      "phase": "post",
      "title": "Implementing and evaluating an automatic centroid moment tensor procedure for the Indonesia region and surrounding areas",
      "authors": "Madlazim et al.",
      "journal": "Earth and Planetary Physics, 8, 609–620",
      "date": "2024",
      "url": "https://doi.org/10.26464/epp2024039",
      "summary": {
        "en": "Full article: event-specific regional CMT parameters are in Table 2; Table 3 compares the published CMT with GCMT.",
        "zh": "全文：表 2 给出本事件区域 CMT 参数；表 3 比较作者的 CMT 与 GCMT。"
      }
    }
  ],
  "questions": [
    {
      "id": "interface-or-intraplate",
      "category": {
        "en": "Tectonic origin",
        "zh": "构造成因"
      },
      "title": {
        "en": "Did this earthquake break the plate interface, or a fault inside a plate?",
        "zh": "这次地震破裂的是板块界面，还是板块内部的断层？"
      },
      "background": {
        "en": "The southern Mindanao region has trench subduction [[stewart1979]]; a separate Molucca Sea study illustrates intraplate reverse faulting in an arc-collision setting [[mccaffrey1982]]. Whether either applies locally requires a slab-geometry comparison.",
        "zh": "棉兰老岛南部存在海沟俯冲 [[stewart1979]]；另一区域马鲁古海的研究展示了弧碰撞背景下的板内逆断层 [[mccaffrey1982]]。是否适用于本地需比较板片几何。"
      },
      "finding": {
        "en": "Both our nodal planes dip about 50° and slip obliquely. The slip centroid is at 48.6 km depth. A dip of 50° is steep for a plate interface, but we have not compared it with the local slab shape.",
        "zh": "我们的两个节面倾角都约 50°，为斜向滑动，滑动质心深 48.6 km。50° 的倾角对板块界面来说偏陡，但我们尚未与当地板片形态比较。"
      },
      "approach": {
        "en": "Compare the depth and both planes with the slab surface, using relocated local earthquakes.",
        "zh": "利用重定位的地方震，将深度和两个面与板片表面比较。"
      },
      "hypotheses": {
        "en": "H1: the interface below the Philippine Trench forearc. H2: a fault inside the subducting plate. H3: a fault in the upper plate.",
        "zh": "H1：菲律宾海沟弧前之下的界面。H2：俯冲板块内的断层。H3：上覆板块内的断层。"
      },
      "test": {
        "en": "Compare each plane and relocated aftershocks with the local slab surface and its uncertainty. Interface slip should lie near and be consistent with the interface; intraplate slip can be either parallel or oblique to it. Not yet run.",
        "zh": "比较两个节面及重定位余震与当地板片表面及其不确定度。界面滑动应位于界面附近并与其相符；板内断层可以平行或斜交界面。尚未进行。"
      },
      "preSources": [
        "stewart1979",
        "mccaffrey1982"
      ],
      "postSources": [
        "usgs_us6000f48v"
      ]
    },
    {
      "id": "which-plane",
      "category": {
        "en": "Fault plane",
        "zh": "断层面"
      },
      "title": {
        "en": "Which of the two equally steep planes slipped?",
        "zh": "两个同样陡的面，哪一个发生了滑动？"
      },
      "background": {
        "en": "The faults of eastern Mindanao include reused collision structures [[quebral1996]], so the fault orientation cannot be assumed.",
        "zh": "棉兰老岛东部的断层包括重新利用的碰撞构造 [[quebral1996]]，因此不能预设断层走向。"
      },
      "finding": {
        "en": "Our retained plane strikes 31° and dips 51°. The other plane has a mean objective 0.4% lower, within the 3.8% seed noise; the two planes are not resolved by this test.",
        "zh": "本分析保留的节面走向 31°、倾角 51°；另一面的平均目标函数低 0.4%，在 3.8% 的种子噪声内，因此该检验尚未分辨两个面。"
      },
      "approach": {
        "en": "Relocate aftershocks and test P and SH pulse widths for directivity along each strike.",
        "zh": "重定位余震，并沿各走向检验 P 与 SH 脉冲宽度的方向性。"
      },
      "hypotheses": {
        "en": "H1: the plane striking about 31°. H2: the plane striking about 160°.",
        "zh": "H1：走向约 31° 的面。H2：走向约 160° 的面。"
      },
      "test": {
        "en": "The two strikes differ by about 50° in azimuth modulo 180°, so aftershocks 20–40 km long would separate them if location errors are below 10 km. Not yet run.",
        "zh": "两个走向（按 180° 取模）相差约 50°，若定位误差小于 10 km，长 20–40 km 的余震带即可区分。尚未进行。"
      },
      "preSources": [
        "quebral1996"
      ],
      "postSources": [
        "usgs_us6000f48v",
        "madlazim2024"
      ],
      "researchHighlights": [
        {
          "sourceId": "madlazim2024",
          "finding": {
            "en": "The published 2021 solution has one plane 179°/54°/71° and reports Mw 7.1.",
            "zh": "发表的 2021 年解给出一个节面 179°/54°/71°、Mw 7.1。"
          },
          "learning": {
            "en": "Compare separately produced mechanisms while keeping focal and centroid depths distinct.",
            "zh": "比较另行反演的机制，同时区分焦深与矩心深度。"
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
