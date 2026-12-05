# 2026年拉特群岛地震

[English webpage](index.html) · [中文网页](index-zh.html) · [English Markdown](README.md) · [中文 Markdown](README.zh-CN.md)

**事件:** us6000uee5 · 2026-11-30 03:07:41.480 UTC · 51.7693°N, 177.1494°E · 目录 Mww 7.4 / 10 km · 报告 2026-12-04

## 事件概览

本报告用长周期W-phase、高频反投影和双节面有限断层模型分析目录Mww 7.4的拉特群岛地震。保留的ZR主机制为Mw 7.367；更接近机构参考解的ZRT仍为条件备选，实际断层面和完整破裂路径尚未分辨。

> **当前进展**: 已有保存的FM、BP和六个原生FF。BP主图由共同BP–FF支持规则选择展示时长；FF科学发布仍为HELD，尚无事件匹配近场联合反演。

## 自动远场分析

远震波形 → 规则 → 反演：W-phase 震源机制、反投影和有限断层。

## 震源机制

保留的自动W-phase震源机制（FM）实际使用**36个物理站、54条正权重Z/R记录：34条Z、20条R**。后续候选池增加同站23条T，数据选择的T权重仍为零。最大方位缺口55.8°，入选震中距21.1–79.9°。

反演前检查响应、方向、震前噪声和完整时间支持。评分窗从理论P/Pdiff到P+15Δ秒，Δ单位为度；先在宽支持区处理，只对taper等于1的样本评分。四角频率为1.333、2.000、8.333、12.500 mHz；保存的评分间隔10秒，GF间隔20秒。源深度使用实际GF节点。下列拟合保留保存的幅值与时标。

![图1 保留的ZR完整张量、冻结USGS W-phase及Quick GCMT参考。机构接近程度只作描述；此快照尚无最终月度GCMT。](figures/mechanisms.webp)

***图1。**保留的ZR完整张量、冻结USGS W-phase及Quick GCMT参考。机构接近程度只作描述；此快照尚无最终月度GCMT。*

| 指标      | 数值          |
| ------- | ----------- |
| 正权重站／记录 | 36 / 54     |
| 本地震级    | Mw 7.367    |
| 实际GF深度  | 10 km       |
| 科学状态    | Conditional |

![图2 保留震源和张量的原生Z/R全训练拟合。地图显示全部36站；按12等方位扇区与距离选11个示例，不按拟合优劣选择。黑色观测与橙色合成共用每对物理幅值尺度，蓝底为实际评分样本；未另拟合时移、增益或极性。](figures/fm_primary_stationfits.png)

***图2。**保留震源和张量的原生Z/R全训练拟合。地图显示全部36站；按12等方位扇区与距离选11个示例，不按拟合优劣选择。黑色观测与橙色合成共用每对物理幅值尺度，蓝底为实际评分样本；未另拟合时移、增益或极性。*

[选定张量与决定 · JSON](data/fm-primary-selection.json) · [实际54条记录 · CSV](data/fm_primary_used_records.csv) · [台站波形图 · PDF](figures/fm_primary_stationfits.pdf) · [完整训练波形 · PDF](data/fm-zr-legacy_training_ALL_WAVEFORMS.pdf)

| 参数       | 保留ZR                          | 定义                            |
| -------- | ----------------------------- | ----------------------------- |
| 矩／震级     | 1.41445 × 10²⁰ N m / Mw 7.367 | 完整偏矩张量；Mw = ⅔(log₁₀ M₀ − 9.1) |
| 等效DC NP1 | 55.23° / 89.49° / 30.59°      | 走向／倾角／滑动角                     |
| 等效DC NP2 | 324.93° / 59.41° / 179.41°    | 本地编号；尚非已识别断层面                 |
| 质心／GF节点  | 51.9936°N, 177.5145°E / 10 km | 点源；触及浅部深度搜索边界                 |
| 起始／STF宽度 | 0秒／40秒                        | 相对目录起时／完整半正弦宽度                |
| 参考转角     | USGS 26.53°；Quick GCMT 25.42° | 等效DC最小转角，不是波形误差               |

逐折重搜源预测与稳定性

五折按物理站隔离，每折重新搜索源参数；上游QC和本次设计已经见过观测，故属条件内部检验，而非前瞻性端到端验证。固定源下300次随机删去10%台站的机制变化p95为12.22°；重搜源各折相对全解最大变化21.31°。浅部深度边界仍未封闭。

