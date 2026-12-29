# UI 动效选型 · 材质、控件、文字与反馈

按当前页面的交互目标选用。先检查已有组件、框架版本和设计规范。下文的 JSX 数值是调试起点，只有标明「默认」的值来自上游。采用第三方代码前，核对实际版本的许可，复制完整或实质部分时保留版权及许可声明。

## [Liquid Glass React](https://github.com/rdev/liquid-glass-react) · 悬浮工具条

适合在照片、地图等有纹理的底图上突出一小块操作区。密集表格、长正文和需要精确辨色的界面优先用纯色底。让透镜影响背景，保持前景文字和焦点轮廓清晰。

```tsx
import LiquidGlass from 'liquid-glass-react'

<LiquidGlass mode="standard" displacementScale={32} blurAmount={0.08} elasticity={0.1}>
  <button type="button" onClick={onReset}>地图复位</button>
</LiquidGlass>
```

- 先调 `displacementScale` 控制边缘折射，再用 `blurAmount` 压低背景细节。若指针移动时控件难以瞄准，调低 `elasticity`。当前实现渲染时读取 `navigator`，有服务端渲染的项目可在挂载后再启用材质，预留相同尺寸。
- **降级与手测**　上游说明 Safari、Firefox 可能看不到位移。用有足够遮盖力的底色和边框兜底。分别在明暗照片上滚动、用 Tab 聚焦、按 Enter，确认关闭滤镜后仍能辨认和操作按钮。

[参数与浏览器支持](https://github.com/rdev/liquid-glass-react#props) · [渲染实现](https://github.com/rdev/liquid-glass-react/blob/master/src/index.tsx) · [MIT 许可](https://github.com/rdev/liquid-glass-react/blob/master/LICENSE)

## [Animate UI](https://github.com/imskyleen/animate-ui) · 设置开关与提交按钮

即时生效的二态设置适合开关。需要确认或执行一次的操作用按钮。以下按 v2 的 React 接口，接入前核对 [同伴依赖](https://github.com/imskyleen/animate-ui/blob/main/packages/react/package.json)，避免混用 v1 复制式组件的导入路径。

1. 从 `@animate-ui/react/primitives/radix-ui` 导入 `Switch`。为 `Switch.Root` 绑定标签、`checked` 和 `onCheckedChange`，用项目样式定义 `Switch.Thumb` 的两个停靠位置。只让滑块伸缩、滑动，轨道保持原位。滑块的默认弹簧为 `stiffness: 300`、`damping: 25`，移除滑块上重复的 CSS 位移过渡。
2. `Button` 的 `tapScale` 默认为 `0.97`。等待和结果反馈需另行组合。按下后进入 `loading` 并阻止重复提交，按真实请求结果进入 `success` 或 `error`。为图标预留等宽居中位置，用可读文字报告结果，失败时允许重试。
3. **降级与手测**　减少动态时直接切换状态。用空格键连续切换开关，再模拟慢请求、双击和失败。确认最终状态与数据一致，只发起一次提交，焦点可见，错误信息可读。

[Switch 文档](https://github.com/imskyleen/animate-ui/blob/main/apps/v2/content/docs/primitives/radix-ui/switch.mdx) · [Button 文档](https://github.com/imskyleen/animate-ui/blob/main/apps/v2/content/docs/primitives/animate-ui/button.mdx) · [状态按钮组合示例](https://github.com/imskyleen/animate-ui/blob/main/skills/animate-ui/references/interactions/status-button.md)

[MIT + Commons Clause](https://github.com/imskyleen/animate-ui/blob/main/LICENSE.md) 允许集成到个人或商业产品中，禁止单独或打包出售、再分发原样组件。

## [React Bits](https://github.com/DavidHDev/react-bits) · 首屏短标题与背景

适合首次展示品牌主张。高频操作页、长文和每次输入都会刷新的区域保持静态。先独立完成标题，再判断是否还需要背景动效。

```tsx
<SplitText tag="h1" text="探索城市步道" splitType="chars" delay={32} duration={0.36} loop={false} />
```

- `SplitText` 依赖 `gsap` 与 `@gsap/react`。逐字间隔 `delay` 用毫秒，单字时长 `duration` 用秒。上例 6 个字从首字开始到末字完成约 520 毫秒。文案变长时改为按行入场或整句淡入。
- 可选背景 `Aurora` 依赖 WebGL 2。先试 `speed={0.3}`、`amplitude={0.5}`、`mouseInteraction={false}`。将装饰层设为 `aria-hidden` 且不接收指针事件。持续运动的背景提供暂停方式。
- **降级与手测**　减少动态或低性能设备直接显示完整标题与静态渐变。禁用 WebGL、延迟加载字体、缩至窄屏，确认文字始终可读、换行不裁切，读屏只读一次完整标题。

[SplitText 实现](https://github.com/DavidHDev/react-bits/blob/main/src/content/TextAnimations/SplitText/SplitText.jsx) · [Aurora 实现](https://github.com/DavidHDev/react-bits/blob/main/src/content/Backgrounds/Aurora/Aurora.jsx)

[MIT + Commons Clause](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) 允许用于个人或商业产品，禁止出售、转授权或再分发组件本身，包含打包和移植版本。工具、声音与导出物另有限制。

## [Magic UI](https://github.com/magicuidesign/magicui) · 复制反馈与进度环

复制链接适合在触发处反馈结果。已知总量的任务适合进度环。耗时未知时显示「处理中」，避免虚构百分比。

- **复制**　文档站的 `CopyButton` 是站内示例。用原生按钮触发，在安全上下文中检查 `navigator.clipboard?.writeText`，等待 `await navigator.clipboard.writeText(text)` 成功后再切换为勾和「已复制」。约 2 秒后复位，再次操作或卸载时清理旧计时器。权限被拒或 API 不可用时保留可选文本并提示手动复制。
- **进度**　注册表组件 `@magicui/animated-circular-progress-bar` 提供 `AnimatedCircularProgressBar`。传入 `gaugePrimaryColor`、`gaugeSecondaryColor` 以及 `min`、`max`、`value`。校验 `max > min` 并限制值域。环和中心数字共用同一进度值，接入滚动数字时替换原有数字。为进度容器补充可访问名称、`role="progressbar"`、`aria-valuemin`、`aria-valuemax` 和 `aria-valuenow`。
- **降级与手测**　减少动态时直接更新图标、文字与数值。拒绝剪贴板权限后不应显示成功。测试连续复制、任务中断、0% 与 100%，检查旧反馈不会提前清除新结果，读屏能获取实际进度。

[复制按钮示例](https://github.com/magicuidesign/magicui/blob/main/apps/www/components/copy-button.tsx) · [进度环文档](https://magicui.design/docs/components/animated-circular-progress-bar) · [公开仓库 MIT 许可](https://github.com/magicuidesign/magicui/blob/main/LICENSE.md)
