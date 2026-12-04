window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2021-03-04 19:28:33 UTC",
  "intro": {
    "en": "Rupture observations and pre-event knowledge suggest testable questions; later studies help assess them.",
    "zh": "从破裂结果与震前背景提出问题，再结合后续论文评价。"
  },
  "reviewNote": {
    "en": "Research question · not yet scored",
    "zh": "科学问题 · 尚未评分"
  },
  "criteria": [],
  "sources": [
    {
      "id": "todd",
      "title": "Todd & Lay (2013)",
      "url": "https://doi.org/10.1029/2012JB009711",
      "journal": "Journal of Geophysical Research: Solid Earth",
      "date": "2013",
      "phase": "pre",
      "authors": "Todd & Lay"
    },
    {
      "id": "lythgoe",
      "title": "Lythgoe et al. (2023)",
      "url": "https://doi.org/10.1016/j.epsl.2023.118465",
      "journal": "Earth and Planetary Science Letters",
      "date": "2023",
      "phase": "post",
      "authors": "Lythgoe et al."
    },
    {
      "id": "ye",
      "title": "Ye et al. (2025)",
      "url": "https://doi.org/10.1029/2024JB030926",
      "journal": "Journal of Geophysical Research: Solid Earth",
      "date": "2025",
      "phase": "post",
      "authors": "Ye et al."
    }
  ],
  "questions": [
    {
      "id": "repeat1976",
      "rank": 1,
      "category": {
        "en": "Earthquake cycle",
        "zh": "地震周期"
      },
      "title": {
        "en": "Did the 2021 rupture revisit the 1976 high-slip region?",
        "zh": "2021 年破裂是否再次经过 1976 年的强滑动区？"
      },
      "finding": {
        "en": "The supervised NP2 model has peak slip 4.64 m and t95 109.1 s; conditional NA and SA BP peaks are available. These products have not been compared with the 1976 rupture.",
        "zh": "人工监督 NP2 模型最大滑动 4.64 m、t95 为 109.1 秒，并有条件性 NA、SA 反投影峰；尚未与 1976 年破裂对比。"
      },
      "approach": {
        "en": "Compare 1976 and 2021 slip on a common plate-interface geometry at matched resolution.",
        "zh": "在共同板块界面几何上，以相近分辨率比较 1976 与 2021 年滑动区。"
      },
      "hypotheses": {
        "en": "The same asperity re-ruptured; adjacent patches ruptured; or the apparent overlap reflects model resolution and historical-model uncertainty.",
        "zh": "同一强滑动斑块再次破裂；相邻斑块破裂；或表观重叠来自模型分辨率与历史模型的不确定性。"
      },
      "test": {
        "en": "Project both source models onto one interface, compare slip patches under matched resolution, and check predicted historical seismic and 2021 tsunami waveforms; test NP1 and NP2. Not yet run.",
        "zh": "将两次源模型投影到同一界面，以相近分辨率比较滑动区，并检验历史地震波形与 2021 年海啸波形预测；同时测试 NP1 和 NP2。尚未运行。"
      },
      "preSources": [
        {
          "id": "todd",
          "match": {
            "en": "The 1976 northern Kermadec interplate doublet and evidence for a locked megathrust.",
            "zh": "1976 年北克马德克板块界面双震及强耦合证据。"
          }
        }
      ],
      "postSources": [
        {
          "id": "lythgoe",
          "match": {
            "en": "Infer a likely recurring asperity with different detailed slip.",
            "zh": "推断强滑动斑块可能再次破裂，但细节不同。"
          }
        },
        {
          "id": "ye",
          "match": {
            "en": "Overlap at the rupture-zone scale but distinct waveforms; no repeating rupture.",
            "zh": "较大尺度破裂区重叠，但波形不同，并非完全重复破裂。"
          }
        }
      ]
    }
  ],
  "methodNote": {
    "en": "The question is formed from pre-event knowledge and this event’s conditional results; post-event studies are comparison targets, not inputs.",
    "zh": "问题由震前认识与本次条件性结果提出；震后研究作为对照，而非提出问题的输入。"
  }
};
