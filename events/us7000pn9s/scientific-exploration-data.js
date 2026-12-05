window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2025-03-28 06:20:52 UTC",
  "intro": {
    "en": "These research questions use historical context and model diagnostics; the controlled geometry comparison is complete, while the proposed dynamic test has not started.",
    "zh": "以下问题结合历史背景和模型诊断提出；受控几何对照已完成，动力学试验尚未启动。"
  },
  "reviewNote": {
    "en": "Research questions · not scored",
    "zh": "科学问题 · 未评分"
  },
  "criteria": [],
  "sources": [
    {
      "id": "gap",
      "title": "Seismic gap breached by the 2025 Mw7.7 Mandalay earthquake",
      "url": "https://www.nature.com/articles/s41561-025-01861-7",
      "journal": "Nature Geoscience",
      "date": "2025",
      "phase": "post",
      "authors": "Published event study"
    },
    {
      "id": "he",
      "title": "He et al. (2026)",
      "url": "https://doi.org/10.1029/2025GL118023",
      "journal": "Geophysical Research Letters",
      "date": "2026",
      "phase": "post",
      "authors": "He et al."
    },
    {
      "id": "surface",
      "title": "Goldberg et al. — measured surface rupture",
      "url": "https://pubs.usgs.gov/publication/70272081",
      "journal": "USGS publication",
      "date": "2025",
      "phase": "post",
      "authors": "Goldberg et al."
    },
    {
      "id": "sagaing-pre",
      "title": "The Sagaing Fault",
      "url": "https://pure.royalholloway.ac.uk/ws/portalfiles/portal/29857365/Soe_Thura_Tun_and_Watkinson_accepted.pdf",
      "journal": "Geological Society, London, Memoirs",
      "date": "2016",
      "phase": "pre",
      "authors": "Soe Thura Tun & Watkinson"
    }
  ],
  "questions": [
    {
      "id": "segment",
      "rank": 1,
      "category": {
        "en": "Rupture and earthquake history",
        "zh": "破裂与地震历史"
      },
      "title": {
        "en": "Why did rupture cross historical segment and seismic-gap boundaries?",
        "zh": "破裂为何越过历史分段与地震空区边界？"
      },
      "finding": {
        "en": "Published studies discuss a long rupture crossing a historical gap; historical segment boundaries themselves are uncertain. The local point-source mechanism remains disputed, and the BP tail alone does not establish continued rupture or supershear.",
        "zh": "发表研究讨论了长破裂跨越历史空区；历史分段边界本身存在不确定性。本项目点源机制仍有分歧，BP 长尾本身不能证明持续破裂或超剪切。"
      },
      "approach": {
        "en": "Put historical ruptures, the mapped trace, pre-event locking and observed deformation in a common coordinate system.",
        "zh": "将历史破裂、实测断裂迹线、震前锁固和形变统一到同一坐标。"
      },
      "hypotheses": {
        "en": "A mature long fault and heterogeneous prestress may promote propagation; alternatively nucleation position, segmentation geometry and dynamic energy budget may govern whether boundaries are crossed.",
        "zh": "长直成熟断层和非均匀预应力可能促进传播；另一种解释是起裂位置、分段几何和动态能量预算控制能否越界。"
      },
      "test": {
        "en": "Compare dynamic models varying prestress, friction and nucleation against held-out waveforms and deformation, including multi-azimuth BP and suitable near-field observations. The test is proposed, not completed.",
        "zh": "改变预应力、摩擦和起裂位置，对照留出的波形与形变，并结合多方位 BP 和适用近场观测；这项检验尚未实施。"
      },
      "preSources": [
        "sagaing-pre"
      ],
      "postSources": [
        "gap",
        "he"
      ]
    },
    {
      "id": "bend",
      "rank": 2,
      "category": {
        "en": "Geometry and slip",
        "zh": "几何与滑动"
      },
      "title": {
        "en": "Did the fault bend affect rupture propagation and shallow slip?",
        "zh": "断层弯折是否影响传播和浅部滑动分配？"
      },
      "finding": {
        "en": "In the completed straight–bend diagnostic, the straight geometry improves P-wave training correlations but worsens 033D radar training and the previously seen S2 north–south prediction for both seeds. C reports the comparison; these mixed results do not establish a causal effect on rupture.",
        "zh": "已完成的直线—弯折诊断中，直线几何在两个种子下均提高 P 波训练相关，但 033D 雷达训练拟合及已见 S2 南北向预测变差。C 给出具体比较；这些混合结果不能证明对破裂传播的因果影响。"
      },
      "approach": {
        "en": "Compare continuous and segmented geometries at matched resolution and with common observations.",
        "zh": "在相近分辨率和共同观测下比较连续与分段几何。"
      },
      "hypotheses": {
        "en": "The bend may redistribute shallow slip or alter propagation; apparent differences may also arise from geometry priors, data weights or resolution.",
        "zh": "弯折可能改变浅部滑动与传播；表观差异也可能来自几何先验、数据权重或分辨率。"
      },
      "test": {
        "en": "The completed two-seed straight-versus-bent diagnostic changes the second-segment strike with other declared inputs fixed and regenerated Green functions. Straightening improves P training correlation but worsens 033D radar training fits and S2 north–south prediction. S2 was previously inspected and is spatially related to radar. The mixed results do not demonstrate a causal effect on propagation; dip and depth sensitivity remain untested. See the comparison in C.",
        "zh": "已完成两个种子的直线与弯折诊断：改变第二段走向、固定其余声明输入并重算格林函数。直线方案的 P 波训练相关提高，但 033D 雷达训练拟合和 S2 南北向预测变差。S2 此前已被查看且与雷达空间相关；混合结果不能证明对传播的因果影响，倾角与深度敏感性仍未检验。完整对照见 C。"
      },
      "preSources": [
        "sagaing-pre"
      ],
      "postSources": [
        "gap",
        "surface"
      ]
    },
    {
      "id": "radiation",
      "rank": 3,
      "category": {
        "en": "High-frequency radiation and slip",
        "zh": "高频辐射与滑动"
      },
      "title": {
        "en": "Where is high-frequency radiation related to large slip?",
        "zh": "高频辐射集中位置与大滑动区有什么关系？"
      },
      "finding": {
        "en": "The three BP arrays do not have equal quality; NA has no full-scan frames passing both existing gates. The saved FF model provides slip, not an independent measure of BP radiation.",
        "zh": "三个 BP 阵列质量并不相同；NA 在完整扫描中没有同时通过既有噪声和空间门的帧。有限断层给出的是滑动模型，并非独立的 BP 辐射测量。"
      },
      "approach": {
        "en": "Compare quality-gated BP locations with both candidate slip geometries using explicitly matched spatial and temporal definitions.",
        "zh": "在明确空间投影和时间定义的条件下，将通过质量门的 BP 峰与两个候选滑动模型对照。"
      },
      "hypotheses": {
        "en": "High-frequency energy may concentrate near slip gradients or rupture fronts; apparent offsets can also arise from array geometry, side lobes and model resolution.",
        "zh": "高频能量可能集中于滑动梯度或破裂前缘；视差也可能来自阵列几何、旁瓣及模型分辨率。"
      },
      "test": {
        "en": "Calibrate a common source clock and test resolution with realistic noise and station subsets before evaluating spatial coincidence. The current ideal-node controls do not establish real-data resolution.",
        "zh": "先校准共同源时间，并用真实噪声和台站子集评估分辨率，再检验空间对应；现有理想节点控制不能代表真实数据分辨率。"
      },
      "preSources": [
        "sagaing-pre"
      ],
      "postSources": [
        "gap"
      ]
    },
    {
      "id": "optical",
      "rank": 4,
      "category": {
        "en": "Near-field prediction",
        "zh": "近场预测"
      },
      "title": {
        "en": "Why does the optical displacement prediction retain a large bias?",
        "zh": "光学位移预测为何仍有较大偏差？"
      },
      "finding": {
        "en": "The same-geometry joint J1 seed −7 reduces phase training RMSE but S2 north–south RMSE remains about 1.252 m with about 1.17 m bias.",
        "zh": "同几何联合 J1 种子 −7 降低了相位训练 RMSE，但 S2 南北向 RMSE 仍约 1.252 m，偏差约 1.17 m。"
      },
      "approach": {
        "en": "Separate reference-frame and observation systematics from geometry and slip effects using fixed scoring and independent observations where available.",
        "zh": "在固定评分条件下区分参考框架、观测系统误差与几何及滑动影响，并寻找可用的独立观测。"
      },
      "hypotheses": {
        "en": "The offset may reflect optical referencing or measurement error, incomplete deformation physics, or an inadequate fault geometry; the present comparison does not distinguish them.",
        "zh": "偏差可能来自光学参考或测量误差、未建模形变或不合适的断层几何；目前不能区分。"
      },
      "test": {
        "en": "Audit the S2 reference and uncertainty, reserve new spatially distinct data before model selection, and compare fixed-geometry alternatives without fitting a correction on the held-out data. S2 has already been inspected and is not blind.",
        "zh": "核查 S2 参考与误差，在模型选择前保留空间上独立的新数据，并在留出数据上不拟合修正项的条件下比较固定几何候选；现有 S2 已被查看，不能当作盲检。"
      },
      "preSources": [
        "sagaing-pre"
      ],
      "postSources": [
        "surface"
      ]
    }
  ],
  "methodNote": {
    "en": "The geometry comparison is conditional and remains under a scientific release hold. The dynamic rupture test has not started: a suitable local solver and event-specific pre-registered stress/friction controls were not found. Published models informed by post-event data are not independent pre-event measurements.",
    "zh": "几何对照属于条件性诊断，科学发布仍暂缓。动力学破裂试验尚未启动：当前检查范围内未找到适用的本地求解器和本事件冻结的应力／摩擦对照方案；用震后观测校准的发表模型不等于独立震前实测。"
  }
};
