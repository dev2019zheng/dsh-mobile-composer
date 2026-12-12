# dsh-mobile-composer

DSH Web 插件：让输入框在手机上不再挤成一团。

## 解决什么

DSH 的输入框底栏（`InputBar` 的 `.tools`）是 `display:flex; gap:12px`，没有换行规则。
桌面宽度够用；到 390px 的手机上，命令、附件、AgentTeams、PUA、回退等触发器会互相挤压、文字被裁。

这个插件只做一件事：在 `max-width: 767px` 或 `pointer: coarse` 时

- 让触发器行 `flex-wrap: wrap`，按 6px 行距换行；
- 触发器与右侧按钮区 `gap` 收到 6px；
- 输入框行左右内边距收到 6px；
- `composer dock` 改为左对齐换行，避免药丸与统计文字抢宽度。

作用域限定在 `[data-conversation-region="composer"]` 内，选择器用 CSS-module 后缀
（`[class*="_tools"]`）而非哈希前缀，宿主改版后仍能命中。

## 安装

```bash
dsh plugin install /path/to/dsh-mobile-composer
```

或作为 bundle 加进 profile。装完刷新页面。

## 许可

MIT © 2026 zhengyh
