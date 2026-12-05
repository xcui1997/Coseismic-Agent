# BP–FF boundary review execution / BP–FF 边界检查运行记录

The project's existing `coseismic_agent.ff.boundary_gate.write_ff_boundary_extension_gate` was run on the retained NP2 solution in a new isolated event workspace, using the original NP2 segment geometry. Its actual result is `agent-native-ff-boundary-gate.json`, with its proposal in `agent-native-ff-boundary-proposal.json`. It identified active slip (≥20% of model peak) at the first strike column and proposed adding six strike cells on that side. This was the existing FF-only gate, run after the user's feedback; it was not a replay of the historical agent execution, and no finite-fault inversion was run by this check.

The separate `agent-bpff-consistency.py` reads that actual gate and the independently computed BP–FF projection audit. It provides a deliberately conservative diagnostic sensitivity candidate spanning the minima and maxima of eligible displayed BP peak projections plus two cells on each exceeded side. It is an independent postprocess, not connected to the first-layer scheduler, and its 82-cell proposal is not an automatically executed or scientifically accepted solution. BP input is not qualified as an inversion prior; the 10 s windows overlap by 9 s, and the source clock is uncalibrated. The proposed two-cell buffer is an illustrative geometry choice, not measurement of resolution. Actual execution requires checking source input provenance, Green-function coverage and native solver capacity, then running isolated inversion and fairly comparing the resulting fits, moment and edge behavior to the baseline.

现有第一层 FF 边界门在隔离工作区读取原保存 NP2 模型与几何后实际运行，识别主要滑动触及首个走向列，提出该侧增加六格；并未进行有限断层反演。这次运行发生在用户反馈之后，不是历史 Agent 运行的重放。

`agent-bpff-consistency.py` 随后读取该真实门禁输出和 BP–FF 投影核查，提出覆盖合格显示峰投影最小／最大值、两端另留两格的诊断性敏感性候选。这是独立后处理，**尚未接入第一层调度器**；82 格只是提案，未运行或通过科学审核。BP 未获准作为反演先验；10 秒窗重叠 9 秒，时钟未经校准。两格缓冲是示意选择，不是分辨率测量。实际计算前须核查输入来源、格林函数覆盖与求解器容量，在隔离空间运行后与原模型公平对比拟合、地震矩和触边情况。

To reproduce after obtaining this directory and the compatible Coseismic Agent source:

```sh
PYTHONPATH=/path/to/coseismic-agent/src python3 agent-native-boundary-run.py \
  --model ff-np2.txt --geometry ff-np2-geometry.json \
  --work-dir /tmp/new-mandalay-agent-workspace --output /tmp/native-boundary-gate.json
python3 agent-boundary-audit.py
python3 agent-bpff-consistency.py \
  --edge-gate /tmp/native-boundary-gate.json --audit agent-boundary-audit.json \
  --model ff-np2.txt --output /tmp/bpff-consistency.json
python3 test-agent-bpff-consistency.py
```

The native gate's run-specific timestamps and absolute workspace paths differ on replay. Test fixtures use the retained original gate and audit, and exercise a real candidate, a no-qualified-BP case, and mismatched geometry. The adapter verifies the supplied model hash against the audit; when the native gate source path is available, it checks that hash as well. A hash match is input identity, not scientific validation.

## Proposed first-layer hook / 第一层接入候选

`agent-ff-wrapper-hook.patch` is a reviewable patch against the installed source identity recorded in `agent-bpff-overlay-receipt.json`. It was tested in a separate source overlay with the project's `ff-env` Python. Four tests passed: the native gate with the real event input, missing BP data, changed FF model identity, and the placement of the hook after the native boundary gate. The first two functions were actually executed in isolated workspaces; the placement test inspects the wrapper source. The full scheduler and full inversion were **not** run with the overlay. This hook is diagnostic only and does not change the native gate, repair dispatch, parameter prior, scientific permissions or promotion. The event-bound BP audit and input files must still be provided explicitly; automatic input ingestion is not implemented. The installed runtime has not been modified.

`agent-ff-wrapper-hook.patch` 是可审阅的源码补丁，原安装源码哈希见 `agent-bpff-overlay-receipt.json`。在隔离副本和项目 `ff-env` 下四项测试通过：真实事件输入、缺 BP 数据、FF 模型变更、以及调用点位于原生边界门之后。前两项函数确实在隔离空间执行；调用点位置使用源码检查。**未使用该副本运行完整 Agent 调度器或完整反演。**该 hook 只输出诊断，不改变门禁、修复调度、先验、科学权限或提升判决；事件专属 BP 审计输入仍需明确提供，尚无自动读取。已安装运行时未被修改。

The exported patch also passed `patch --dry-run --batch -p1` against the installed source tree; this verified applicability without modifying any installed file. 导出的补丁对已安装源码通过 `patch --dry-run --batch -p1`，仅检查可应用性，没有修改安装文件。
