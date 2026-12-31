window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2020-06-18 12:49:53.844 UTC",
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
      "id": "collot1998",
      "phase": "pre",
      "title": "Forearc structures and tectonic regimes at the oblique subduction zone between the Hikurangi Plateau and the southern Kermadec margin",
      "authors": "J.-Y. Collot and B. Davy",
      "journal": "Journal of Geophysical Research: Solid Earth, 103, 623–650",
      "date": "1998-01-10",
      "url": "https://doi.org/10.1029/97jb02474",
      "summary": {
        "en": "Abstract read. Swath bathymetry and geophysical data show a segmented inner trench wall at the southern Kermadec margin. Transcurrent faults cut the lower margin, and strike-slip deformation is linked to strong coupling with the Hikurangi Plateau.",
        "zh": "已读摘要。多波束测深与地球物理资料显示克马德克南段海沟内壁分段。下部边缘被走滑断层切割，走滑变形与希库朗伊高原的强耦合有关。"
      }
    },
    {
      "id": "billen2005",
      "phase": "pre",
      "title": "Constraints on subducting plate strength within the Kermadec trench",
      "authors": "M. I. Billen and M. Gurnis",
      "journal": "Journal of Geophysical Research: Solid Earth, 110",
      "date": "2005-05",
      "url": "https://doi.org/10.1029/2004jb003308",
      "summary": {
        "en": "Original sections 5 and 6: ship-track gravity–topography admittance suggests lower flexural rigidity toward the trench; estimates depend on track geometry, loading history and plate model.",
        "zh": "原文第 5、6 节：航迹重力—地形导纳提示挠曲刚度向海沟降低；估计受航迹几何、加载历史及板块模型影响。"
      }
    },
    {
      "id": "oliveira2021",
      "phase": "post",
      "title": "T-wave propagation from the Pacific to the Atlantic: The 2020 Mw7.4 Kermadec Trench earthquake case",
      "authors": "T. C. A. Oliveira, Y.-T. Lin, N. Kushida, S. M. Jesus and P. Nielsen",
      "journal": "JASA Express Letters, 1",
      "date": "2021-12-01",
      "url": "https://doi.org/10.1121/10.0008939",
      "summary": {
        "en": "Full text, pp. 2 and 5: T waves recorded 15,127 km away; 3-D propagation models diffraction at Drake Passage. Receiver arrival azimuth is not rupture direction; hydrophone data were supplied under restricted access.",
        "zh": "全文第 2、5 页：T 波在 15,127 km 外记录；三维传播模拟显示德雷克海峡的衍射。接收端到波方位并非破裂方向；水听器数据为受限提供。"
      }
    },
    {
      "id": "usgs_us6000ae4n",
      "phase": "post",
      "title": "M 7.4 – south of the Kermadec Islands: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2020-06-18",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us6000ae4n",
      "summary": {
        "en": "Product data read: Mww 7.4, 35.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.4, 35.5 km。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "fault-plane-37",
      "category": {
        "en": "Fault geometry",
        "zh": "断层几何"
      },
      "title": {
        "en": "Which nodal plane ruptured in this strike-slip earthquake?",
        "zh": "这次走滑地震破裂的是哪个节面？"
      },
      "background": {
        "en": "Strike-slip faults occur in the southern Kermadec forearc [[collot1998]]; regional gravity–topography modelling suggests incoming-plate flexural weakening near the trench [[billen2005]], without identifying this event’s fault plane.",
        "zh": "克马德克南段弧前存在走滑断层 [[collot1998]]；区域重力—地形模型提示入俯板块靠近海沟时挠曲强度降低 [[billen2005]]，但不能据此识别本次断层面。"
      },
      "finding": {
        "en": "The selected model strikes 119° and dips 64°. Across three seeds, the other plane has a 1.70% higher mean objective, while same-plane seed variation is 0.47%. The historical BP display has one usable frame near the epicentre; it does not determine the rupture plane.",
        "zh": "选定模型走向 119°、倾角 64°；三种子下另一节面的平均目标函数高 1.70%，同一节面种子变化为 0.47%。历史 BP 图只有一个震中附近可用帧，无法判定破裂面。"
      },
      "approach": {
        "en": "Relocate the aftershocks with regional New Zealand stations and compare their trend with the two strikes.",
        "zh": "用新西兰区域台站重新定位余震，将其走向与两个节面比较。"
      },
      "hypotheses": {
        "en": "H1: rupture on the plane striking about 119°. H2: rupture on the plane striking about 211°. H3: slip on both planes.",
        "zh": "H1：沿走向约 119° 的节面破裂。H2：沿走向约 211° 的节面破裂。H3：两个节面都有滑动。"
      },
      "test": {
        "en": "Compare relocated aftershocks with both nodal-plane trends, allowing for location errors and potential off-fault activity. A multi-fault hypothesis requires further evidence. Not yet run.",
        "zh": "将重定位余震与两个节面走向比较，并考虑定位误差和离断层活动；多断层假说还需其他证据。尚未运行。"
      },
      "preSources": [
        "collot1998",
        "billen2005"
      ],
      "postSources": [
        "usgs_us6000ae4n",
        "oliveira2021"
      ],
      "researchHighlights": [
        {
          "sourceId": "oliveira2021",
          "finding": {
            "en": "Observed T waves and 3-D propagation modelling document long-range propagation and diffraction [[oliveira2021]].",
            "zh": "T 波观测和三维传播模拟揭示远距离传播与衍射 [[oliveira2021]]。"
          },
          "learning": {
            "en": "The receiver arrival azimuth is controlled by the propagation path and does not identify the earthquake rupture plane.",
            "zh": "接收端到波方位受到传播路径影响，不能直接识别地震破裂面。"
          }
        },
        {
          "sourceId": "usgs_us6000ae4n",
          "finding": {
            "en": "The post-event USGS mechanism reports planes striking 211° and 120°.",
            "zh": "震后 USGS 机制给出走向分别为 211° 和 120° 的两个节面。"
          },
          "learning": {
            "en": "Compare both mechanisms and their uncertainties; the agency product is an event result, not pre-event context.",
            "zh": "比较两个机制及其不确定性；机构产品是本次事件结果，不是震前背景。"
          }
        }
      ]
    },
    {
      "id": "composite-37",
      "category": {
        "en": "Source complexity",
        "zh": "震源复杂性"
      },
      "title": {
        "en": "Does deviatoric 2|ε| reflect a composite source?",
        "zh": "偏张量 2|ε| 是否反映复合震源？"
      },
      "background": {
        "en": "Bathymetry shows several fault systems at this margin [[collot1998]], so rupture on more than one fault is plausible.",
        "zh": "海底地形显示该边缘存在多组断层 [[collot1998]]，因此多条断层共同破裂是可能的。"
      },
      "finding": {
        "en": "The W-phase deviatoric 2|ε| is 56%. The selected one-plane FF model has a second moment-rate peak near 14 s; its 30–55 s tail varies between seeds. Tmain is 51.5 s and t95 is 46.8 s; FF and W-phase centroid depths are 18.6 and 38 km, respectively. A composite source is a hypothesis to test.",
        "zh": "W-phase 偏张量 2|ε| 为 56%。选定的单断层 FF 模型在约 14 秒有第二个矩率峰，30–55 秒尾部随种子变化；Tmain 为 51.5 秒，t95 为 46.8 秒。FF 与 W-phase 矩心深度分别为 18.6 和 38 km。复合震源是待检验的假设。"
      },
      "approach": {
        "en": "Invert for two point sources with free mechanisms, then compare with one double couple using the same data.",
        "zh": "反演两个机制自由的点源，并用相同数据与单一双力偶比较。"
      },
      "hypotheses": {
        "en": "H1: two subevents with different mechanisms. H2: one double couple, with the non-double-couple part caused by noise or structure.",
        "zh": "H1：两个机制不同的子事件。H2：单一双力偶，非双力偶成分来自噪声或结构误差。"
      },
      "test": {
        "en": "Compare one- and two-source inversions using station resampling, held-out waveforms and synthetics with varied depth and structure. Not yet run.",
        "zh": "用台站重采样、留出波形以及不同深度和结构的合成数据比较单源与双源反演。尚未运行。"
      },
      "preSources": [
        "collot1998"
      ],
      "postSources": [
        "usgs_us6000ae4n"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
