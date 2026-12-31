window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2021-12-29 18:25:51.962 UTC",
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
      "id": "sandiford2008",
      "phase": "pre",
      "title": "Seismic moment release during slab rupture beneath the Banda Sea",
      "authors": "M. Sandiford",
      "journal": "Geophysical Journal International, 174, 659–671",
      "date": "2008-08",
      "url": "https://doi.org/10.1111/j.1365-246x.2008.03838.x",
      "summary": {
        "en": "Abstract read. High moment release and down-dip extension at 100–200 km depth east of Roma suggest a slab rupture front moving east at about 100 km per million years.",
        "zh": "已读摘要。罗马岛以东 100–200 km 深处的高矩释放与下倾拉张，提示板片撕裂前缘以约每百万年 100 km 向东推进。"
      }
    },
    {
      "id": "mccaffrey1988",
      "phase": "pre",
      "title": "Active tectonics of the Eastern Sunda and Banda Arcs",
      "authors": "R. McCaffrey",
      "journal": "Journal of Geophysical Research: Solid Earth, 93, 15163–15182",
      "date": "1988-12-10",
      "url": "https://doi.org/10.1029/jb093ib12p15163",
      "summary": {
        "en": "Abstract read. Source parameters of 63 large earthquakes (1962–1984) show how the collision with Australia deforms the eastern Sunda and Banda arcs.",
        "zh": "已读摘要。63 次大地震（1962–1984）的震源参数显示与澳大利亚的碰撞如何使巽他弧东段与班达弧变形。"
      }
    },
    {
      "id": "ely2010",
      "phase": "pre",
      "title": "Seismic response to slab rupture and variation in lithospheric structure beneath the Savu Sea, Indonesia",
      "authors": "K. S. Ely and M. Sandiford",
      "journal": "Tectonophysics, 483, 112–124",
      "date": "2010-03",
      "url": "https://doi.org/10.1016/j.tecto.2009.08.027",
      "summary": {
        "en": "Title and metadata read. A study of the seismic response to slab rupture beneath the Savu Sea, west of this event.",
        "zh": "已读题名与元数据。关于本事件以西萨武海之下板片撕裂地震响应的研究。"
      }
    },
    {
      "id": "usgs_us7000g7lx",
      "phase": "post",
      "title": "M 7.3 – 125 km NNE of Lospalos, Timor Leste: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2021-12-29",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000g7lx",
      "summary": {
        "en": "Product data read: Mww 7.3, 170.5 km; finite fault peak slip 1.57 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.3, 170.5 km；有限断层最大滑动 1.57 m。仅作对照。"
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
      "id": "slab-stretching",
      "category": {
        "en": "Slab detachment",
        "zh": "板片拆离"
      },
      "title": {
        "en": "Does this earthquake record stretching of the Banda slab ahead of a tear?",
        "zh": "这次地震是否记录了撕裂前缘之前班达板片的拉伸？"
      },
      "background": {
        "en": "Down-dip extension at 100–200 km depth has been linked to a slab rupture front moving east from Roma; farther ahead, a narrow zone shows unusual compression [[sandiford2008]]. The slab response farther west has also been studied [[ely2010]].",
        "zh": "100–200 km 深处的下倾拉张被认为与由罗马岛向东推进的板片撕裂前缘有关；更前方有一狭窄带显示异常挤压 [[sandiford2008]]。更西侧的板片响应也有研究 [[ely2010]]。"
      },
      "finding": {
        "en": "The mechanism has a steep tension axis and a nearly horizontal north–south pressure axis. This fits stretching along a steep slab, but we have not compared it with the local slab dip. The source is compact (L80 27–36 km, about 15 s). The two planes fit equally well (+0.0 %, noise 2.7 %), so the fault itself is unknown. No back-projection was possible.",
        "zh": "机制的张轴较陡，压轴近水平、近南北向。这与陡倾板片的拉伸相容，但尚未与当地板片倾角比较。震源紧凑（L80 27–36 km，约 15 秒）。两个节面拟合同样好（+0.0%，噪声 2.7%），因此断层面未知。无法做反投影。"
      },
      "approach": {
        "en": "Compare the tension axis with the slab dip at this point, and relocate the aftershocks to find the fault plane.",
        "zh": "将张轴与该处板片倾角比较，并重定位余震以确定断层面。"
      },
      "hypotheses": {
        "en": "H1: down-dip stretching ahead of the tear. H2: bending or in-plane compression of the slab. H3: slip on an inherited fault that is not aligned with the slab stress.",
        "zh": "H1：撕裂前缘之前的下倾拉伸。H2：板片弯曲或板内挤压。H3：沿与板片应力方向不一致的既有断层滑动。"
      },
      "test": {
        "en": "H1 predicts tension axes parallel to the slab dip here and in neighbouring events; H2 pressure axes in the slab plane, or a change of sign across the slab thickness; H3 a mechanism that differs from its neighbours. Not yet run.",
        "zh": "H1 预测本事件与邻近事件的张轴平行于板片下倾方向；H2 预测压轴位于板片面内，或跨板片厚度变号；H3 预测机制与邻近事件不同。尚未进行。"
      },
      "preSources": [
        "sandiford2008",
        "ely2010"
      ],
      "postSources": [
        "usgs_us7000g7lx",
        "madlazim2024"
      ],
      "researchHighlights": [
        {
          "sourceId": "madlazim2024",
          "finding": {
            "en": "The published 2021 solution has one plane 82°/54°/57° and reports Mw 7.4.",
            "zh": "发表的 2021 年解给出一个节面 82°/54°/57°、Mw 7.4。"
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