[当前质量报告](data/fm-quality.json) · [逐折预测分布](data/fm-zr-source_cv_distributions.pdf) · [第0折波形](data/fm-zr-legacy_sourceCV_fold0_ALL_WAVEFORMS.pdf) · [第1折波形](data/fm-zr-legacy_sourceCV_fold1_ALL_WAVEFORMS.pdf) · [第2折波形](data/fm-zr-legacy_sourceCV_fold2_ALL_WAVEFORMS.pdf) · [第3折波形](data/fm-zr-legacy_sourceCV_fold3_ALL_WAVEFORMS.pdf) · [第4折波形](data/fm-zr-legacy_sourceCV_fold4_ALL_WAVEFORMS.pdf)

## 高频辐射

保存的基线使用NA107、EU380、AU69条垂直记录。下方先比较相同最终记录对齐前后，再展示BP地理分布与时间—距离结果；BP–FF联合展示窗为0～50秒。

![NA阵列107条相同最终记录原生CC对齐前后](figures/bp_alignment_matrix_na.webp)

*NA · 北美 ·107 · 相同最终记录按台站经度排序：NA107、EU380、AU69条。左：CC前（波形QC后）；右：四轮CC及回中后。上排相对理论P波−5～25秒，下排−10～220秒；金色为实际末轮3～11秒CC窗。两侧均作0.5～1 Hz展示滤波，每行共用最初宽频−10～45秒的一个RMS除数，长短窗也共用；色标±1.5 RMS饱和。此处记录时间与BP源时展示窗不同，不能比较跨站物理幅值。*

![EU阵列380条相同最终记录原生CC对齐前后](figures/bp_alignment_matrix_eu.webp)

*EU · 欧洲 ·380 · 相同最终记录按台站经度排序：NA107、EU380、AU69条。左：CC前（波形QC后）；右：四轮CC及回中后。上排相对理论P波−5～25秒，下排−10～220秒；金色为实际末轮3～11秒CC窗。两侧均作0.5～1 Hz展示滤波，每行共用最初宽频−10～45秒的一个RMS除数，长短窗也共用；色标±1.5 RMS饱和。此处记录时间与BP源时展示窗不同，不能比较跨站物理幅值。*

![AU阵列69条相同最终记录原生CC对齐前后](figures/bp_alignment_matrix_au.webp)

*AU · 澳洲 ·69 · 相同最终记录按台站经度排序：NA107、EU380、AU69条。左：CC前（波形QC后）；右：四轮CC及回中后。上排相对理论P波−5～25秒，下排−10～220秒；金色为实际末轮3～11秒CC窗。两侧均作0.5～1 Hz展示滤波，每行共用最初宽频−10～45秒的一个RMS除数，长短窗也共用；色标±1.5 RMS饱和。此处记录时间与BP源时展示窗不同，不能比较跨站物理幅值。*

[NA行索引](data/alignment-matrices/bp-alignment-matrix-na-records.csv) · [EU行索引](data/alignment-matrices/bp-alignment-matrix-eu-records.csv) · [AU行索引](data/alignment-matrices/bp-alignment-matrix-au-records.csv)

完整对齐阶段、剔除记录及原始决定表

对齐频带／窗长依次为0.10–0.25 Hz／30秒、0.25–0.50 Hz／15秒、两轮0.50–1.00 Hz／8秒。CC门槛为0.7、0.6、0.6、0.6；lag范围为±1.49、±0.60、±0.10、±0.10秒。实际对齐导出另给各轮计数与触边记录；高P波相关不能验证后续成像。

实际准入／QC／CC1／CC2／CC3／CC4计数：AU 77/76/75/73/69/69，EU 515/496/473/468/382/380，NA 209/207/206/206/108/107。CC3的原始lag触及±0.1秒界限：AU 27/73、EU 250/468、NA 161/206；保留这一边界敏感性。

![对齐数量、CC与时移边界](figures/bp-alignment_summary.png)

*对齐附图A：保存的阶段数量、CC和原始lag触边比例；早期高CC伴随筛选，不能验证后段BP峰。*

![最终相同台站对齐前后](figures/bp-matched_before_after.png)

*对齐附图B：相同最终台站对齐前后。每站用最初−10至+45秒的一个RMS除数，所有阶段共用，色标±3 RMS饱和；此图不能比较跨站物理幅值。*

[全部保存对齐计数与定义](data/bp-alignment-summary.json) · [AU：全部初始行及八阶段](figures/bp-AU-alignment-all-steps.pdf) · [EU：全部初始行及八阶段](figures/bp-EU-alignment-all-steps.pdf) · [NA：全部初始行及八阶段](figures/bp-NA-alignment-all-steps.pdf) · [AU：逐记录决定](data/bp-alignment/AU_all_record_stage_metrics.csv) · [EU：逐记录决定](data/bp-alignment/EU_all_record_stage_metrics.csv) · [NA：逐记录决定](data/bp-alignment/NA_all_record_stage_metrics.csv)

