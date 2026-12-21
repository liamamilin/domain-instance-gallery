# 界面与交互图鉴 v6.0 — 领域确界与覆盖契约

当前版本收录 160 条实时样本，每个维度 16 条，每个维度下设两个各含 8 条样本的分支。14 套预设均填满十维槽位，可复制包含调用指令、护栏和参数的总控 Prompt，或导出 JSON。组合器检查 17 条跨维度冲突规则。

| 维度 ID | 当前覆盖范围 |
|---|---|
| `style` | 界面视觉范式 |
| `layout` | 页面骨架与空间布局 |
| `navigation` | 导航与信息架构 |
| `component` | 核心交互组件 |
| `interaction` | 交互模式与状态反馈 |
| `agentic-collab` | AI 协同与多人协作 |
| `input-media-a11y` | 复杂输入、媒体与无障碍 |
| `resilience-edge` | 异常、边界与韧性状态 |
| `growth-lifecycle` | 商业化与生命周期流 |
| `motion-choreography` | UI 动效与过渡编排 |

分支及样本 ID 以[机器可读覆盖契约](../galleries/ui-and-interaction/contract.json)为准。

## v2.0–v3.0 建设记录

## 一、领域定位与边界

- **核心对象**：面向 AI 前端生成（v0 / Cursor / Claude / Gemini）与产品交互设计的可感知、可点击体验、可对照、可组合、可调用的界面视觉范式、页面骨架、导航架构、核心组件与微交互反馈原型。
- **核心生产场景**：
  1. 向 AI 精准描述前端界面风格、页面布局骨架、导航信息架构与组件交互细节，消除“做得现代一点/高级一点”的模糊表达；
  2. 通过「浅色/暗色预览切换」与「交互热区标注层」，在卡片内直接体验组件状态与微交互质感；
  3. 通过「五维界面配方组合器」（视觉范式 × 页面骨架 × 导航架构 × 核心组件 × 交互反馈）一键排查冲突并生成结构化前端总控 Prompt。
- **明确排除项**：
  - React / Vue / Tailwind 等具体前端框架的语法教程或源码库手册；
  - 原子级基础表单元素手册（单个 Checkbox / Radio / Switch 皮肤大全）；
  - 完整垂直数字产品形态（如模拟器、数据看板、编辑器整站，归入模块 07「数字产品形态」）；
  - 纯平面视觉艺术流派与色彩学基础理论（已归入模块 01「视觉美学」）。

## 二、五大正交界面与交互本体（60 条规范实例）

| 序号 | 维度 ID | 维度名称 | 本体类型 (`entity_type`) | 子分支与数量 |
|---|---|---|---|---|
| 01 | `style` | 界面视觉范式 | `ui_style` | 经典系统范式（6）+ 材质与表现范式（6）= **12** |
| 02 | `layout` | 页面骨架与空间布局 | `page_layout` | 应用工作台骨架（6）+ 内容与展示布局（6）= **12** |
| 03 | `navigation` | 导航与信息架构 | `navigation_pattern` | 全局定位与切换（6）+ 局部定位与进度（6）= **12** |
| 04 | `component` | 核心交互组件 | `core_component` | 浮层与选择组件（6）+ 数据与操作组件（6）= **12** |
| 05 | `interaction` | 交互模式与状态反馈 | `interaction_feedback` | 加载与系统反馈（6）+ 直接操控与 AI 交互（6）= **12** |

## 三、关系图谱规范（非演化模型）

界面与交互原型属于空间结构与人机反馈范式，**禁用** `evolves_from` / `influences` 历史谱系边，仅保留：
- `contrasts_with`：100% 双向对称易混项对照（全库每条实例 ≥ 2 条对称对照），明确指出易混原因与核心辨别焦点；
- `pairs_with`：跨维度推荐配套组合（每条 3 项），驱动五维界面配方组合器。

## 四、实景样本与校验边界

- **100% 代码原生可交互微界面样本**：v2.0 的 60 条实例均采用纯 HTML/CSS 原生微界面渲染，支持卡片内直接悬停/切换预览、全局浅色/暗色画布切换、交互热区与尺寸标注透视层、并列对比及离线 `file://` 直接打开。
- **诚实验证边界**：自动化校验仅确认数据结构、ID 唯一性、受控切面、双向对照对称性、资产清单与渲染器映射完整，不代表具体产品在真实业务数据、无障碍（WCAG）或极端分辨率下的可用性已通过人工实测验收。


## v3.0 全面补强记录（60 → 80 规范条目）
- **新增 20 项高频经典界面与交互模式**（每维度 +4、每分支 +2，全 10 个子分支均衡为 8 项）：
  - `style`：`ui-style-m3-expressive`、`ui-style-high-contrast-a11y`、`ui-style-liquid-glass`、`ui-style-spatial-layered`
  - `layout`：`ui-layout-mobile-app-shell`、`ui-layout-settings-split`、`ui-layout-dashboard-grid`、`ui-layout-pricing-tiers`
  - `navigation`：`ui-nav-fab-speed-dial`、`ui-nav-tree-explorer`、`ui-nav-infinite-scroll`、`ui-nav-floating-dock`
  - `component`：`ui-comp-date-range-picker`、`ui-comp-token-tag-input`、`ui-comp-bulk-action-bar`、`ui-comp-ai-prompt-bar`
  - `interaction`：`ui-inter-offline-sync-banner`、`ui-inter-coachmark-tour`、`ui-inter-ai-citation-trust`、`ui-inter-inline-ghost-diff`
- **图谱与交互体验补强**：新增 38 组严格对称双向对照、清零全部 `pairs_with` 零入度孤立项、修复暗色预览模式下非锁定样本内联浅色穿透，并扩展五维界面系统组合器至 9 套预设（0 冲突）与 9 条架构冲突规则。
