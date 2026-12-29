# UI 动效设计手册

从 [@halfxai 的 12 秒 UI 动效演示](https://x.com/halfxai/status/2137719526162858209) 提炼的中文设计指南、Codex 技能和离线实验页。适合在做页面前选方案、开发时查用法、交付前检查交互细节。

## 下次设计时怎么用

在这个仓库里打开 Codex 做 UI 任务时，[AGENTS.md](AGENTS.md) 会引导它先读 [ui-motion 技能](.agents/skills/ui-motion/SKILL.md)。也可以直接这样提需求。

> 用 $ui-motion 优化上传页面。进度变化时固定百分号的位置，上传失败时保留文件名并允许重试。沿用现有设计系统，验证手机宽度和减少动态效果。

在其他项目里，复制整个 [ui-motion 目录](.agents/skills/ui-motion) 到目标仓库的 `.agents/skills/ui-motion/`。如果只想临时用一次，可以把这个仓库链接和具体页面需求一起发给能读取它的助手。技能的适用范围取决于当前项目和工具能否读取这些文件。

## 想做哪一种效果

| 需求 | 参考库 | 先确认的细节 |
|---|---|---|
| 玻璃浮层 | [Liquid Glass React](https://github.com/rdev/liquid-glass-react) | 关闭折射后文字仍然清楚 |
| 面板伸缩 | [Motion](https://github.com/motiondivision/motion) | 邻项一起让位，字形不变形 |
| 数字滚动 | [NumberFlow](https://github.com/barvian/number-flow) | 9% 到 100% 时单位不跳动 |
| 拖拽排序 | [dnd kit](https://github.com/clauderic/dnd-kit) | 松手前能预判落点，能取消，也能用键盘 |
| 开关与按钮 | [Animate UI](https://github.com/imskyleen/animate-ui) | 开关有明确终态，异步操作能处理失败 |
| 标题与背景 | [React Bits](https://github.com/DavidHDev/react-bits) | 标题只入场一次，背景不影响阅读 |
| 复制与进度 | [Magic UI](https://github.com/magicuidesign/magicui) | 写入剪贴板成功才显示完成 |
| 自定义缓动 | [Bézier Easing](https://github.com/gre/bezier-easing) | 相同位移下比较曲线，再微调时长 |

- [原视频拆解与手测清单](.agents/skills/ui-motion/references/review.md) 按时间标出动作，并演示怎样把「高级一点」改成具体需求。
- [布局、数字、拖拽与缓动](.agents/skills/ui-motion/references/interaction.md) 收录 React 片段、依赖版本和 TypeScript 检查记录。
- [材质、控件、标题与反馈](.agents/skills/ui-motion/references/components.md) 收录组件入口、降级方式、授权边界和测试场景。

## 离线动效实验室

下载 [motion-lab.html](.agents/skills/ui-motion/assets/motion-lab.html) 后用浏览器打开，无需构建或安装依赖。可以移动山景镜片、重播标题、调整进度、拖动镜头排序。展开列表可观察面板如何让位。勾选「减少动态」可比较静态效果。

在曲线面板上拖动橙点，或输入两组坐标。调好时长后点「复制 CSS」，把变量放进项目样式表。浏览器限制本地剪贴板时可以手动复制。下面是应用变量的例子。

```css
.panel {
  transition: transform var(--duration, 240ms) var(--ease, ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .panel { transition: none; }
}
```

实验页以原生 HTML、SVG、CSS 和 JavaScript 独立实现。镜片用局部放大模拟，曲线面板将坐标限定在 0 到 1，便于预览不越界的变化。要用真实的框架组件，请按对应指南选型。

## 来源与使用范围

正文与视频来自上方原帖，库用法和许可链接见各篇指南。动效参数和验收建议供项目试调。仓库没有收录原视频或第三方组件源码。使用 [Animate UI](https://github.com/imskyleen/animate-ui/blob/main/LICENSE.md) 和 [React Bits](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) 时尤其要留意再分发限制。
