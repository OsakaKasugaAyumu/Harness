# Agent Harness 源码阅读指南

[总览](https://osakakasugaayumu.github.io/Harness/) · [核心精读](https://osakakasugaayumu.github.io/Harness/core.html) · [Hax](https://osakakasugaayumu.github.io/Harness/hax.html) · [AgentC](https://osakakasugaayumu.github.io/Harness/agentc.html) · [MimiClaw](https://osakakasugaayumu.github.io/Harness/mimiclaw.html) · [运行与验证](https://osakakasugaayumu.github.io/Harness/compare.html)

以写入文件并读回确认为例，按功能对照三套项目的 C 语言核心。也可下载后打开 index.html 离线阅读。

依据 [OpenAI 对 Codex 循环的说明](https://openai.com/index/unrolling-the-codex-agent-loop/)、
[Anthropic 对 harness 的定义](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
与 [Claude Code 的验证过程](https://code.claude.com/docs/en/how-claude-code-works)，
本指南安排 10 个任务动作、4 组运行保障和 4 组验证。分组由本指南制定。

| 固定上游版本 | 核心范围 | 全部文件 | 全部有效行 |
| --- | --- | ---: | ---: |
| [Hax · 3934a1c](https://github.com/OleksandrChekhovskyi/hax/tree/3934a1c744c6a219dace95d3543be71fad3eca4d) | 核心 41 份 · 实现与接口 7,991 行 · 验证 3,453 行 | 44 | 12,179 |
| [AgentC · 5329201](https://github.com/abird-ai/agentc/tree/53292014c08bd71a7f95104f79003dc0e7e015a5) | 核心 44 份 · 实现与接口 11,985 行 · 验证 7,462 行 | 52 | 22,363 |
| [MimiClaw · 4bb3122](https://github.com/memovai/mimiclaw/tree/4bb31227a5775667761d0f2aa867a01828f6d977) | 核心 39 份 · 实现与接口 6,563 行 · 验证 1,340 行 | 39 | 7,903 |

核心筛选保留选内直接和间接引用的头文件。编号保证选内直接 include 指向更早编号。
统计用 cloc 2.06，排除空行和注释。[原路径和精读定位](sources.json) 包含单独的阅读顺序和依赖清单。
保留上游文件名、目录和正文。另附 110 份依赖和按上游规则生成的 2 份 version.h，不计入阅读行数。构建产品需要完整上游工程。

- Hax 讲如何写出简洁、清晰的 Agent 核心，从事件、状态机到工具结果回填。
- AgentC 讲如何设计完整的 Agent 运行时，从信任策略、预算到调度与恢复。
- MimiClaw 讲如何在 MCU 上运行 Agent，详见[资源预算、故障分析与实验](mimiclaw-guide.html)。

VS Code 安装 C/C++ 扩展后直接打开 [Harness.code-workspace](Harness.code-workspace)。
三个根目录的头文件搜索路径彼此独立。MimiClaw 的 Host 配置优先使用测试替身，固件配置使用 main。
如需外部依赖，请在完整工程生成 sdkconfig.h，并配置 ESP-IDF 的 IDF_PATH、系统库等。
在 VS Code 中选择可用的编译器。网页序号只用于导航，原有网页书签仍有效。

Windows 分组验证中，Hax 的 turn 和 tools/write 通过。AgentC 有 6 组通过，
session_test 的回滚、尾行截断和文件头修复共 5 个断言未通过。
AgentC 完整 CLI 在本地模拟模型下实测了三轮写入被拒与读回旧值。
MimiClaw 通过 11 项适配后的主机用例与配置，以及正常和重试两组模拟写读。未连在线模型或上板。详情见[实测结果](compare.html#results)。

- Hax © 2026 Oleksandr Chekhovskyi · [MIT](hax/LICENSE)
- AgentC © 2026 agentc contributors · [MIT](agentc/LICENSE)
- MimiClaw © 2026 Ziboyan Wang · [MIT](mimiclaw/LICENSE)
- 版式参考 [ThreadX 单核源码阅读指南](https://osakakasugaayumu.github.io/threadx-core-g474re/)。