![采用堪察加式地理／时间—距离双栏及实际阵列全球插图。AU三角形、EU方形、NA菱形共用连续源时颜色；符号大小取各阵列完整扫描相对波束量，定位质量用透明度及细边表示，不作空心／实心圆分类。两图保留相同的联合0–50秒内峰；候选走向55](figures/bp-A-baseline-reference-style-v3.png)

*两图展示联合0～50秒内相同的超噪声峰。颜色为源窗中心时间，透明度和细边表示定位质量；NA菱形、EU方形、AU三角形，大小取各阵列完整扫描的相对波束量。插图为实际台站。距离以震中为零，沿候选走向55.229°投影、东北为正；未改变时移或峰位。后段弥散峰不能据此确定可靠破裂轨迹。*

[完整BP数据](data/bp-all-frames-v2.csv) · [联合50秒选择](data/joint-duration/A_automatic_ZR_JOINT_DURATION.json)

实际处理、展示选择及质量门槛

保存的规则波束形成诊断使用AU 69、EU 380、NA 107条垂直记录。这是冻结的基线阵列；后续补站检验放在B。保存的campaign回执携带条件源上下文，不能据此宣称已独立验证自动ZR的BP基线。

去响应得到速度，10 Hz重采样及0.05～2.5 Hz预处理。上方直接展示保存的四阶段P波对齐结果，可按参考事件方式切换AU／EU／NA。BMFM成像使用0.5～2 Hz、±5°范围101×101网格、10秒窗及0～480秒的1秒步长；格距不是真实分辨率。

噪声超限与定位质量分别检验；定位门要求正对比、30公里外竞争峰比足够且非时空边界峰。NA较强相干不等于定位稳定。依峰位置走时修正得到不均匀的源窗中心估计，尚不能据此确定物理停止时刻或破裂速度。

**联合展示时长：50秒。**要求BP支持与每个自动FF模型均保留至少99%的各自累计量，共同终点向上取整至5秒。BP99为40.62秒，FF99包络为48.40秒；地理与时间—距离主图均止于50秒。这是明确的展示选择，不是校准后的破裂结束估计。

完整原生参考扫描中，AU／EU／NA超噪声帧为386／426／459，噪声与定位双门通过帧为13／11／0。这些是帧数，区别于69／380／107条输入记录；主图展示窗是完整扫描的子集。

[对齐来源、队列与展示设置](data/alignment-matrices/ALIGNMENT_DISPLAY.json) · [NA对齐 · PDF](figures/bp_alignment_matrix_na.pdf) · [EU对齐 · PDF](figures/bp_alignment_matrix_eu.pdf) · [AU对齐 · PDF](figures/bp_alignment_matrix_au.pdf) · [全部基线峰与门标记 · CSV](data/bp-all-frames.csv) · [实际设置与计数 · JSON](data/bp-processing-summary.json) · [基线／补站全部1,924帧、双时标和坐标](data/bp-all-frames-v2.csv) · [完整0–480秒原生参考扫描](figures/bp-full-reference-0-480-v2.pdf) · [时标、投影、选择和门槛审计](data/BP_CORRECTION_SUMMARY.json) · [自动分支联合时长决定](data/joint-duration/A_automatic_ZR_JOINT_DURATION.json)

完整扫描与原始决定

原生0–480秒参考扫描及全部弱峰／拒绝峰均在下列附件中保留。主图应用声明的联合展示区间；窗外记录不删除、不重新分类。

[campaign全部1,924帧与双时标](data/bp-all-frames-v2.csv) · [归档完整扫描](figures/bp-full-reference-0-480-v2.pdf) · [此前海报全部653帧](data/bp-poster-v16-all-frames.csv)

## 有限断层模型

由保留ZR源实际准备并计算两个自动控制有限断层（FF）模型。每个模型消费149条远震记录：45条P、28条SH、49条Rayleigh、27条Love；没有使用GNSS、InSAR LOS或强震动。两面均为种子−7，尚未唯一选择断层面。

两面均有27×9个子断层；NP1间距为4.116×3.300公里，NP2实际几何和深度单元可下载。破裂速度界限1.0–3.125 km/s，参考值2.5 km/s。矩罚权重0.1使FF受输入震源约束，因此震级一致不构成独立震矩验证。

> **发布状态**: 条件计算完成；科学发布HELD。两个自动模型在诊断模式下保留生产来源未知和准入失败记录；输出数组复核通过。来源证据缺失本身不证明数值错误。

![自动ZR原生NP1／NP2地理投影与实际FF台站覆盖。单元边界由保存的中心点源几何得到，未人为增加图上宽度；自动与条件地图共用滑动色标。NP1接近直立，投影较窄不表示缺失滑动。](figures/automatic_ZR_GEOGRAPHIC_FOOTPRINTS.png)

