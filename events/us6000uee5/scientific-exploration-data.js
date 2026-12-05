window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2026-11-30 03:07:41.480 UTC",
  "intro": {
    "en": "Three testable questions follow from the actual uncertainty. They are research proposals, not completed discoveries.",
    "zh": "根据实际未分辨项提出三个可检验问题；它们是研究建议，不是已完成发现。"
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
    }
  ],
  "questions": [
    {
      "id": "fault-plane",
      "rank": 1,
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
      "rank": 2,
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
      "rank": 3,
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
    "en": "The onset cutoff separates pre-event context from post-event evidence. No confidence score or completed subevent detection is invented.",
    "zh": "起时界限用于区分震前背景和震后证据；不虚构置信评分或已完成子事件检测。"
  }
};
