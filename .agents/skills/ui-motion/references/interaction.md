# 布局、数字、拖拽与缓动

以下片段按 React 项目举例，展示关键接口，参数是试调起点。先查项目的依赖版本和现有封装。原生页面可直接用 CSS、SVG 和 Web Animations API 实现简单效果。

## Motion

适合侧栏展开、筛选区折叠、选中标记换位。固定尺寸的按钮变色用 CSS 即可。React 包名为 `motion`，导入路径为 `motion/react`。

```tsx
import { MotionConfig, motion } from "motion/react"

const settle = { type: "spring" as const, stiffness: 360, damping: 34 }

function Workspace({ open }: { open: boolean }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ layout: settle }}>
      <div style={{ display: "flex" }}>
        <motion.aside layout style={{ width: open ? 280 : 72 }}>
          <motion.div layout="position">目录</motion.div>
        </motion.aside>
        <motion.main layout="position" style={{ flex: 1, minWidth: 0 }}>
          项目正文
        </motion.main>
      </div>
    </MotionConfig>
  )
}
```

- 用样式或类名决定终态，把 `layout` 给变宽的面板，把 `layout="position"` 给只需平移的相邻内容，避免字形被拉长。跨组件需要同步测量时用 `LayoutGroup`。导航选中底纹在不同位置之间移动可用共享 `layoutId`。
- 提高 stiffness 通常让响应更快，提高 damping 可抑制回弹。物理参数会覆盖 duration 和 bounce，按一种方式调参。减弱动态时检查残留的透明度和颜色动画。
- 在展开一半时立即收起，再用长标题复测。焦点应留在触发器，内容能正确换行，最终宽度准确。若面板盖住正文，在窄屏考虑抽屉模式并管理焦点。

