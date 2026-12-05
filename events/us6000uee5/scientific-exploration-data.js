window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2026-11-30 03:07:41.480 UTC",
  "intro": {
    "en": "Regional evidence motivates the following testable questions. Location comparison is completed; relocation, stress-transfer and causal tests remain proposed.",
    "zh": "区域证据引出下列可检验问题。已完成目录位置对比；重定位、应力转移及因果检验仍待开展。"
  },
  "reviewNote": {
    "en": "Proposed · not scored",
    "zh": "待检验 · 未评分"
  },
  "criteria": [],
  "sources": [
    {
      "id": "aleutian",
      "title": "Aleutian geodesy (2008)",
      "url": "https://doi.org/10.1029/2007JB005136",
      "journal": "Journal of Geophysical Research",
      "date": "2008",
      "phase": "pre",
      "authors": "Cross & Freymueller"
    },
    {
      "id": "AEC_March2026",
      "title": "A Mysterious Earthquake Sequence Near Buldir Island",
      "authors": "Heather McFarlin",
      "date": "2026-03-11",
      "phase": "pre",
      "journal": "Alaska Earthquake Center · operational agency article",
      "url": "https://earthquake.alaska.edu/mysterious-earthquake-sequence-near-buldir-island",
      "kind": "operational agency interpretation, not peer-reviewed event study",
      "verified_utc": "2026-12-04",
      "summary": {
        "en": "The March sequence was already recognized before November; sparse nearby coverage limited small-event detection and locations.",
        "zh": "11月前已识别3月序列；邻近台站稀疏限制小事件探测和定位。"
      }
    },
    {
      "id": "AEC_Nov2026",
      "title": "The Magnitude 7.4 Aleutian Earthquake: Tsunami Warning, Tectonics, and What Comes Next",
      "authors": "Nadin et al.",
      "date": "2026-11-30",
      "phase": "post",
      "journal": "Alaska Earthquake Center · operational agency article",
      "url": "https://earthquake.alaska.edu/magnitude-74-aleutian-earthquake-tsunami-warning-tectonics-and-what-comes-next",
      "kind": "target-event operational interpretation, not independent validation if used for geometry",
      "verified_utc": "2026-12-04",
      "summary": {
        "en": "AEC relates the two sequences to northeast-oriented left-lateral faulting and a rotating-block hypothesis; this does not establish triggering.",
        "zh": "AEC以东北向左旋断层及旋转块体假说讨论两个序列；尚未证明触发。"
      }
    },
    {
      "id": "Geist1988",
      "title": "The origin of summit basins of the Aleutian Ridge: Implications for block rotation of an arc massif",
      "authors": "Geist, Childs & Scholl",
      "date": "1988-04",
      "phase": "pre",
      "journal": "Tectonics 7(2), 327–341",
      "url": "https://doi.org/10.1029/TC007i002p00327",
      "kind": "peer-reviewed pre-event regional hypothesis",
      "verified_utc": "2026-12-04",
      "summary": {
        "en": "Regional structural model of clockwise arc-block rotation; it supplies no unique 2026 fault boundary.",
        "zh": "区域顺时针弧块旋转模型，未给出2026年唯一断层边界。"
      }
    },
    {
      "id": "USGS_March_detail",
      "title": "USGS ComCat M6.4, us7000s211 · all origin products",
      "authors": "USGS / ANSS contributors",
      "date": "2026-03-04; retrieved 2026-12-04",
      "phase": "pre",
      "journal": "Operational catalogue; retrieved retrospectively",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000s211/executive",
      "kind": "event occurred before mainshock; current retrospectively retrieved products are not a frozen real-time pre-mainshock prediction",
      "summary": {
        "en": "The same event contains differing US and AK origins; both depths are operator assigned.",
        "zh": "同一事件包含不同US与AK震源，两者深度均人工指定。"
      }
    }
  ],
  "questions": [
    {
      "id": "march-november",
      "rank": 1,
      "category": {
        "en": "Sequence interaction",
        "zh": "序列相互作用"
      },
      "title": {
        "en": "Do the March sequence and November M7.4 share a block boundary or interact?",
        "zh": "3月群震与11月M7.4是否共享块体边界，或存在相互作用？"
      },
      "finding": {
        "en": "A real March sequence lies roughly 82–91 km from the November epicenter, 270 days earlier. Regional interpretation suggests similar left-lateral faulting, while differing March origins prevent a unique geometric link.",
        "zh": "真实3月序列比11月事件早约270天，目录震中相距约82–91千米。区域解释提示相似左旋运动，但3月震源差异仍妨碍唯一几何联系。"
      },
      "approach": {
        "en": "First reconcile US/AK phases and relocate both sequences in one velocity model, including uncertainties. Then compare mechanisms, sections and independently constrained fault traces.",
        "zh": "先核对US／AK震相，并在统一速度模型下对两个序列联合重定位、保留不确定性，再比较机制、剖面和独立断层迹线。"
      },
      "hypotheses": {
        "en": "H1: distinct faults share regional bookshelf deformation. H2: March slip or intervening aseismic deformation changed stress on the November receiver. H3: apparent proximity is non-diagnostic background activity.",
        "zh": "H1：不同断层共同响应区域书架式变形；H2：3月滑动或间期无震变形改变11月受体应力；H3：表观邻近仅为无诊断力的背景活动。"
      },
      "test": {
        "en": "Relocation: require consistent geometry across catalogue/velocity alternatives. Interaction: compute Coulomb stress only after fixing source/receiver alternatives and uncertainty; test complete, threshold-matched rates against background simulations. Seek independent GNSS or ocean-bottom evidence for aseismic motion. Not yet run; a positive stress sign alone would not prove triggering.",
        "zh": "重定位须对目录／速度模型选择稳健；在固定震源与受体备选及其不确定性后再计算库仑应力，并以完备、同阈值目录对比背景模拟。另寻独立GNSS或海底观测检验无震运动。尚未运行；应力符号为正也不能独自证明触发。"
      },
      "preSources": [
        {
          "id": "AEC_March2026",
          "match": {
            "en": "The nearby sequence was documented before November.",
            "zh": "11月前已记述邻近序列。"
          }
        },
        {
          "id": "Geist1988",
          "match": {
            "en": "Pre-existing regional block-rotation hypothesis.",
            "zh": "既有区域块体旋转假说。"
          }
        },
        {
          "id": "USGS_March_detail",
          "match": {
            "en": "Pre-mainshock event, with origin products retrieved retrospectively.",
            "zh": "震前发生事件，产品为本轮回溯获取。"
          }
        }
      ],
      "postSources": [
        {
          "id": "AEC_Nov2026",
          "match": {
            "en": "Post-event agency interpretation relating the two sequences; not a causal demonstration or independent validation of guided geometry.",
            "zh": "震后机构对两个序列的联系解释；不是因果证明，也不是受其引导几何的独立验证。"
          }
        }
      ]
    },
    {
      "id": "catalog-origin",
      "rank": 2,
      "category": {
        "en": "Location and identifiability",
        "zh": "定位与可辨识性"
      },
      "title": {
        "en": "Why do the US and AK origins for the March M6.4 differ by ~75 km?",
        "zh": "同一3月M6.4的US与AK震源为何相差约75千米？"
      },
      "finding": {
        "en": "The event association is explicit in ComCat IDs, but location and assigned depth differ substantially. The true cause of the discrepancy has not been resolved.",
        "zh": "ComCat别名明确关联同一事件，但位置与指定深度差异明显；差异的真实成因尚未查明。"
      },
      "approach": {
        "en": "Compare the contributing phase picks, station azimuths, travel-time residuals, depth constraints and velocity models without silently preferring one catalogue.",
        "zh": "比较贡献震相、台站方位、走时残差、深度约束与速度模型，不默默选某一目录为真。"
      },
      "hypotheses": {
        "en": "Network geometry, phase association, velocity structure or depth–epicenter tradeoffs may differ. None is yet demonstrated.",
        "zh": "台网几何、震相关联、速度结构或深度—震中权衡可能不同，尚未逐一证实。"
      },
      "test": {
        "en": "Recover public phase products and perform common-station/common-model controls; propagate alternatives into block and stress tests. Not yet run.",
        "zh": "获取公开震相产品，执行同站／同模型控制，并将备选传播至块体和应力检验；尚未运行。"
      },
      "preSources": [
        {
          "id": "USGS_March_detail",
          "match": {
            "en": "Actual distinct origin products for one March event.",
            "zh": "同一3月事件的实际不同震源产品。"
          }
        }
      ],
      "postSources": []
    },
    {
      "id": "fault-plane",
      "rank": 3,
      "category": {
        "en": "Fault geometry",
        "zh": "断层几何"
      },
      "title": {
        "en": "Which nodal plane hosted the rupture?",
        "zh": "破裂发生在哪个节面？"
      },
      "finding": {
        "en": "Both automatic FF planes fit parts of the training wavefield; neither has independent near-field confirmation.",
        "zh": "两个自动FF节面都能解释部分训练波场，尚无独立近场确认。"
      },
      "approach": {
        "en": "Compare both planes against relocated aftershock sections and event-matched near-field predictions at common resolution.",
        "zh": "在共同分辨率下，用重定位余震剖面和事件匹配近场预测比较两个节面。"
      },
      "hypotheses": {
        "en": "One plane is physical, or a single-plane representation is inadequate.",
        "zh": "某一节面对应物理断层，或单平面表示不足。"
      },
      "test": {
        "en": "Freeze data roles and priors before new observations; compare withheld predictions rather than beachball similarity. Not yet run.",
        "zh": "新观测前冻结数据角色与先验，以留出预测而非球图相似度检验；尚未运行。"
      },
      "preSources": [
        {
          "id": "aleutian",
          "match": {
            "en": "Regional context only; it does not select the plane.",
            "zh": "只提供区域背景，不能据此选择节面。"
          }
        }
      ],
      "postSources": []
    },
    {
      "id": "late-bp",
      "rank": 4,
      "category": {
        "en": "High-frequency radiation",
        "zh": "高频辐射"
      },
      "title": {
        "en": "What produces the late coherent but poorly localized BP energy?",
        "zh": "后段相干强、定位差的BP能量来自什么？"
      },
      "finding": {
        "en": "The original NA array exceeds noise in 459 frames but passes no localization gate; coverage changes partly alter this.",
        "zh": "原NA阵列459帧超噪、零帧通过定位门，补站部分改变结果。"
      },
      "approach": {
        "en": "Separate array response, path errors and true source complexity using new geographic holdouts and nearby-event calibration.",
        "zh": "通过新地理留出和邻近事件校准，区分阵列响应、路径误差与真实震源复杂性。"
      },
      "hypotheses": {
        "en": "Broad competing responses dominate, or genuine later radiation remains below localization resolution.",
        "zh": "宽竞争响应主导，或真实后段辐射超出定位能力。"
      },
      "test": {
        "en": "Use independent source locations and unchanged noise operators. A stable source-time calibration is required before inferring migration speed or cessation. Proposed.",
        "zh": "使用独立源位置及不变噪声算子；确定迁移速度或结束前须稳定校准源时，尚为建议。"
      },
      "preSources": [],
      "postSources": []
    },
    {
      "id": "history",
      "rank": 5,
      "category": {
        "en": "Regional earthquake cycle",
        "zh": "区域地震周期"
      },
      "title": {
        "en": "How is the source related to historical Rat Islands rupture geometry?",
        "zh": "本次震源与拉特群岛历史破裂几何有何关系？"
      },
      "finding": {
        "en": "Spatial and stress relationships have not been resolved by the present conditional point and single-plane models.",
        "zh": "现有条件点源和单平面模型尚不能确定空间及应力关系。"
      },
      "approach": {
        "en": "Compare alternative historical source models, receiver planes, depths and bathymetry; retain model uncertainty.",
        "zh": "比较不同历史震源模型、受体节面、深度和海底地形，并保留模型不确定性。"
      },
      "hypotheses": {
        "en": "A regional geometric or stress relation is detectable, or apparent overlap is non-diagnostic.",
        "zh": "可能存在可检验几何／应力联系，也可能仅为无诊断力的表观重叠。"
      },
      "test": {
        "en": "Require consistent 3-D geometry and sensitivity across competing historical models; no causal claim is made here.",
        "zh": "要求三维几何一致且对多个历史模型稳健；此处未作因果判断。"
      },
      "preSources": [
        {
          "id": "aleutian",
          "match": {
            "en": "Pre-event regional geodetic context.",
            "zh": "震前区域大地测量背景。"
          }
        }
      ],
      "postSources": []
    }
  ],
  "methodNote": {
    "en": "Specific prior questions are retained unless their exclusion is documented. Catalogue retrieval is retrospective: occurrence before the mainshock does not make today’s revised products a frozen prospective prediction. March and November selections have different thresholds; intervening months were not sampled. Relocation, stress transfer, complete-rate and causal tests remain proposed.",
    "zh": "保留先前具体问题，排除时须记明理由。目录是回溯获取：事件发生于主震前，不等于今天修订产品构成冻结的前瞻预测。3月和11月筛选阈值不同，中间月份未取样；重定位、应力转移、完整发生率与因果检验仍待开展。"
  },
  "contextParagraphs": [
    {
      "en": "The March sequence precedes the November mainshock by 270.38 days. Its47-event M≥4 regional selection and the November48-hour catalogue are shown below with different declared thresholds. The same March M6.4 has US/AK origins separated by 74.8 km, limiting a unique spatial link.",
      "zh": "3月序列比11月主震早270.38天。下图分别展示3月47条M≥4区域筛选及11月震后48小时目录，阈值不同。同一3月M6.4的US／AK震源相差74.8千米，限制了唯一空间联系。"
    }
  ],
  "contextFigures": [
    {
      "src": {
        "en": "figures/science_swarm_map_en.png",
        "zh": "figures/science_swarm_map_zh.png"
      },
      "alt": {
        "en": "Saved catalogue context with both origin solutions for the same March M6.4. Teal: March M≥4 regional selection; orange: first-48-hour M≥2.5 space-time selection around November. The dashed connector marks origin disagreement, not migration. Counts and thresholds differ; no causal membership is inferred.",
        "zh": "保存目录背景及同一3月M6.4的两个震源。青色为3月M≥4区域选取，橙色为11月震后48小时M≥2.5时空选取；虚线连接表示震源分歧，并非迁移路径。计数与阈值不同，未据此判断因果成员。"
      },
      "caption": {
        "en": "Saved catalogue context with both origin solutions for the same March M6.4. Teal: March M≥4 regional selection; orange: first-48-hour M≥2.5 space-time selection around November. The dashed connector marks origin disagreement, not migration. Counts and thresholds differ; no causal membership is inferred.",
        "zh": "保存目录背景及同一3月M6.4的两个震源。青色为3月M≥4区域选取，橙色为11月震后48小时M≥2.5时空选取；虚线连接表示震源分歧，并非迁移路径。计数与阈值不同，未据此判断因果成员。"
      }
    },
    {
      "src": {
        "en": "figures/science_swarm_timeline_en.png",
        "zh": "figures/science_swarm_timeline_zh.png"
      },
      "alt": {
        "en": "UTC magnitude–time views for the two frozen windows. The gap is not a monitored quiet interval; 270.38 days is elapsed time between the two largest marked events.",
        "zh": "两个冻结窗口的UTC震级—时间图。两窗间隔不是已监测的静默期；270.38天仅为标注的两个最大事件的时间差。"
      },
      "caption": {
        "en": "UTC magnitude–time views for the two frozen windows. The gap is not a monitored quiet interval; 270.38 days is elapsed time between the two largest marked events.",
        "zh": "两个冻结窗口的UTC震级—时间图。两窗间隔不是已监测的静默期；270.38天仅为标注的两个最大事件的时间差。"
      }
    }
  ]
};