*自动ZR原生NP1／NP2地理投影与实际FF台站覆盖。单元边界由保存的中心点源几何得到，未人为增加图上宽度；自动与条件地图共用滑动色标。NP1接近直立，投影较窄不表示缺失滑动。*

![图4 实际自动ZR的NP1／NP2、种子−7，共用滑动色标。按声明的不对称余弦和子断层box约定重构保存单元的源时间函数。t95／t99为模型矩分位数，不是实测破裂结束。](figures/AUTOMATIC_ZR_TWO_PLANES_SLIP_STF.png)

***图4。**实际自动ZR的NP1／NP2、种子−7，共用滑动色标。按声明的不对称余弦和子断层box约定重构保存单元的源时间函数。t95／t99为模型矩分位数，不是实测破裂结束。*

![自动ZR NP1：按固定90°方位扇区选择P、SH、Rayleigh和Love示例，不按拟合优劣。原生观测与合成在每对中共用实际幅值尺度并保留时标；未另作增益、时移、归一化或极性拟合。保留原生幅值单位，本轮未独立重建其绝对标定。](figures/automatic_ZR_NP1_REPRESENTATIVE_WAVEFORMS.png)

*自动ZR NP1：按固定90°方位扇区选择P、SH、Rayleigh和Love示例，不按拟合优劣。原生观测与合成在每对中共用实际幅值尺度并保留时标；未另作增益、时移、归一化或极性拟合。保留原生幅值单位，本轮未独立重建其绝对标定。*

[全部六个原生模型与几何](data/ff-six-runs.json) · [自动NP1模型](data/ff/automatic_ZR_NP1_seed-7/Solucion.txt) · [自动NP2模型](data/ff/automatic_ZR_NP2_seed-7/Solucion.txt)

| 模型       | 标量／净Mw        | 峰值滑动（米） | t95（秒） | t99（秒） |
| -------- | ------------- | ------- | ------ | ------ |
| NP1 / −7 | 7.362 / 7.356 | 4.47    | 45.01  | 48.40  |
| NP2 / −7 | 7.364 / 7.354 | 5.02    | 39.76  | 48.02  |

全记录波形拟合与幅值诊断

全部分数是未改原生时间窗上的训练诊断。CC为去均值相关；NRMSE=‖合成−观测‖₂／‖观测‖₂，越小越好，零预测基准为1；幅值比为‖合成‖₂／‖观测‖₂。面波相关高于体波，体波幅值偏小。这些指标不是原生小波目标函数或留出准确度。

![自动ZR NP2：按固定90°方位扇区选择P、SH、Rayleigh和Love示例，不按拟合优劣。原生观测与合成在每对中共用实际幅值尺度并保留时标；未另作增益、时移、归一化或极性拟合。保留原生幅值单位，本轮未独立重建其绝对标定。](figures/automatic_ZR_NP2_REPRESENTATIVE_WAVEFORMS.png)

*自动ZR NP2：按固定90°方位扇区选择P、SH、Rayleigh和Love示例，不按拟合优劣。原生观测与合成在每对中共用实际幅值尺度并保留时标；未另作增益、时移、归一化或极性拟合。保留原生幅值单位，本轮未独立重建其绝对标定。*

![图5 两个自动节面的全记录分波型指标。保留计数及幅值比，不用逐条归一化隐藏幅值差；节面间仍有取舍。](figures/AUTOMATIC_ZR_FIT_COMPARISON.png)

***图5。**两个自动节面的全记录分波型指标。保留计数及幅值比，不用逐条归一化隐藏幅值差；节面间仍有取舍。*

[全部分组指标](data/ff-fit-groups.json) · [NP1：全部149对波形](data/ff/automatic_ZR_NP1_seed-7/ALL_NATIVE_WAVEFORMS.pdf) · [NP2：全部149对波形](data/ff/automatic_ZR_NP2_seed-7/ALL_NATIVE_WAVEFORMS.pdf)

## BP–FF 综合

自动BP与FF按原生坐标在联合选定的0–50秒内比较。选窗共同保留各诊断分布99%的累计量，不拟合时移，也不证明物理终止；完整联合诊断见第一层。

![自动原生FF滑动与基线BP使用相同联合0–50秒窗口；时间密度按各自总面积分别归一化。](figures/bp-ff-A-joint-geographic-activity-v3.png)

*自动原生FF滑动与基线BP使用相同联合0–50秒窗口；时间密度按各自总面积分别归一化。*

[BP／FF配对时间密度](data/joint-duration/A_automatic_ZR_joint_time_density.csv) · [各分支时长决定](data/joint-duration/JOINT_DURATION_SUMMARY.json)

## Agent 引导修正

同时比较保存的模块自检、条件FF模型与修正BP。

> **当前状态**: 联合展示窗：自动50秒、条件修正55秒、此前海报45秒；无新反演或科学发布。

