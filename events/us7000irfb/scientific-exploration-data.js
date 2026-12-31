window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2022-11-22 02:03:06.891 UTC",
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
      "id": "newman2011",
      "phase": "pre",
      "title": "The energetic 2010 MW 7.1 Solomon Islands tsunami earthquake",
      "authors": "A. V. Newman, L. Feng, H. M. Fritz, Z. M. Lifton, N. Kalligeris and Y. Wei",
      "journal": "Geophysical Journal International, 186, 775–781",
      "date": "2011-06-07",
      "url": "https://doi.org/10.1111/j.1365-246x.2011.05057.x",
      "summary": {
        "en": "Abstract read. The 2010 Mw 7.1 earthquake very near the San Cristobal trench is explained by an extremely shallow low-angle thrust next to two subducting seamounts.",
        "zh": "已读摘要。2010 年紧邻圣克里斯托瓦尔海沟的 Mw 7.1 地震可由两座俯冲海山旁极浅的低角度逆冲解释。"
      }
    },
    {
      "id": "lay2017",
      "phase": "pre",
      "title": "Intraslab rupture triggering megathrust rupture coseismically in the 17 December 2016 Solomon Islands Mw 7.9 earthquake",
      "authors": "T. Lay, L. Ye, C. J. Ammon and H. Kanamori",
      "journal": "Geophysical Research Letters, 44, 1286–1292",
      "date": "2017-02-04",
      "url": "https://doi.org/10.1002/2017gl072539",
      "summary": {
        "en": "Abstract read. The 2016 Mw 7.9 earthquake began on a fault inside the slab and continued on the overlying megathrust; the region is described as highly susceptible to triggering.",
        "zh": "已读摘要。2016 年 Mw 7.9 地震始于板片内断层，随后在上覆俯冲界面上继续破裂；作者认为该区极易被触发。"
      }
    },
    {
      "id": "selby2005",
      "phase": "pre",
      "title": "Unusual long-period Rayleigh wave radiation from a vertical dip-slip source: The 7 May 2001 North Sea earthquake",
      "authors": "N. D. Selby, E. Eshun, H. J. Patton and A. Douglas",
      "journal": "Journal of Geophysical Research: Solid Earth, 110",
      "date": "2005-10",
      "url": "https://doi.org/10.1029/2005jb003721",
      "summary": {
        "en": "Abstract read. For a shallow, nearly vertical dip-slip source, the wrong crustal structure can reverse the slip direction obtained from surface waves.",
        "zh": "已读摘要。对近直立的浅部倾滑震源，若地壳结构不当，面波得到的滑动方向可能相反。"
      }
    },
    {
      "id": "lundgren1989",
      "phase": "pre",
      "title": "Rupture characteristics of the 1982 Tonga and 1986 Kermadec earthquakes",
      "authors": "P. R. Lundgren, E. A. Okal and D. A. Wiens",
      "journal": "Journal of Geophysical Research: Solid Earth, 94, 15521–15539",
      "date": "1989-11-10",
      "url": "https://doi.org/10.1029/jb094ib11p15521",
      "summary": {
        "en": "Abstract read. With a dipping sea floor in the model, the P waves of both earthquakes fit a single short pulse (23 s and 19 s); flat-layered models had needed complex source time functions. The 1986 event is interpreted as faulting inside the Pacific slab at 40 km depth.",
        "zh": "已读摘要。模型采用倾斜海底后，两次地震的 P 波都可用单个短脉冲（23 秒与 19 秒）拟合；平层模型则需要复杂的震源时间函数。1986 年地震被解释为太平洋板片内 40 km 深处的断裂。"
      }
    },
    {
      "id": "usgs_us7000irfb",
      "phase": "post",
      "title": "M 7.0 – 18 km SW of Malango, Solomon Islands: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2022-11-22",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000irfb",
      "summary": {
        "en": "Product data read: Mww 7.0, 13.5 km; finite fault peak slip 2.32 m. Comparison only.",
        "zh": "已读产品数据：Mww 7.0, 13.5 km；有限断层最大滑动 2.32 m。仅作对照。"
      }
    }
  ],
  "questions": [
    {
      "id": "steep-plane",
      "category": {
        "en": "Mechanism",
        "zh": "震源机制"
      },
      "title": {
        "en": "Did a steep fault inside a plate break, rather than the plate interface?",
        "zh": "破裂的是板块内部的陡倾断层，而非板块界面吗？"
      },
      "background": {
        "en": "The 2010 event near this trench was a low-angle thrust [[newman2011]]. For shallow, nearly vertical dip-slip sources, a wrong crustal model can even reverse the slip direction [[selby2005]].",
        "zh": "2010 年该海沟附近的地震为低角度逆冲 [[newman2011]]。对浅部近直立倾滑震源，地壳模型不当甚至会使滑动方向相反 [[selby2005]]。"
      },
      "finding": {
        "en": "Our model has mainly normal slip on a steep plane (260°/82°). The gentle plane (10°/23°) fits 1.8 % worse and is not excluded. The mechanism belongs to our shallow, indeterminate class: it changes by 35° when stations are removed. The USGS planes differ by 15°.",
        "zh": "本分析模型为陡倾节面（260°/82°）上以正断为主的滑动。缓倾节面（10°/23°）拟合差 1.8%，不能排除。该机制属浅源不确定类：去除台站时变化 35°。与 USGS 节面相差 15°。"
      },
      "approach": {
        "en": "Fix the depth at 8, 14 and 20 km, use a local crust and water layer, and compare P first motions with both slip directions.",
        "zh": "把深度固定为 8、14 与 20 km，采用当地地壳与水层，并用 P 波初动检验两种滑动方向。"
      },
      "hypotheses": {
        "en": "H1: a steep fault inside the subducting or upper plate. H2: slip on a gentle plane. H3: a mechanism set by the assumed structure.",
        "zh": "H1：俯冲板块或上覆板块内的陡倾断层。H2：缓倾面上的滑动。H3：机制受所设结构控制。"
      },
      "test": {
        "en": "H1 predicts aftershocks along a steep band and H2 along a gentle one. H3 predicts that the slip direction changes with the crustal model. Not yet run.",
        "zh": "H1 预测余震沿陡倾带分布，H2 沿缓倾面分布；H3 预测滑动方向随地壳模型改变。尚未进行。"
      },
      "preSources": [
        "newman2011",
        "selby2005",
        "lay2017"
      ],
      "postSources": [
        "usgs_us7000irfb"
      ]
    },
    {
      "id": "second-pulse",
      "category": {
        "en": "Late pulse",
        "zh": "晚期脉冲"
      },
      "title": {
        "en": "Is the second pulse at 20–25 s part of the rupture?",
        "zh": "20–25 秒的第二个脉冲属于破裂过程吗？"
      },
      "background": {
        "en": "For two large Tonga–Kermadec earthquakes, a sloping sea floor made simple sources look complex: flat-layered models needed extra pulses, a dipping sea floor did not [[lundgren1989]].",
        "zh": "对汤加—克马德克的两次大地震，倾斜海底使简单震源显得复杂：平层模型需要额外脉冲，而倾斜海底模型不需要 [[lundgren1989]]。"
      },
      "finding": {
        "en": "The main pulse ends at 10 s and the selected model has a later pulse. An onset cap of 10.0 s produces t95 14.9 s and raises data misfit by 3.16%; it does not directly remove all moment release after 10 s. Peak slip is 3.0 m (2.0–3.9 m).",
        "zh": "主脉冲在 10 秒结束，所选模型存在较晚脉冲。10.0 秒起始时间上限得到 t95 14.9 秒，数据误差增加 3.16%；此设置并不直接去掉 10 秒之后的全部矩释放。峰值滑动为 3.0 m（2.0–3.9 m）。"
      },
      "approach": {
        "en": "Compute synthetics with a sloping sea floor and repeat the inversion, or use a nearby smaller event as an empirical Green’s function.",
        "zh": "用倾斜海底计算合成波形并重做反演，或用附近较小地震作经验格林函数。"
      },
      "hypotheses": {
        "en": "H1: a real second subevent. H2: water-layer multiples over a sloping sea floor.",
        "zh": "H1：真实的第二个子事件。H2：倾斜海底上的水层多次反射。"
      },
      "test": {
        "en": "H1 predicts a delay that changes smoothly with azimuth and a matching S pulse. H2 predicts a delay tied to water depth and no S pulse. Not yet run.",
        "zh": "H1 预测延迟随方位平滑变化，且 S 波有对应脉冲；H2 预测延迟取决于水深，S 波无对应脉冲。尚未进行。"
      },
      "preSources": [
        "lundgren1989"
      ],
      "postSources": [
        "usgs_us7000irfb"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
