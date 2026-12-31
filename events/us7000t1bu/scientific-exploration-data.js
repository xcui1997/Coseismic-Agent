window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2026-07-17 14:48:39.881 UTC",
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
      "id": "franco2012",
      "phase": "pre",
      "title": "Fault kinematics in northern Central America and coupling along the subduction interface of the Cocos Plate, from GPS data in Chiapas (Mexico), Guatemala and El Salvador",
      "authors": "A. Franco, C. Lasserre, H. Lyon-Caen, V. Kostoglodov, E. Molina and M. Guzman-Speziale",
      "journal": "Geophysical Journal International, 189, 1223–1236",
      "date": "2012-04-23",
      "url": "https://doi.org/10.1111/j.1365-246x.2012.05390.x",
      "summary": {
        "en": "Abstract read. A GPS block model gives coupling of about 0.6 on the Cocos interface off Chiapas and about 0.25 off Guatemala and El Salvador.",
        "zh": "已读摘要。GPS 块体模型给出科科斯板块界面耦合系数：恰帕斯近海约 0.6，危地马拉与萨尔瓦多近海约 0.25。"
      }
    },
    {
      "id": "ellis2015",
      "phase": "pre",
      "title": "Geodetic slip solutions for the Mw = 7.4 Champerico (Guatemala) earthquake of 2012 November 7 and its postseismic deformation",
      "authors": "A. P. Ellis, C. DeMets, P. Briole, E. Molina, O. Flores and J. Rivera",
      "journal": "Geophysical Journal International, 201, 856–868",
      "date": "2015-03-16",
      "url": "https://doi.org/10.1093/gji/ggu484",
      "summary": {
        "en": "Abstract read. GPS offsets of the 2012 thrust earthquake give up to about 2 m of slip on about 30 × 30 km between 10 and 30 km depth.",
        "zh": "已读摘要。2012 年逆冲地震的 GPS 位移给出约 30 × 30 km、10–30 km 深的破裂区，滑动最大约 2 m。"
      }
    },
    {
      "id": "ye2017",
      "phase": "pre",
      "title": "The 2017 Mw 8.2 Chiapas, Mexico, Earthquake: Energetic Slab Detachment",
      "authors": "L. Ye, T. Lay, Y. Bai, K. F. Cheung and H. Kanamori",
      "journal": "Geophysical Research Letters, 44",
      "date": "2017-12-11",
      "url": "https://doi.org/10.1002/2017gl076085",
      "summary": {
        "en": "Abstract read. The 2017 Mw 8.2 normal-faulting rupture extended about 180 km along strike and from about 30 to 70 km depth in the subducted Cocos plate.",
        "zh": "已读摘要。2017 年 Mw 8.2 正断层地震在俯冲的科科斯板片内沿走向延伸约 180 km，深度约 30–70 km。"
      }
    },
    {
      "id": "usgs_us7000t1bu",
      "phase": "post",
      "title": "M 7.3 – 60 km WSW of Puerto Madero, Mexico: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2026-07-17",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000t1bu",
      "summary": {
        "en": "Product data read: Mww 7.3, 15.5 km; finite fault peak slip 2.85 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.3, 15.5 km；有限断层最大滑动 2.85 m。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "interface-or-splay",
      "category": {
        "en": "Fault plane",
        "zh": "断层面"
      },
      "title": {
        "en": "Did the plate interface slip, or a steep reverse fault?",
        "zh": "滑动发生在板块界面，还是一条陡倾逆断层？"
      },
      "background": {
        "en": "The nearby 2012 Champerico earthquake was a subduction thrust event at 10–30 km depth [[ellis2015]]. The interface off Chiapas is more strongly coupled than off Guatemala [[franco2012]].",
        "zh": "附近的 2012 年钱佩里科地震是 10–30 km 深的俯冲逆冲事件 [[ellis2015]]。恰帕斯近海界面的耦合强于危地马拉近海 [[franco2012]]。"
      },
      "finding": {
        "en": "Our lower-misfit plane is the steep one that dips toward the trench (strike 121°, dip 57°). The landward-dipping plane is only 1.6 % worse, below the 2.6 % seed noise. We therefore cannot exclude the interface.",
        "zh": "我们拟合较好的是倾向海沟的陡面（走向 121°、倾角 57°）。向陆倾的面只差 1.6%，低于 2.6% 的种子噪声，因此不能排除板块界面。"
      },
      "approach": {
        "en": "Compare both planes with the local interface geometry, relocated aftershocks and coastal GNSS offsets.",
        "zh": "将两个面与当地界面几何、重定位余震及沿海 GNSS 位移比较。"
      },
      "hypotheses": {
        "en": "H1: slip on the landward-dipping interface. H2: slip on a steep fault dipping toward the trench.",
        "zh": "H1：滑动发生在向陆倾的界面上。H2：滑动发生在倾向海沟的陡断层上。"
      },
      "test": {
        "en": "H1 predicts aftershocks on a gentle landward dip; H2 predicts a steep band. Coastal and seafloor uplift patterns also differ. Not yet run.",
        "zh": "H1 预测余震沿缓倾向陆的面分布；H2 预测陡倾条带。沿海与海底隆升形态也不同。尚未进行。"
      },
      "preSources": [
        "ellis2015",
        "franco2012"
      ],
      "postSources": [
        "usgs_us7000t1bu"
      ]
    },
    {
      "id": "late-moment",
      "category": {
        "en": "Source duration",
        "zh": "震源持续时间"
      },
      "title": {
        "en": "Is the weak moment release after 15 s real?",
        "zh": "15 秒之后的微弱矩释放是否真实？"
      },
      "background": {
        "en": "Large earthquakes here occur both on the interface [[ellis2015]] and inside the slab [[ye2017]]. A late, separate source could therefore be on another fault.",
        "zh": "该区大震既发生在界面上 [[ellis2015]]，也发生在板片内 [[ye2017]]，因此较晚的独立震源可能在另一条断层上。"
      },
      "finding": {
        "en": "The main pulse lasts 15 s, but 95 % of the moment is reached only at 42 s. Ending the source at 28 s raises the data misfit by 1.1 %. No array passes the resolution test. An M 6.4 aftershock 31 minutes later lies in the surface-wave windows, with 4.5 % of the moment.",
        "zh": "主脉冲持续 15 秒，但 95% 的矩到 42 秒才释放完。将震源截止在 28 秒会使数据误差增加 1.1%。没有台阵通过分辨率检验。31 分钟后的 M 6.4 余震落在面波窗口内，其矩为主震的 4.5%。"
      },
      "approach": {
        "en": "Fit the body waves alone with and without a late subevent, using synthetic tests for water-layer reverberations.",
        "zh": "只用体波，分别在有无晚期子事件的情况下拟合，并用合成试验评估水层混响。"
      },
      "hypotheses": {
        "en": "H1: a second weak subevent. H2: reverberations or the noise of the fit produce the tail.",
        "zh": "H1：存在第二个弱子事件。H2：尾部来自混响或拟合噪声。"
      },
      "test": {
        "en": "H1 predicts one location and mechanism that improves all azimuths; H2 predicts scattered gains. Two subfault-onset-cap runs were made; the subevent test is not yet run.",
        "zh": "H1 预测单一位置与机制能改善所有方位；H2 预测改善零散。已做两个子断层起始时间上限试验；子事件检验尚未进行。"
      },
      "preSources": [
        "ellis2015",
        "ye2017"
      ],
      "postSources": [
        "usgs_us7000t1bu"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
