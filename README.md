# Agent Harness 源码阅读指南

[打开在线指南](https://osakakasugaayumu.github.io/Harness/) · [Hax](https://osakakasugaayumu.github.io/Harness/hax.html) · [AgentC](https://osakakasugaayumu.github.io/Harness/agentc.html) · [对照调用链](https://osakakasugaayumu.github.io/Harness/compare.html)

从字节流、消息与工具契约开始，逐步读到主循环和运行时。下载本仓库后可直接打开
`index.html` 离线阅读。分层目录可检索文件、函数和主题，源码页可按原始行号跳转。

| 阅读副本 | 固定上游版本 | 文件数 | 核心有效行 | 含延伸与测试 |
| --- | --- | ---: | ---: | ---: |
| [Hax](./hax/) | [3934a1c](https://github.com/OleksandrChekhovskyi/hax/tree/3934a1c744c6a219dace95d3543be71fad3eca4d) | 33 | 1,789 | 7,486 |
| [AgentC](./agentc/) | [5329201](https://github.com/abird-ai/agentc/tree/53292014c08bd71a7f95104f79003dc0e7e015a5) | 43 | 4,875 | 19,376 |

两个目录独立从 001 编号。文件名加编号，内容保留本地原件。统计使用 cloc 2.06。
选内的直接 include 均指向更早编号，间接依赖、函数调用和选外头文件不在排序保证内。
此处为阅读选集，编译测试请使用完整上游工程。[原路径与依赖映射](sources.json)

## 来源与许可

- Hax © 2026 Oleksandr Chekhovskyi · [MIT](hax/LICENSE)
- AgentC © 2026 agentc contributors · [MIT](agentc/LICENSE)
- 阅读版式参考 [ThreadX 单核源码阅读指南](https://osakakasugaayumu.github.io/threadx-core-g474re/)。