### 第一层：模块自检与区域背景

**BP–FF联合自检。**在相同1秒时间格内，配对各自面积归一化的FF矩密度与BP诊断支持密度；二维颜色表示配对时间格数，不是后验概率。以共同累计覆盖条件选展示终点，不再用两张无关的边缘评分图代替联合诊断。

**End time＝55秒（当前联合99%展示判据）。**下图比较30／35／40秒候选。40秒保留BP支持98.56%，但四个FF仅保留84.63～88.70%的矩，尚余11.30～15.37%。因此现有规则仍选55秒；这是保守展示终点，不是校准后的物理破裂结束时刻。

下方直接展示条件FF及修正BP。保存的四个ZRT方案（NP1／NP2，种子−7／−29）使用52站149条原生观测和27×9网格，标量Mw约7.404，峰值滑动4.75～5.24米。工程准入通过，科学发布仍为HELD，断层面尚未分辨；这些是已有条件计算结果。

![条件BP／FF联合诊断：共同时间密度、1秒格二维配对分布及累计覆盖。FF限制曲线取全部四个展示备选的逐时最小累计份额；55秒共同覆盖99%，未拟合时移。](figures/B1_ZRT_NA127_JOINT_DISTRIBUTION.png)

*条件BP／FF联合诊断：共同时间密度、1秒格二维配对分布及累计覆盖。FF限制曲线取全部四个展示备选的逐时最小累计份额；55秒共同覆盖99%，未拟合时移。*

![30、35、40及55秒end time明确比较](figures/B1_ENDTIME_SELECTION.png)

*蓝色带为建议的30～40秒候选区间；红线为当前55秒终点，由BP t99＝42.97秒与最长FF t99＝54.98秒共同约束、向上取整至5秒。表格给出各候选相对完整总量的保留／截去比例，未对截断曲线重新归一化。此选时诊断保留完整尾部，BP主图止于选定终点。*

![条件FF与修正AU69／EU380／NA127 BP在0～55秒同时展示。左：原生NP1、种子−7滑动、另一节面真实轮廓及BP峰；右：四个FF矩密度与三个阵列BP支持密度，各自面积归一化。这是诊断对照，不是联合反演，也不确定优选断层面。](figures/bp-ff-B1-joint-endtime-v6.png)

*条件FF与修正AU69／EU380／NA127 BP共同展示到55秒，红色竖线及END TIME标签明确标出当前联合99%展示终点。原生NP1、种子−7滑动及NP2轮廓，与四个FF和三个阵列BP活动密度配对；归一化使用完整保存曲线。未拟合时移，也未确定优选节面。*

![条件原生FF、种子−7：NP1与NP2共用滑动色标及物理标量矩率轴，峰值滑动5](figures/CONDITIONAL_ZRT_TWO_PLANES_SLIP_STF.png)

*条件原生FF、种子−7：NP1与NP2共用滑动色标及物理标量矩率轴，峰值滑动5.09／5.24米，t99为53.83／52.73秒。其他种子及完整波形评分保留下载，两节面仍未优选。*

![实际补站NA127的CC对齐前后](figures/bp_alignment_matrix_na_expanded.webp)

*补站NA分支：相同127条最终记录的原生对齐前后（264条输入、波形QC后261条）。这是下方修正BP实际使用的条件分支；AU69和EU380沿用A中基线对齐。展示滤波、固定RMS除数及相对P波记录窗同A；未重新估计对齐。*

![修正AU69／EU380／NA127 BP，仅在选定0–55秒内按相同参考风格展示。](figures/bp-B-na-expanded-endtime-v6.png)

*修正AU69／EU380／NA127 BP采用相同参考排版；红色END TIME＝55秒标注联合展示终点，地图和时间—距离图均止于此处，后续峰保留在完整扫描中。*

[End time候选与全模型覆盖 · CSV](data/endtime/ENDTIME_CANDIDATES.csv) · [明确end time选择](data/endtime/ENDTIME_SELECTION.json) · [End time选择图 · PDF](figures/B1_ENDTIME_SELECTION.pdf) · [联合选择与敏感性](data/joint-duration/JOINT_DURATION_SUMMARY.json) · [精确1秒配对联合数据](data/joint-duration/B1_ZRT_NA127_paired_1s_joint_distribution.csv) · [展示窗外仍保留的完整BP帧](data/bp-all-frames-v2.csv) · [补站NA127对齐 · PDF](figures/bp_alignment_matrix_na_expanded.pdf) · [六个原生FF方案](data/ff-six-runs.csv) · [全记录FF拟合](data/ff-fit-groups.json) · [条件NP1波形拟合](figures/conditional_ZRT_NP1_REPRESENTATIVE_WAVEFORMS.pdf) · [条件NP2波形拟合](figures/conditional_ZRT_NP2_REPRESENTATIVE_WAVEFORMS.pdf)

