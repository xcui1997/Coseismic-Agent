window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2020-07-22 06:12:44 UTC",
  "intro": {
    "en": "Pre-event context and saved results motivate questions; later studies supply testable ideas.",
    "zh": "结合震前背景和已有结果提出问题，再以震后研究提供可检验的思路。"
  },
  "reviewNote": {
    "en": "Research question · not yet scored",
    "zh": "科学问题 · 尚未评分"
  },
  "criteria": [],
  "sources": [
    {
      "id": "li",
      "phase": "pre",
      "title": "Spatial Variation of Slip Behavior Beneath the Alaska Peninsula Along Alaska-Aleutian Subduction Zone",
      "authors": "S. Li & J. T. Freymueller",
      "journal": "Geophysical Research Letters",
      "date": "2018-04-02",
      "url": "https://doi.org/10.1002/2017GL076761"
    },
    {
      "id": "liu",
      "phase": "post",
      "title": "Rupture of the 2020 Mw 7.8 Earthquake in the Shumagin Gap Inferred From Seismic and Geodetic Observations",
      "authors": "C. Liu, T. Lay, X. Xiong & Y. Wen",
      "journal": "Geophysical Research Letters",
      "date": "2020-10-29",
      "url": "https://doi.org/10.1029/2020GL090806"
    },
    {
      "id": "zhao",
      "phase": "post",
      "title": "Aseismic slip and recent ruptures of persistent asperities along the Alaska-Aleutian subduction zone",
      "authors": "B. Zhao, R. Bürgmann, D. Wang, J. Zhang, J. Yu & Q. Li",
      "journal": "Nature Communications",
      "date": "2022-06-02",
      "url": "https://doi.org/10.1038/s41467-022-30883-7"
    },
    {
      "id": "bai",
      "phase": "post",
      "title": "Optimizing a Model of Coseismic Rupture for the 22 July 2020 Mw 7.8 Simeonof Earthquake by Exploiting Acute Sensitivity of Tsunami Excitation Across the Shelf Break",
      "authors": "Y. Bai, C. Liu, T. Lay, K. F. Cheung & L. Ye",
      "journal": "Journal of Geophysical Research: Solid Earth",
      "date": "2022-06-22",
      "url": "https://doi.org/10.1029/2022JB024484"
    }
  ],
  "questions": [
    {
      "id": "coupling",
      "rank": 1,
      "category": {
        "en": "Earthquake cycle",
        "zh": "地震周期"
      },
      "background": {
        "en": "Before the earthquake, GNSS coupling models showed along-strike changes in locked-zone width across the Alaska Peninsula.",
        "zh": "震前 GNSS 耦合模型显示阿拉斯加半岛锁固带宽度沿走向变化。"
      },
      "title": {
        "en": "How did rupture interact with the locked–creeping transition?",
        "zh": "破裂如何与锁固—蠕滑过渡带相互作用？"
      },
      "finding": {
        "en": "The archived conditional NP2 model and BP peaks are available, but their overlap with pre-event coupling has not been tested.",
        "zh": "已有条件性 NP2 模型和 BP 峰，尚未检验其与震前耦合的重合。"
      },
      "approach": {
        "en": "Compare model ensembles on a common interface and propagate offshore resolution.",
        "zh": "在共同板面上比较模型集合并传播海域分辨率。"
      },
      "hypotheses": {
        "en": "A local locked patch ruptured, rupture crossed a weakly coupled region dynamically, or apparent overlap reflects model smoothing.",
        "zh": "局部锁固斑块破裂、动态破裂跨越弱耦合区，或表观重合来自模型平滑。"
      },
      "test": {
        "en": "Project coupling and slip ensembles to one geometry, vary regularization, compare withheld stations and historical rupture uncertainties. Not yet run.",
        "zh": "统一几何投影耦合与滑动集合，改变正则化，比较留出站并纳入历史破裂不确定性。尚未运行。"
      },
      "preSources": [
        "li"
      ],
      "postSources": [
        "liu"
      ],
      "researchHighlights": [
        {
          "sourceId": "liu",
          "finding": {
            "en": "Joint seismic and GNSS inversion places rupture westward into the Shumagin gap.",
            "zh": "联合地震与 GNSS 反演显示破裂向西进入 Shumagin 空区。"
          },
          "learning": {
            "en": "Compare the geographic footprint and depth under consistent definitions; the comparison has not yet been made.",
            "zh": "以一致定义对照地理范围和深度；尚未完成。"
          }
        }
      ]
    },
    {
      "id": "tsunami",
      "rank": 2,
      "category": {
        "en": "Tsunami excitation · new from later study",
        "zh": "海啸激发 · 震后研究新增"
      },
      "background": {
        "en": "The pre-event locking model already implied substantial lateral differences in the subduction interface.",
        "zh": "震前锁固模型已显示俯冲界面沿走向存在显著差异。"
      },
      "title": {
        "en": "How sensitive is tsunami excitation to slip near the shelf break?",
        "zh": "陆架坡折附近的滑动如何影响海啸激发？"
      },
      "finding": {
        "en": "Our saved NP2 model has not been tested against tsunami observations; shallow slip is not independently resolved.",
        "zh": "本项目保存的 NP2 模型尚未与海啸观测对照，浅部滑动未被独立约束。"
      },
      "approach": {
        "en": "Forward model tsunami waves for a controlled ensemble of updip slip locations.",
        "zh": "对一组受控的上倾方向滑动位置正演海啸。"
      },
      "hypotheses": {
        "en": "Similar seismic fits could yield different tsunami amplitudes because slip lies on opposite sides of the shelf break, or bathymetric and model errors could dominate.",
        "zh": "相近地震波拟合可因滑动位于坡折不同侧而产生不同海啸振幅，也可能由水深与模型误差主导。"
      },
      "test": {
        "en": "Compare DART and tide-gauge predictions without refitting the held-out gauges; vary slip position and bathymetry. Not yet run.",
        "zh": "比较 DART 与验潮站预测，不对留出站重新拟合；改变滑动位置和水深。尚未运行。"
      },
      "preSources": [
        "li"
      ],
      "postSources": [
        "bai"
      ],
      "researchHighlights": [
        {
          "sourceId": "bai",
          "finding": {
            "en": "Tsunami excitation is highly sensitive to slip location relative to the shelf break, even for broadly similar slip patterns.",
            "zh": "即使滑动形态大体相似，海啸激发仍对滑动相对陆架坡折的位置高度敏感。"
          },
          "learning": {
            "en": "Test shelf-break sensitivity with independent tsunami data rather than infer shallow slip from the current model alone.",
            "zh": "用独立海啸数据检验坡折敏感性，不能仅凭现有模型推断浅部滑动。"
          }
        }
      ]
    },
    {
      "id": "afterslip",
      "rank": 3,
      "category": {
        "en": "Postseismic deformation · new from later study",
        "zh": "震后变形 · 震后研究新增"
      },
      "background": {
        "en": "Pre-event GNSS studies identified strongly variable interplate locking along the margin.",
        "zh": "震前 GNSS 研究发现沿边缘的板块间锁固具有明显变化。"
      },
      "title": {
        "en": "Where did early afterslip occur relative to coseismic slip?",
        "zh": "早期余滑与同震滑动在空间上如何对应？"
      },
      "finding": {
        "en": "The present project has a conditional coseismic GNSS joint model but has not inverted postseismic time series.",
        "zh": "本项目已有条件性同震 GNSS 联合模型，尚未反演震后时间序列。"
      },
      "approach": {
        "en": "Use time-dependent GNSS observations and a family of coseismic source models on the same plate interface.",
        "zh": "使用时变 GNSS 观测及同一板面上的多种同震源模型。"
      },
      "hypotheses": {
        "en": "Afterslip complements the coseismic patch, overlaps it, or apparent separation reflects smoothing and observational gaps.",
        "zh": "余滑可能与同震斑块互补、重叠，或表观分离来自平滑与观测空缺。"
      },
      "test": {
        "en": "Estimate time-dependent slip with station holdout and alternative regularization; propagate coseismic-model uncertainty. Not yet run.",
        "zh": "以留站检验和不同正则化估计时变滑动，传播同震模型不确定性。尚未运行。"
      },
      "preSources": [
        "li"
      ],
      "postSources": [
        "zhao"
      ],
      "researchHighlights": [
        {
          "sourceId": "zhao",
          "finding": {
            "en": "The study models 87 days of postseismic slip around the coseismic rupture and discusses persistent asperities.",
            "zh": "该研究模拟同震破裂周围 87 天震后滑动，并讨论持续性强斑。"
          },
          "learning": {
            "en": "Test complementarity and sensitivity to model geometry and regularization; the study is not a validation of our coseismic model.",
            "zh": "检验互补性及其对模型几何和正则化的敏感性；该研究并非本项目同震模型的验证。"
          }
        }
      ]
    }
  ],
  "methodNote": {
    "en": "Published studies provide comparison targets; proposed tests are not completed results.",
    "zh": "发表研究提供对照目标；提出的检验不代表已经完成。"
  }
};
