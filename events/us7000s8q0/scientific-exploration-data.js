window.SCIENTIFIC_EXPLORATION = {
  "cutoff": "2026-03-30 08:44:13.780 UTC",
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
      "id": "baillard2018",
      "phase": "pre",
      "title": "Tracking subducted ridges through intermediate-depth seismicity in the Vanuatu subduction zone",
      "authors": "C. Baillard, W. C. Crawford, V. Ballu, B. Pelletier and E. Garaebiti",
      "journal": "Geology, 46, 767–770",
      "date": "2018-07-19",
      "url": "https://doi.org/10.1130/g45010.1",
      "summary": {
        "en": "Abstract read. A zone of enhanced seismicity beneath the central Vanuatu gap matches the likely trace of the subducted d'Entrecasteaux Ridge. The gap may be a region of reduced hydration instead of a slab tear.",
        "zh": "已读摘要。瓦努阿图中部地震空缺之下的活动增强带与俯冲的当特尔卡斯托海岭的可能踪迹一致。该空缺可能是含水较少的区域，而不是板片撕裂。"
      }
    },
    {
      "id": "marthelot1985",
      "phase": "pre",
      "title": "Seismicity and attenuation in the central Vanuatu (New Hebrides) Islands: A new interpretation of the effect of subduction of the D'entrecasteaux Fracture Zone",
      "authors": "J.-M. Marthelot, J.-L. Chatelain, B. L. Isacks, R. K. Cardwell and E. Coudert",
      "journal": "Journal of Geophysical Research: Solid Earth, 90, 8641–8650",
      "date": "1985-09-10",
      "url": "https://doi.org/10.1029/jb090ib10p08641",
      "summary": {
        "en": "Abstract read. Intermediate-depth seismicity in central Vanuatu has a gap at 100–200 km depth and about 150 km wide, overlapped by a zone that attenuates high-frequency shear waves.",
        "zh": "已读摘要。瓦努阿图中部的中深源地震活动在 100–200 km 深处有宽约 150 km 的空缺，并与高频剪切波强衰减区重叠。"
      }
    },
    {
      "id": "baillard2015",
      "phase": "pre",
      "title": "Seismicity and shallow slab geometry in the central Vanuatu subduction zone",
      "authors": "C. Baillard, W. C. Crawford, V. Ballu, M. Régnier, B. Pelletier and E. Garaebiti",
      "journal": "Journal of Geophysical Research: Solid Earth, 120, 5606–5623",
      "date": "2015-08",
      "url": "https://doi.org/10.1002/2014jb011853",
      "summary": {
        "en": "Abstract read. More than 30,000 local events define the shallow slab geometry in central Vanuatu; the seismogenic zone reaches about 45 km depth and a double seismic zone lies 20–30 km below it.",
        "zh": "已读摘要。3 万多个地方震给出瓦努阿图中部浅部板片几何；发震带达约 45 km 深，其下 20–30 km 处有双地震带。"
      }
    },
    {
      "id": "usgs_us7000s8q0",
      "phase": "post",
      "title": "M 7.3 – 51 km ENE of Luganville, Vanuatu: moment tensor and finite-fault products",
      "authors": "U.S. Geological Survey",
      "journal": "ComCat event products (read 2026-12-22)",
      "date": "2026-03-30",
      "url": "https://earthquake.usgs.gov/earthquakes/eventpage/us7000s8q0",
      "summary": {
        "en": "Product data read: Mww 7.3, 140.5 km. Comparison only.",
        "zh": "已读产品数据：Mww 7.3, 140.5 km。仅作对照。"
      }
    },
    {
      "id": "geoscope2026vanuatu",
      "phase": "post",
      "title": "Vanuatu Islands, 30 March 2026: near-real-time SCARDEC solution",
      "authors": "GEOSCOPE / IPGP",
      "journal": "SCARDEC event page",
      "date": "2026-03-30",
      "url": "https://geoscope.ipgp.fr/index.php/en/catalog/earthquake-description?seis=us7000s8q0",
      "summary": {
        "en": "Near-real-time body-wave solution: Mw 7.3 and depth 130 km; earlier origin than the current USGS catalogue.",
        "zh": "近实时体波解：Mw 7.3、深度 130 km；发震时刻早于现行 USGS 目录。"
      }
    }
  ],
  "questions": [
    {
      "id": "seismic-gap",
      "category": {
        "en": "Intermediate-depth seismicity",
        "zh": "中深源地震活动"
      },
      "title": {
        "en": "Did this earthquake occur inside the central Vanuatu seismicity gap?",
        "zh": "这次地震是否发生在瓦努阿图中部的地震空缺内？"
      },
      "background": {
        "en": "The gap lies between 100 and 200 km depth [[marthelot1985]]. It has been explained by a slab tear or by reduced hydration of the slab [[baillard2018]].",
        "zh": "空缺位于 100–200 km 深处 [[marthelot1985]]，被解释为板片撕裂或板片含水较少 [[baillard2018]]。"
      },
      "finding": {
        "en": "Our slip centroid is at 120 km, within the depth range of the gap. The USGS moment tensor is at 140.5 km. We did not map the event against the gap edges, so its position inside or beside the gap is open.",
        "zh": "我们的滑动质心深度为 120 km，处于空缺的深度范围；USGS 矩张量深度为 140.5 km。我们未将事件与空缺边界对比，因此它在空缺内还是边缘仍未确定。"
      },
      "approach": {
        "en": "Relocate the mainshock and aftershocks with regional stations and plot them in the published slab sections.",
        "zh": "用区域台站重定位主震与余震，并投到已发表的板片剖面上。"
      },
      "hypotheses": {
        "en": "H1: the event lies within the proposed gap. H2: it lies at the gap edge or near the ridge trace. Either requires comparison with the full three-dimensional gap geometry.",
        "zh": "H1：事件位于所提出的地震空缺内。H2：事件位于空缺边缘或海岭踪迹附近。两者都需要与三维空缺几何比较。"
      },
      "test": {
        "en": "Relocate the mainshock and nearby events using alternative velocity models, then compare their uncertainty volumes with mapped gap boundaries and ridge traces.",
        "zh": "采用不同速度模型重定位主震和附近地震，并比较定位不确定范围与已绘制的空缺边界和海岭踪迹。"
      },
      "preSources": [
        "marthelot1985",
        "baillard2018"
      ],
      "postSources": [
        "usgs_us7000s8q0",
        "geoscope2026vanuatu"
      ]
    },
    {
      "id": "two-pulses",
      "category": {
        "en": "Rupture extent",
        "zh": "破裂范围"
      },
      "title": {
        "en": "Does the late back-projection energy, 30–40 km along strike, belong to the rupture?",
        "zh": "沿走向 30–40 km 处的晚期反投影能量是否属于破裂？"
      },
      "background": {
        "en": "Local seismicity shows that the slab in central Vanuatu has a double seismic zone at shallower depth [[baillard2015]]. A rupture of tens of kilometres could stay in one layer or cross the slab.",
        "zh": "地方震资料显示，瓦努阿图中部板片在较浅处有双地震带 [[baillard2015]]。数十公里的破裂可能限于一层，也可能横穿板片。"
      },
      "finding": {
        "en": "In an earlier reference-clock comparison, 6 of 18 selected BP frames were within 25 km of the modeled slip. The current display preserves all above-noise peaks and flags late windows affected by possible depth phases. A 6 km/s cap improves the objective but is not a measured rupture speed.",
        "zh": "在早期参考时钟对比中，18 个选取的 BP 帧有 6 个距模型滑动区 25 km 以内。当前图保留所有超过噪声的峰，并标记可能受到深度震相影响的晚期窗。6 km/s 上限改善目标函数，但不是测得的破裂速度。"
      },
      "approach": {
        "en": "Add a second array that passes the resolution test and calibrate it with an aftershock.",
        "zh": "增加第二个通过分辨率检验的台阵，并用余震标定。"
      },
      "hypotheses": {
        "en": "H1: slip really extends 30–40 km. H2: the late peaks are array artefacts or depth phases.",
        "zh": "H1：滑动确实延伸 30–40 km。H2：晚期峰值是台阵假象或深度震相。"
      },
      "test": {
        "en": "Compare array-specific peaks with synthetic depth phases and array point-spread functions using the actual station geometry. Agreement across arrays is informative but shared artifacts can remain.",
        "zh": "用实际台站几何，将各阵列峰值与深度震相合成及阵列点扩散函数比较。阵列间一致具有信息量，但共同假象仍有可能存在。"
      },
      "preSources": [
        "baillard2015"
      ],
      "postSources": [
        "usgs_us7000s8q0"
      ]
    }
  ],
  "methodNote": {
    "en": "Published results are external comparisons, not inputs to A.",
    "zh": "发表结果是外部对照，不是 A 的输入。"
  }
};
