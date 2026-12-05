# 缅甸地震：历史自主流程核查 / Historical agentic workflow audit

事件 `us7000pn9s`（2025 年 3 月 28 日曼德勒地震）。2026 年 10 月 15 日 07:54:03–08:50:26 UTC，系统执行了一次真实联网的 `run-agentic-workflow`；进程退出码为 0，但最终科学状态为 **diagnostic，禁止提升为正式结果**。程序结束不代表所有模块成功。

The historical online workflow ran on 15 October 2026 and exited successfully, but its scientific outcome was **diagnostic, with promotion prohibited**. Process completion did not mean that every module succeeded.

| 模块 / Module | 实际执行与限制 / Execution and limitations |
| --- | --- |
| W-phase | 准备了 30 个完整物理台站、96 条波形；求解实际接受 14 站、28 个观测，低于 20 站门槛，原求解 QC 失败。部分原始诊断后来被通用 QC 覆写，14 站等数值来自当时已观察字段的事后抄录，并非原文件逐字节备份。自动 FM specialist 曾标记 ok，与求解器 QC 有矛盾；不能据此将该解提升。 |
| Back-projection | 主震数值场仅 AK 阵列产生，初始使用 120 个对齐台站。自动环节对 130、150、166 秒窗执行或复用过单阵列后端计算；不能视为多阵列一致性验证。余震校正仅接收 1 个事件，低于至少 4 个的要求，保留未校正诊断结果；当时独立参考窗门禁未通过。 |
| Finite fault | NP1、NP2 均因没有准备好的远震体波记录而失败，没有可用的有限断层解。 |
| 自动评审 / Automated review | Critic 生成了诊断结论与台阵筛选、P 波对齐、候选重跑等建议；12 个候选的索引或计划并不等于 12 次实际后端重跑。系统的 specialist 是只读的逻辑产物审查组件，不应表述为已证明的自主文献研究。 |
| 背景 / Context | 当时自动分析记录了事件位置和深度，并提出区域构造解释任务；已检查的输出中没有完成的震前构造文献综述。2026 年 12 月 4 日的区域文献核查与模块检查是另一次人工监督工作，不属于此次历史自主运行。 |

这份历史记录早于后续 W-phase 时间窗对称性和 BP 时间检查的修订；不能直接当作通过当前规则的新结果。后续报告中的条件解与新增实验必须按各自产物和门禁解释。

The old run predates later W-phase window-symmetry and BP timing checks. It must not be relabeled as a result passing the current checks. Later conditional solutions and experiments have separate inputs and gates.

## 证据指纹 / Evidence fingerprints

以下相对路径属于历史运行归档 `20261015T075403Z_us7000pn9s_full_agentic`；哈希对应核查时的文件。原始运行目录未包含在本网页中。`observed_wphase_solver_metrics.json` 是求解后因原诊断被覆盖而保存的已观察字段抄录。

Relative paths identify records within the historical archive; SHA-256 hashes identify the files inspected. The archive itself is not bundled with this page. The preserved FM metrics are a later transcription of observed fields, not a byte-for-byte copy of the overwritten diagnostic.

| 记录 / Record | SHA-256 |
| --- | --- |
| `attempt_01/status.json` | `541576d9b4adbda6ec36bc3bd17cb1d0293c1cfec8ea1e63971cce8bef04ce57` |
| `request.json` | `92ae0a87aab4f6643cf01e502e4ba8e70ea265978c43d516d4e7eed6f19b9c64` |
| `diagnostics/observed_wphase_solver_metrics.json` | `96b383964daad0986e142c95319e3ae0a867ad4e9d352b4f5f0074a369592ae7` |
| `diagnostics/fm_usgs_comparison.json` | `fadf3ec96bc78dde060d95d8aae8315d9e598bbf1ced3fd92df4e3c203fbbaa2` |
| `events/us7000pn9s/agentic/loop/comparisons/backend_rerun_results.json` | `31bc61651891e37ae98bccc5698e48cc67230cd3d323acc4251d1dfa0a55bfb7` |
| `events/us7000pn9s/agentic/critic_verdict.json` | `3180b9eee349fbdd0ecd2f7ca544a02a9d3be66618bfd9accaa9763c5de34f36` |
| `events/us7000pn9s/agentic/specialists/index.json` | `1fa9cfad591f69500b29feba6f34f454bb6ecbde4bc1fcef81b8fa1b6ba20edb` |
| `events/us7000pn9s/agentic/reference_context.json` | `f1b6573d944818c0a0f91f188ff9b8e603b2b570abba3fd5dd145d7b5d84c403` |
| `events/us7000pn9s/reports/analysis.md` | `35f896222c3409a6b4ab05f872dcb7515788a41586ab7a15c9fa8b72338fce0d` |
| `events/us7000pn9s/ff/results/ff_result.json` | `1a38de6108517ea6a17c258a750d93069942cf2d8bd80dc93f5f9f7132377659` |
| `report_zh.txt` | `3deb936bc2e145f287dc835d0022f9a280292da6fceaeca5e389c0ea5c779c61` |