[官方仓库](https://github.com/motiondivision/motion) · [布局](https://motion.dev/docs/react-layout-animations) · [弹簧](https://motion.dev/docs/react-transitions) · [减弱动态](https://motion.dev/docs/react-accessibility) · [MIT](https://github.com/motiondivision/motion/blob/main/LICENSE.md)。另行付费的 Motion+ 资源需单独核对。

## NumberFlow

适合仪表盘、金额、倒计时和已知进度。对每秒更新多次的实时数值，先合并显示更新或直接显示静态数字。不要让屏幕阅读器逐帧播报。

```tsx
import NumberFlow from "@number-flow/react"

function UploadProgress({ percent }: { percent: number }) {
  if (!Number.isFinite(percent)) return <span role="status">正在上传</span>
  const n = Math.max(0, Math.min(100, Math.round(percent)))
  return (
    <div role="progressbar" aria-label="上传进度"
         aria-valuemin={0} aria-valuemax={100} aria-valuenow={n}>
      <span aria-hidden="true" style={{ display: "inline-block", minWidth: "3ch",
        textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
        <NumberFlow value={n} respectMotionPreference />
      </span>
      <span aria-hidden="true">%</span>
    </div>
  )
}
```

若要加环，用同一个 `n` 驱动 SVG 圆的 `pathLength={100}`、`strokeDasharray={100}` 与 `strokeDashoffset={100 - n}`。把环标为装饰。只有总量已知才提供确定百分比，完成状态仍由实际任务决定。

**百分比只转换一次。** 给 68 可以用 `suffix="%"` 或像上例把单位放在固定列。使用本地化的 `format={{ style: "percent" }}` 时传 0.68，并去掉额外的百分号。用 9 → 10 → 100 → 0 和反向更新检验基线与环的同步。

[官方仓库](https://github.com/barvian/number-flow) · [文档](https://number-flow.barvian.me/) · [React 包与 MIT 声明](https://github.com/barvian/number-flow/blob/main/packages/react/package.json)

## dnd kit

适合用户需要改变优先级的队列或看板。短列表保留上下移按钮，让触摸、键盘和不便拖动的人都能完成任务。

**先认版本。** 已使用 `@dnd-kit/core`、`DndContext`、`@dnd-kit/sortable` 的项目沿用其 `active/over` 接口，处理无落点和取消。下例面向新版 `@dnd-kit/react` 与 `@dnd-kit/helpers`，展示单列排序的关键绑定。

```tsx
import { useState } from "react"
import { DragDropProvider } from "@dnd-kit/react"
import { useSortable } from "@dnd-kit/react/sortable"
import { move } from "@dnd-kit/helpers"

function Row({ id, index }: { id: string; index: number }) {
  const { ref, handleRef } = useSortable({ id, index })
  return <li ref={ref}>
    <button type="button" ref={handleRef} aria-label={`调整${id}的位置`}>⠿</button>
    {id}
  </li>
}

function Queue() {
  const [items, setItems] = useState(["封面", "正文", "附录"])
  return <DragDropProvider onDragEnd={event => {
    if (!event.canceled) setItems(prev => move(prev, event))
  }}>
    <ol>{items.map((id, index) => <Row key={id} id={id} index={index} />)}</ol>
  </DragDropProvider>
}
```

- 实际项目用稳定数据 ID 做 key，标题单独渲染。仅手柄限制触摸滚动，行内链接仍可点击。拖起后保持原有占位和可见落点，松手后更新数据顺序。
- 新版默认乐观排序时，source 和 target 可能指向同一项。需要自行计算时先用 `isSortable(source)` 检查，再读取 `initialIndex` 和 `index`。跨栏提前更新时，拖起前保存快照，取消或保存失败时恢复并提示。
- 验证首尾互换、Esc 取消、滚动、键盘和按钮排序。放下后焦点跟随原项目，读出「正文已移至第 1 项，共 3 项」。如果顺序要持久化，还要刷新验证。

[官方仓库](https://github.com/clauderic/dnd-kit) · [排序状态](https://dndkit.com/react/guides/sortable-state-management) · [手柄](https://dndkit.com/react/hooks/use-sortable) · [迁移](https://dndkit.com/react/guides/migration) · [MIT](https://github.com/clauderic/dnd-kit/blob/main/LICENSE)

## Bézier Easing

用曲线描述固定时间内的节奏。横轴是已用时间，纵轴是变化进度，两个控制点决定起步和收尾。对同一段位移先固定时长，再调控制点，最后微调总时长。

| 用途 | 建议起点 | 观察重点 |
|---|---|---|
| 点按后展开 | 200 ms · `cubic-bezier(.22, 1, .36, 1)` | 起步快，后半段轻落位 |
| 两个位置之间切换 | 280 ms · `cubic-bezier(.42, 0, .58, 1)` | 中段移动，首尾减速 |
| 匀速时间指示 | `linear` | 视觉进度与时钟一致 |

CSS 可以直接使用 `transition: transform 200ms cubic-bezier(.22, 1, .36, 1)`。Canvas 或需要用 JS 计算位置的项目可用以下写法，曲线只创建一次。

```js
import BezierEasing from "bezier-easing"

const ease = BezierEasing(0.22, 1, 0.36, 1)
function position(from, to, elapsedMs, durationMs, reduceMotion) {
  if (reduceMotion || durationMs <= 0) return to
  const t = Math.max(0, Math.min(1, elapsedMs / durationMs))
  return from + (to - from) * ease(t)
}
```

两个 x 坐标在 0 到 1 之间。y 可以越界，产生回拉或过冲，此时只用于允许越界的装饰或位移。校验起点、终点以及突然反向时是否跳变。不要把曲线插值作为任务真实进度写回数据。

[官方仓库与用法](https://github.com/gre/bezier-easing) · [实现与 MIT 声明](https://github.com/gre/bezier-easing/blob/master/src/index.js) · [CSS 缓动规范](https://www.w3.org/TR/css-easing-1/#cubic-bezier-easing-functions)

## 示例验证记录

三段 TSX 以 React 19.3.1、Motion 15.0.3、@number-flow/react 0.6.2、@dnd-kit/react 和 @dnd-kit/helpers 0.5.4 做过类型检查。采用 TypeScript 的 strict 与 bundler 模块解析。Motion 和 dnd kit 片段通过了 TypeScript 7.1.2 严格检查。

当时安装的 `number-flow@0.6.2` 在 `dist/lite.d.ts` 引用了未解析的 `./plugins`，TypeScript 5.9.3 与 7.1.2 均报告 TS7016。仅跳过第三方声明检查时，三段应用代码都通过。实际接入前应在目标项目中复核锁定版本与声明文件，保留项目原有检查策略。类型检查未覆盖真实框架的浏览器运行效果。
