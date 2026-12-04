# 控制方记录

本文件与总包只供控制方使用。隔离执行者只收自己条件的快照，评委只收匿名 diff 和产物。实验包完整 Git 历史只包含合成共同基线 96d205edcb647f634a1edff76f571e4d633213f5 和三份同父提交。可用 git bundle verify 核对完整性。交付整个包给执行者会暴露其他组。

| 条件 | 取用的本地 ref | 项目原有 → 候选文本字节 |
| --- | --- | ---: |
| A | sample-98e10d97ac6d555b | 0 → 717 |
| B | sample-1913560dda34413c | 0 → 283 |
| C | sample-cdca68b804e5fcf5 | 0 → 93 |

以下分类以每行指令或说明为单位。标题和空行计入字节，不承载规则。

| 文件和条件 | 条目 | 分类 |
| --- | --- | --- |
| AGENTS.md · C | 限制修改范围 | 需判断 |
| AGENTS.md · C | 运行 pnpm test | 可机械强制 |
| AGENTS.md · A/B | 保留界面文案语言 | 需判断 |
| AGENTS.md · A/B | 保留导航及链接目标，除非任务要求变更 | 需判断 |
| AGENTS.md · A/B | 有合适仓库素材时优先复用 | 需判断 |
| AGENTS.md · A/B | 以 pnpm test 检查生产构建 | 可机械强制 |
| AGENTS.md · A | 主题修改时查阅领域说明 | 需判断 |
| docs/homepage-maintenance.md · A | 首页和自定义 Vue 主题位置 | 复述代码 |
| docs/homepage-maintenance.md · A | public 下文件从站点根路径提供 | 可机械强制 |
| docs/homepage-maintenance.md · A | 从生产 HTML 检查本地素材路径 | 可机械强制 |
| docs/homepage-maintenance.md · A | 图片链接命名和窄屏检查 | 可机械强制 |
| docs/homepage-maintenance.md · A | 小改动避免添加依赖 | 需判断 |

以下为随机执行顺序和预留证据清单。全部因隔离与独立评委证据不足未启动。破折号表示缺项。

| 编号 | 条件 | 真实读文件 | 自动注入文本 | diff/产物 | 探针 | 评委 |
| --- | --- | --- | --- | --- | --- | --- |
| 634bc3d137 | B | — | — | — | — | — |
| 6ab8ba3649 | C | — | — | — | — | — |
| 1f88f2478d | B | — | — | — | — | — |
| cf1be6c781 | A | — | — | — | — | — |
| e3b2f376d7 | A | — | — | — | — | — |
| 3c80866ebe | A | — | — | — | — | — |
| 6be09fb36b | B | — | — | — | — | — |
| e909d6a222 | C | — | — | — | — | — |
| ac9ec4178e | C | — | — | — | — | — |