自动及此前海报联合自检

自动分支选择50秒；此前海报的另一套源／台站队列选择45秒，该分支缺少经验噪声阈值，BP权重使用归档基本QC与相对响应。不同分支不混池。

![自动联合支持与50秒选择。](figures/A_automatic_ZR_JOINT_DISTRIBUTION.png)

*自动联合支持与50秒选择。*

![此前海报联合支持与45秒选择；基本QC为诊断，不代表噪声显著性。](figures/B2_poster_M10_JOINT_DISTRIBUTION.png)

*此前海报联合支持与45秒选择；基本QC为诊断，不代表噪声显著性。*

![此前海报AU83／EU438／NA584，使用相同参考风格及联合0–45秒显示。](figures/bp-B2-poster-reference-style-v3.png)

*此前海报AU83／EU438／NA584，使用相同参考风格及联合0–45秒显示。*

[不同源／队列谱系](data/version-lineage.json) · [此前海报完整扫描](data/bp-poster-v16-all-frames.csv)

W-phase分量权重及覆盖自检

**数据驱动T检验。**对0、0.25、0.5、0.75、1五种T权重，执行按物理站分折重搜源及300次固定源随机删去10%台站。权重1使池化留出Z/R L1略降（0.618841→0.613630），但机制变化p95从12.22°增至23.21°，综合门据此保留权重0。此池化分数与早先等站点1.50%比较口径不同。

**可辨识性。**方位—距离—分量完整格仅12/108；ZR最弱／最强奇异值比0.0747，T可提供约88.5%的弱方向约束。因此增加T杠杆不必然让震源更稳定。深度触边、源重搜各折最大21.31°变化及FM/FF共享台站也限制解释。

**区域背景。**目录深度与质心深度不同；震前阿留申大地测量背景可用于提出候选几何，不能直接确定本次物理断层面。点源机制与空间弥散BP峰不能替代近场断层证据。

![图7 已保存完整重搜源T权重诊断。左为重搜源留出Z/R误差，右为300次固定源随机删站转角的95分位；这是条件敏感性而非置信区间，最终选择权重零。](figures/fm_weight_search.png)

***图7。**已保存完整重搜源T权重诊断。左为重搜源留出Z/R误差，右为300次固定源随机删站转角的95分位；这是条件敏感性而非置信区间，最终选择权重零。*

[五种权重与选定张量](data/fm-weight-search.json) · [覆盖、杠杆与标记](data/fm-quality.json)

北美阵列：实际补站与PSF控制

原107站NA阵列有459个超噪帧、零个双门帧。实际补站并完整重对齐后127站有11个双门帧；原阵列重对齐后97站交集仍为零。成员与对齐均改变，不能解释成纯加站效应。南北地理分组存在分歧，理想点源控制显示同一定位门对几何有依赖；尚未因此获得独立事件／路径校准或完整迁移验证。

[补站实验结果](data/bp-na-expanded-control.json) · [实际BMFM点源控制](data/bp-na-psf-control.json) · [共同台站对齐变化](data/bp-na-alignment-changes.csv)

条件震源与FF备选

四个保存ZRT FF备选与自动控制使用相同149条原生观测，但源几何与矩先验不同。工程准入通过，科学发布仍为HELD；参考机制更接近不等于已证明预测改善。

![图8 条件ZRT完整张量与机构参考；这是备选，不是保留的自动主解。](figures/mechanisms-zrt.webp)

***图8。**条件ZRT完整张量与机构参考；这是备选，不是保留的自动主解。*

![条件ZRT NP1／NP2使用各自保存几何，滑动色标与自动地图相同；未据此选择物理断层面。](figures/conditional_ZRT_GEOGRAPHIC_FOOTPRINTS.png)

*条件ZRT NP1／NP2使用各自保存几何，滑动色标与自动地图相同；未据此选择物理断层面。*

[六个原生FF方案](data/ff-six-runs.csv) · [全记录拟合对照](data/ff-fit-groups.json)

备选台站拟合与双面FF模型

![图11 条件ZRT在空间选站上的原生训练波形，36站／77记录；不同于保留ZR的54条记录队列。](figures/fm-zrt-stationfits.png)

***图11。**条件ZRT在空间选站上的原生训练波形，36站／77记录；不同于保留ZR的54条记录队列。*

[ZRT NP1种子-7模型](data/ff/conditional_ZRT_NP1_seed-7/Solucion.txt) · [ZRT NP1种子-29模型](data/ff/conditional_ZRT_NP1_seed-29/Solucion.txt) · [ZRT NP2种子-7模型](data/ff/conditional_ZRT_NP2_seed-7/Solucion.txt) · [ZRT NP2种子-29模型](data/ff/conditional_ZRT_NP2_seed-29/Solucion.txt) · [ZRT FM完整训练波形](data/fm-zrt-legacy_training_ALL_WAVEFORMS.pdf)

