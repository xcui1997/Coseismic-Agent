window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2023-01-18 06:06:11.454 UTC",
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
      "id": "mccaffrey1982",
      "phase": "pre",
      "title": "Lithospheric deformation within the Molucca Sea arc-arc collision: Evidence from shallow and intermediate earthquake activity",
      "authors": "R. McCaffrey",
      "journal": "Journal of Geophysical Research: Solid Earth, 87, 3663–3678",
      "date": "1982-05-10",
      "url": "https://doi.org/10.1029/jb087ib05p03663",
      "summary": {
        "en": "Abstract read. Slabs dip west beneath the Sangihe arc and east beneath the Halmahera arc; reverse and strike-slip earthquakes at 10–50 km depth show shortening inside the Molucca Sea plate.",
        "zh": "已读摘要。板片分别向西俯冲于桑义赫弧之下、向东俯冲于哈马黑拉弧之下；10–50 km 深处的逆断层与走滑地震显示马鲁古海板块内部缩短。"
      }
    },
    {
      "id": "rangin1996",
      "phase": "pre",
      "title": "Collision and strike-slip faulting in the northern Molucca Sea (Philippines and Indonesia): preliminary results of a morphotectonic study",
      "authors": "C. Rangin, D. Dahrin, R. Quebral and the Modec Scientific Party",
      "journal": "Geological Society, London, Special Publications, 106, 29–46",
      "date": "1996-01",
      "url": "https://doi.org/10.1144/gsl.sp.1996.106.01.04",
      "summary": {
        "en": "Abstract read. Mapping in the northern Molucca Sea shows NW–SE left-lateral strike-slip faults, including a major crustal discontinuity east of the central ridge.",
        "zh": "已读摘要。马鲁古海北部的测绘显示北西—南东向左旋走滑断层，包括中央海岭以东的一条主要地壳不连续带。"
      }
    },
    {
      "id": "heidarzadeh2021",
      "phase": "pre",
      "title": "High Potential for Splay Faulting in the Molucca Sea, Indonesia: November 2019 Mw 7.2 Earthquake and Tsunami",
      "authors": "M. Heidarzadeh, T. Ishibe, T. Harada, D. H. Natawidjaja, I. R. Pranantyo and B. T. Widyantoro",
      "journal": "Seismological Research Letters, 92, 2915–2926",
      "date": "2021-04-14",
      "url": "https://doi.org/10.1785/0220200442",
      "summary": {
        "en": "Abstract read. For the 2019 Mw 7.2 earthquake the best of the tested models has the steep plane and a rupture velocity of 2.0 km/s; the 2014 Mw 7.1 event was also steep reverse faulting.",
        "zh": "已读摘要。对 2019 年 Mw 7.2 地震，所检验模型中最佳者为陡倾节面、破裂速度 2.0 km/s；2014 年 Mw 7.1 地震也是陡倾逆断层。"
      }
    },
    {
      "id": "usgs_us7000j553",
      "phase": "post",
      "title": "M 7.0 – 156 km NW of Tobelo, Indonesia: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2023-01-18",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000j553",
      "summary": {
        "en": "Product data read: Mww 7.0, 45.5 km; finite fault peak slip 1.11 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 45.5 km；有限断层最大滑动 1.11 m。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "strike-slip-plane",
      "category": {
        "en": "Strike-slip in a collision zone",
        "zh": "碰撞带内的走滑"
      },
      "title": {
        "en": "Which strike-slip fault broke: the NW–SE one or the NE–SW one?",
        "zh": "破裂的是北西—南东向还是北东—南西向走滑断层？"
      },
      "background": {
        "en": "Recent large earthquakes here were reverse events [[heidarzadeh2021]], but NW–SE left-lateral faults are mapped in the northern Molucca Sea [[rangin1996]].",
        "zh": "该区近年的大地震为逆断层事件 [[heidarzadeh2021]]，但马鲁古海北部填绘有北西—南东向左旋断层 [[rangin1996]]。"
      },
      "finding": {
        "en": "Our mechanism is mainly strike-slip. The model uses the NE–SW plane (36°/60°, right-lateral); the NW–SE plane (128°/87°, left-lateral) fits only 0.9 % worse, below the noise of 1.4 %. Our planes differ from the USGS moment tensor by 24°. No back-projection frame is usable.",
        "zh": "本分析机制以走滑为主。模型采用北东—南西向节面（36°/60°，右旋）；北西—南东向节面（128°/87°，左旋）仅差 0.9%，低于 1.4% 的噪声。节面与 USGS 矩张量相差 24°。没有可用的反投影帧。"
      },
      "approach": {
        "en": "Relocate the aftershocks and measure P and SH pulse durations against azimuth.",
        "zh": "对余震重定位，并测量 P 与 SH 脉冲持续时间随方位的变化。"
      },
      "hypotheses": {
        "en": "H1: left-lateral slip on a NW–SE fault like those mapped to the north. H2: right-lateral slip on a NE–SW fault. H3: both planes broke.",
        "zh": "H1：类似北侧已填绘断层的北西—南东向左旋滑动。H2：北东—南西向断层右旋滑动。H3：两个节面都破裂。"
      },
      "test": {
        "en": "Aftershocks aligned NW–SE support H1, NE–SW support H2, and an L-shape supports H3. Pulse durations should change along the same direction. Not yet run.",
        "zh": "余震沿北西—南东排列支持 H1，沿北东—南西支持 H2，呈 L 形支持 H3；脉冲持续时间应沿同一方向变化。尚未进行。"
      },
      "preSources": [
        "rangin1996",
        "heidarzadeh2021",
        "mccaffrey1982"
      ],
      "postSources": [
        "usgs_us7000j553"
      ]
    },
    {
      "id": "slow-rupture",
      "category": {
        "en": "Rupture speed",
        "zh": "破裂速度"
      },
      "title": {
        "en": "Do Molucca Sea earthquakes rupture slowly?",
        "zh": "马鲁古海地震的破裂是否偏慢？"
      },
      "background": {
        "en": "For the 2019 M<sub>w</sub> 7.2 earthquake, the best of the tested teleseismic models had a rupture velocity of 2.0 km/s [[heidarzadeh2021]].",
        "zh": "对 2019 年 M<sub>w</sub> 7.2 地震，所检验的远震模型中最佳破裂速度为 2.0 km/s [[heidarzadeh2021]]。"
      },
      "finding": {
        "en": "Our best cap is also 2 km/s, but the gain is 1.1 %, less than the typical noise of our 62 events (2.0 %). It is a cap, not a measured speed. The selected FF model has Tmain 36.9 s and t95 34.0 s; a limit of about 26 s fits the data almost equally well.",
        "zh": "本分析的最佳上限也为 2 km/s，但改善仅 1.1%，低于 62 个事件的典型噪声（2.0%）。它是上限，不是实测速度。选定 FF 模型的 Tmain 为 36.9 秒、t95 为 34.0 秒；限制在约 26 秒时拟合几乎相同。"
      },
      "approach": {
        "en": "Run the same cap scan for the 2014 and 2019 earthquakes with the same stations and rules.",
        "zh": "用相同台站与规则对 2014 年和 2019 年地震作同样的上限扫描。"
      },
      "hypotheses": {
        "en": "H1: slow rupture is common in this collision zone. H2: low caps are favoured by unmodelled late waves.",
        "zh": "H1：该碰撞带普遍存在慢速破裂。H2：未模拟的晚到波使低上限受偏好。"
      },
      "test": {
        "en": "H1 predicts the same preference in deconvolved source time functions; H2 predicts that it disappears after an empirical Green’s function correction. Not yet run.",
        "zh": "H1 预测反褶积震源时间函数也有同样偏好；H2 预测经验格林函数改正后偏好消失。尚未进行。"
      },
      "preSources": [
        "heidarzadeh2021"
      ],
      "postSources": [
        "usgs_us7000j553"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
