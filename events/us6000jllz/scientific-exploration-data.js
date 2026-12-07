window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2023-02-06 01:17:34 UTC",
  "intro": {
    "en": "Four questions connect pre-earthquake knowledge with this event’s FM, BP and finite-fault products. Later papers are shown separately as comparisons.",
    "zh": "四个问题结合震前认识与本事件的 FM、BP 和有限断层结果；震后论文单独用于对照。"
  },
  "reviewNote": {
    "en": "Order is qualitative research prioritization, not a literature score or an external scientist review.",
    "zh": "排序为定性研究优先级，并非文献统计得分或外部科学家评审。"
  },
  "criteria": [],
  "sources": [
    {
      "id": "bulut2012",
      "title": "Bulut et al. (2012)",
      "url": "https://doi.org/10.1029/2011JB008966",
      "journal": "JGR: Solid Earth",
      "date": "2012",
      "phase": "pre",
      "authors": "Bulut et al."
    },
    {
      "id": "guvercin2022",
      "title": "Güvercin et al. (2022)",
      "url": "https://doi.org/10.1093/gji/ggac045",
      "journal": "Geophysical Journal International",
      "date": "2022",
      "phase": "pre",
      "authors": "Güvercin et al."
    },
    {
      "id": "pousse2020",
      "title": "Pousse-Beltran et al. (2020)",
      "url": "https://doi.org/10.1029/2020GL088136",
      "journal": "Geophysical Research Letters",
      "date": "2020",
      "phase": "pre",
      "authors": "Pousse-Beltran et al."
    },
    {
      "id": "xu2023",
      "title": "Xu et al. (2023)",
      "url": "https://www.nature.com/articles/s43247-023-01030-x",
      "journal": "Communications Earth & Environment",
      "date": "2023",
      "phase": "post",
      "authors": "Xu et al."
    },
    {
      "id": "complex2023",
      "title": "Liu et al. (2023)",
      "url": "https://www.nature.com/articles/s41467-023-41404-5",
      "journal": "Nature Communications",
      "date": "2023",
      "phase": "post",
      "authors": "Liu et al."
    },
    {
      "id": "vavra2025",
      "title": "Vavra et al. (2025)",
      "url": "https://www.nature.com/articles/s43247-024-01969-5",
      "journal": "Communications Earth & Environment",
      "date": "2025",
      "phase": "post",
      "authors": "Vavra et al."
    },
    {
      "id": "pulse2023",
      "title": "Čejka et al. (2023)",
      "url": "https://www.nature.com/articles/s43247-023-01076-x",
      "journal": "Communications Earth & Environment",
      "date": "2023",
      "phase": "post",
      "authors": "Čejka et al."
    }
  ],
  "questions": [
    {
      "id": "segments",
      "rank": 1,
      "category": {
        "en": "Rupture process",
        "zh": "破裂过程"
      },
      "title": {
        "en": "How did rupture cross the mapped fault segments?",
        "zh": "破裂如何穿越已知断层分段？"
      },
      "finding": {
        "en": "The pre-v0.5 automatic NP1 uses one planar fault (the v0.5 rerun keeps the NE–SW plane, now NP2, FM shallow-indeterminate); the new supervised solution uses three published USGS segments. NA and AK back-projection provide complementary time-dependent peaks.",
        "zh": "v0.5 前自动 NP1 使用单一平面（v0.5 重跑仍为 NE–SW 向节面，现为 NP2，FM 浅源不确定）；新的人工监督解采用 USGS 发表的三段几何。NA 和 AK 反投影给出互补的时间变化峰。"
      },
      "approach": {
        "en": "Connect rupture propagation with the mapped segmented fault system; compare single-plane and three-segment solutions with additional observations.",
        "zh": "将破裂传播与已知断层分段联系起来，并用更多观测对比单平面与三段解。"
      },
      "hypotheses": {
        "en": "Rupture continued across connected segments; it jumped between segments; or the apparent complexity reflects array resolution and a simplified model plane.",
        "zh": "破裂沿相连段连续扩展；在断层段间跳跃；或表观复杂性主要来自阵列分辨率和单平面简化。"
      },
      "test": {
        "en": "Project all above-noise peaks onto mapped fault traces; compare NA and AK with synthetic point-spread and leave-one-array tests. Evaluate the existing single-plane and segmented trials using withheld waveforms and surface displacement.",
        "zh": "将超过噪声门的峰投影到已知断层，比较 NA 与 AK 并开展点扩散、删阵合成试验；用留出的波形与地表位移评价已有单平面和分段试验。"
      },
      "preSources": [
        {
          "id": "guvercin2022",
          "match": {
            "en": "Documents the segmentation and kinematics of the East Anatolian Fault before 2023.",
            "zh": "总结 2023 年前东安纳托利亚断层的分段与运动学。"
          }
        }
      ],
      "postSources": [
        {
          "id": "complex2023",
          "match": {
            "en": "The published event study reports complex multi-fault rupture; its model differs from the USGS three-segment geometry used here.",
            "zh": "论文报告了本事件的多断层破裂；其模型不同于此处使用的 USGS 三段几何。"
          }
        },
        {
          "id": "xu2023",
          "match": {
            "en": "Uses back-projection to investigate rupture across multiple segments.",
            "zh": "使用反投影研究多断层段破裂。"
          }
        }
      ]
    },
    {
      "id": "radiation",
      "rank": 2,
      "category": {
        "en": "Rupture process",
        "zh": "破裂过程"
      },
      "title": {
        "en": "Where does high-frequency radiation occur relative to large slip?",
        "zh": "高频辐射与大滑动区在何处重合或分离？"
      },
      "finding": {
        "en": "Above-noise NA and AK peaks can be compared with the new three-segment slip models. BP tracks high-frequency radiation while FF describes moment release; the two measurements have different resolution.",
        "zh": "可比较 NA、AK 超噪声峰与新的三段滑动模型；BP 表征高频辐射，FF 表征矩释放，两者分辨率不同。"
      },
      "approach": {
        "en": "High priority: distinguish a material-property contrast or segment transition from apparent separation caused by the observing geometry.",
        "zh": "高优先级：区分真实介质或断层段变化与观测几何造成的表观分离。"
      },
      "hypotheses": {
        "en": "High-frequency radiation is concentrated on the edges of high slip or segment transitions; it overlaps the slip patches; or offset and late peaks arise from array response and scattering.",
        "zh": "高频辐射集中于大滑动边缘或断层段转换处；与大滑动区重合；或偏移及晚期峰来自阵列响应与散射。"
      },
      "test": {
        "en": "Compare NA and AK independently across frequency bands and model realizations; predict array response for each FF source and quantify spatial uncertainty before interpreting offsets. Inspect late competing peaks without removing peaks that exceed their noise gate.",
        "zh": "分阵列、分频带并结合多套 FF 模型比较；为每个 FF 源预测阵列响应并量化空间不确定度，再解释间距。晚期竞争峰继续展示超过噪声门的结果。"
      },
      "preSources": [
        {
          "id": "pousse2020",
          "match": {
            "en": "Shows heterogeneous 2020 Elazığ rupture along the same fault system.",
            "zh": "展示同一断层系统 2020 年埃拉泽地震的非均匀破裂。"
          }
        }
      ],
      "postSources": [
        {
          "id": "xu2023",
          "match": {
            "en": "Independent multi-array BP study reports complex propagation; it is not a validation of this project’s own peaks.",
            "zh": "独立多阵列 BP 研究报告复杂传播；这不等同于对本项目峰值的验证。"
          }
        }
      ]
    },
    {
      "id": "cycle",
      "rank": 3,
      "category": {
        "en": "Earthquake cycle",
        "zh": "地震周期"
      },
      "title": {
        "en": "How did accumulated strain and fault segmentation shape the event?",
        "zh": "长期应变积累与断层分段如何影响本次破裂？"
      },
      "finding": {
        "en": "The event’s large magnitude and spatially extended FF model motivate comparison with pre-event strain accumulation and the historical sequence; this project has not yet calculated segment-wise slip deficit.",
        "zh": "本事件震级较大且 FF 模型空间范围较广，值得与震前应变积累和历史地震序列比较；本项目尚未计算各段滑动亏损。"
      },
      "approach": {
        "en": "High priority for earthquake-cycle interpretation: test segment-specific loading rather than assuming uniform recurrence.",
        "zh": "地震周期的重要问题：检验各段加载差异，不预设均匀重复周期。"
      },
      "hypotheses": {
        "en": "Slip scales with accumulated segment deficit; cascading transfers rupture beyond a single segment’s deficit; or historical-event and coupling uncertainties preclude a clear distinction.",
        "zh": "同震滑动随各段累积亏损变化；级联破裂使部分断层段滑动超过本段亏损；或历史事件与耦合不确定度使两者难以区分。"
      },
      "test": {
        "en": "Compile pre-event geodetic rates and dated paleoseismic intervals; propagate their uncertainties into segment-level deficit ranges. Compare independent slip models at matched spatial resolution, testing sensitivity to uncertain rupture assignments.",
        "zh": "整理震前大地测量速率与古地震年代，将其不确定度传播到分段滑动亏损；统一分辨率比较多套独立滑动模型，测试历史破裂归属对结论的影响。"
      },
      "preSources": [
        {
          "id": "bulut2012",
          "match": {
            "en": "Documents regional slip rates and historical seismicity.",
            "zh": "提供区域滑动速率与历史地震活动背景。"
          }
        },
        {
          "id": "guvercin2022",
          "match": {
            "en": "Analyzes segment-dependent seismicity and deformation before the event.",
            "zh": "分析震前各断层段地震活动与变形差异。"
          }
        }
      ],
      "postSources": [
        {
          "id": "vavra2025",
          "match": {
            "en": "Compares published 2023 slip models with historical and geodetic deficits, finding coseismic slip equal to or greater than accumulated deficit.",
            "zh": "结合历史资料、大地测量与发表滑动模型，发现同震滑动达到或超过累计滑动亏损。"
          }
        }
      ]
    },
    {
      "id": "hazard",
      "rank": 4,
      "category": {
        "en": "Earthquake hazard",
        "zh": "地震风险"
      },
      "title": {
        "en": "How did rupture geometry and directivity shape strong shaking?",
        "zh": "破裂几何和方向性如何影响强地面运动？"
      },
      "finding": {
        "en": "The pre-v0.5 NP1 finite-fault model (built on the pre-v0.5 FF; not yet re-evaluated against the v0.5 rerun) gives an extended far-field rupture scenario; near-field ground-motion predictions and station-by-station validation are not yet included in this report.",
        "zh": "v0.5 前 NP1 有限断层（基于 v0.5 前 FF，尚未依 v0.5 重跑重新评估）给出远场破裂情景；本报告尚无近场地震动预测及逐站验证。"
      },
      "approach": {
        "en": "Hazard priority: use a realistic rupture ensemble to separate source effects from path and site amplification.",
        "zh": "风险研究方向：通过多种破裂情景区分震源方向性与传播路径、场地放大。"
      },
      "hypotheses": {
        "en": "Forward rupture directivity amplifies long-period pulses; local site or basin response dominates; or both act together.",
        "zh": "正向破裂方向性增强长周期脉冲；局地场地或盆地响应占主导；或二者共同作用。"
      },
      "test": {
        "en": "Forward-model candidate rupture geometries with site and velocity-model ensembles; compare held-out strong-motion stations for pulse timing, orientation, peak velocity and spectral response. Evaluate source, path and site terms separately.",
        "zh": "对候选破裂几何及多套速度、场地模型进行正演；用留出的强震台站比较脉冲时间、方向、峰值速度与反应谱，并分别评估震源、路径和场地效应。"
      },
      "preSources": [
        {
          "id": "guvercin2022",
          "match": {
            "en": "Provides the segmented regional geometry needed for rupture and hazard scenarios.",
            "zh": "提供建立破裂与风险情景所需的区域断层分段背景。"
          }
        }
      ],
      "postSources": [
        {
          "id": "pulse2023",
          "match": {
            "en": "The later study analyzes long-period directivity pulses and strong-motion modeling for this earthquake.",
            "zh": "震后研究分析了本事件长周期方向性脉冲和强地震动模拟。"
          }
        }
      ]
    }
  ],
  "methodNote": {
    "en": "Questions are formulated using pre-event context and this event’s products; later publications are comparisons only. Priorities are qualitative. Proposed tests remain future work.",
    "zh": "问题由震前背景和本事件结果提出，后续论文仅作对照；排序为定性判断，验证试验为后续工作。"
  }
};