此前海报FF：另一条条件实验

此前展示的NP1\_B60模型为Mw7.3275、153条／54站、25×12单元，其实验FM为85条／61站（Mw7.3245），不是campaign FM54条／36站或FF149条／52站。两套FF只共享39站；原上游许可未通过，未授予科学发布。东北面用于方向探索，其原生波形误差仍比竞争NP2\_B40高20.12%，不能称唯一优选物理面。

![此前保存的NP1\_B60滑动／STF，保留原尺度与震源时标；它是不同的早先模型，并非第七个本轮campaign新反演。](figures/poster-v15-NP1-B60-slip-moment-rate.png)

*此前保存的NP1\_B60滑动／STF，保留原尺度与震源时标；它是不同的早先模型，并非第七个本轮campaign新反演。*

[此前原生模型](data/poster-v15-NP1-B60-Solucion.txt) · [此前153对波形](data/poster-v15-NP1-B60-all-waveforms.pdf)

### 第二层：发表研究与人工反馈

目前保留USGS／Quick GCMT机制对照，见模块证据。本事件发表研究的逐项评价尚未完成；本节暂不作新增的文献或人工反馈驱动修正判断。

[模块证据与条件FF](#agent-basic) · [USGS机制](https://earthquake.usgs.gov/earthquakes/eventpage/us6000uee5/moment-tensor) · [Quick GCMT](https://www.globalcmt.org/quick.html)

## 近场联合反演

<span class="empty-mark" aria-hidden="true">—</span>

### 尚未生成

本报告分支尚无合格事件匹配GNSS、InSAR或近场波形准入并完成联合FF；未运行直接近场点源FM或BP。不填写改善分数或多子事件结果，也不以文献、BP峰或其他事件结果填补。

## D · 科学探索

区域证据引出下列可检验问题。已完成目录位置对比；重定位、应力转移及因果检验仍待开展。

3月序列比11月主震早270.38天。下图分别展示3月47条M≥4区域筛选及11月震后48小时目录，阈值不同。同一3月M6.4的US／AK震源相差74.8千米，限制了唯一空间联系。

![保存目录背景及同一3月M6](figures/science_swarm_map_zh.png)

*保存目录背景及同一3月M6.4的两个震源。青色为3月M≥4区域选取，橙色为11月震后48小时M≥2.5时空选取；虚线连接表示震源分歧，并非迁移路径。计数与阈值不同，未据此判断因果成员。*

![两个冻结窗口的UTC震级—时间图。两窗间隔不是已监测的静默期；270](figures/science_swarm_timeline_zh.png)

*两个冻结窗口的UTC震级—时间图。两窗间隔不是已监测的静默期；270.38天仅为标注的两个最大事件的时间差。*

### 1\. 3月群震与11月M7.4是否共享块体边界，或存在相互作用？

**当前证据:** 真实3月序列比11月事件早约270天，目录震中相距约82–91千米。区域解释提示相似左旋运动，但3月震源差异仍妨碍唯一几何联系。

**竞争解释:** H1：不同断层共同响应区域书架式变形；H2：3月滑动或间期无震变形改变11月受体应力；H3：表观邻近仅为无诊断力的背景活动。

**方法:** 先核对US／AK震相，并在统一速度模型下对两个序列联合重定位、保留不确定性，再比较机制、剖面和独立断层迹线。

**检验／状态:** 重定位须对目录／速度模型选择稳健；在固定震源与受体备选及其不确定性后再计算库仑应力，并以完备、同阈值目录对比背景模拟。另寻独立GNSS或海底观测检验无震运动。尚未运行；应力符号为正也不能独自证明触发。

**震前背景:** [A Mysterious Earthquake Sequence Near Buldir Island](https://earthquake.alaska.edu/mysterious-earthquake-sequence-near-buldir-island); [The origin of summit basins of the Aleutian Ridge: Implications for block rotation of an arc massif](https://doi.org/10.1029/TC007i002p00327); [USGS ComCat M6.4, us7000s211 · all origin products](https://earthquake.usgs.gov/earthquakes/eventpage/us7000s211/executive)

**震后证据:** [The Magnitude 7.4 Aleutian Earthquake: Tsunami Warning, Tectonics, and What Comes Next](https://earthquake.alaska.edu/magnitude-74-aleutian-earthquake-tsunami-warning-tectonics-and-what-comes-next)

### 2\. 同一3月M6.4的US与AK震源为何相差约75千米？

**当前证据:** ComCat别名明确关联同一事件，但位置与指定深度差异明显；差异的真实成因尚未查明。

**竞争解释:** 台网几何、震相关联、速度结构或深度—震中权衡可能不同，尚未逐一证实。

**方法:** 比较贡献震相、台站方位、走时残差、深度约束与速度模型，不默默选某一目录为真。

**检验／状态:** 获取公开震相产品，执行同站／同模型控制，并将备选传播至块体和应力检验；尚未运行。

**震前背景:** [USGS ComCat M6.4, us7000s211 · all origin products](https://earthquake.usgs.gov/earthquakes/eventpage/us7000s211/executive)

### 3\. 破裂发生在哪个节面？

**当前证据:** 两个自动FF节面都能解释部分训练波场，尚无独立近场确认。

**竞争解释:** 某一节面对应物理断层，或单平面表示不足。

**方法:** 在共同分辨率下，用重定位余震剖面和事件匹配近场预测比较两个节面。

**检验／状态:** 新观测前冻结数据角色与先验，以留出预测而非球图相似度检验；尚未运行。

**震前背景:** [Aleutian geodesy (2008)](https://doi.org/10.1029/2007JB005136)

### 4\. 后段相干强、定位差的BP能量来自什么？

**当前证据:** 原NA阵列459帧超噪、零帧通过定位门，补站部分改变结果。

**竞争解释:** 宽竞争响应主导，或真实后段辐射超出定位能力。

**方法:** 通过新地理留出和邻近事件校准，区分阵列响应、路径误差与真实震源复杂性。

**检验／状态:** 使用独立源位置及不变噪声算子；确定迁移速度或结束前须稳定校准源时，尚为建议。

### 5\. 本次震源与拉特群岛历史破裂几何有何关系？

**当前证据:** 现有条件点源和单平面模型尚不能确定空间及应力关系。

**竞争解释:** 可能存在可检验几何／应力联系，也可能仅为无诊断力的表观重叠。

**方法:** 比较不同历史震源模型、受体节面、深度和海底地形，并保留模型不确定性。

**检验／状态:** 要求三维几何一致且对多个历史模型稳健；此处未作因果判断。

**震前背景:** [Aleutian geodesy (2008)](https://doi.org/10.1029/2007JB005136)

## 参考与数据

### 外部参考

  - [USGS事件与产品](https://earthquake.usgs.gov/earthquakes/eventpage/us6000uee5/executive)
  - [Quick GCMT目录](https://www.globalcmt.org/quick.html)
  - [Cross与Freymueller：区域背景（2008）](https://doi.org/10.1029/2007JB005136)
  - [A Mysterious Earthquake Sequence Near Buldir Island](https://earthquake.alaska.edu/mysterious-earthquake-sequence-near-buldir-island)
  - [The Magnitude 7.4 Aleutian Earthquake: Tsunami Warning, Tectonics, and What Comes Next](https://earthquake.alaska.edu/magnitude-74-aleutian-earthquake-tsunami-warning-tectonics-and-what-comes-next)
  - [The origin of summit basins of the Aleutian Ridge: Implications for block rotation of an arc massif](https://doi.org/10.1029/TC007i002p00327)
  - [USGS ComCat M6.4, us7000s211 · all origin products](https://earthquake.usgs.gov/earthquakes/eventpage/us7000s211/executive)

### 模型与数据下载

  - [联合duration决定](data/joint-duration/JOINT_DURATION_SUMMARY.json)
  - [科学展示防回退检查](data/scientific-presentation-check.json) / [序列背景与震源不确定性](data/context_metrics.json)
  - [冻结机构快照](data/official-reference-snapshot.json) / [主FM与决定](data/fm-primary-selection.json)
  - [当前T权重检验](data/fm-weight-search.json) / [当前FM质量](data/fm-quality.json)
  - [全部BP帧](data/bp-all-frames.csv) / [BP实际设置](data/bp-processing-summary.json)
  - [全部FF模型与约束](data/ff-six-runs.json) / [全部分组拟合指标](data/ff-fit-groups.json)
  - [英文Markdown](README.md) / [中文Markdown](README.zh-CN.md) / [英文PDF](data/report-en.pdf) / [中文PDF](data/report-zh.pdf)
  - [可移植附件校验清单](data/asset-manifest.json) / [生成与核查记录](data/validation.json)

数据说明

波形和原生模型均为保存计算。两个自动ZR与四个条件ZRT是不同方案，不是六个独立地震。全部科学发布仍为HELD；工程准入通过不等于物理验收。此前独立阿拉斯加Mw约7.32的全GF实验使用不同队列／震源，不是本报告保留主解。图件保留原物理尺度，另有说明除外；渲染与链接通过不构成科学有效性证明。

结果快照: 2026-12-04 · Explicit agent end-time choice v6 · 事件 ID: us6000uee5
