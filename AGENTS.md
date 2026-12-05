<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## 專案慣例總覽

### 技術棧

- Next.js 16（App Router、SSR）＋ React 19 ＋ TypeScript ＋ Tailwind CSS 4。
- 部署走 Cloudflare Workers（OpenNext）；`pnpm` 為套件管理器。
- 即時報價由 server route handler `GET /api/quotes` 取得，不依賴瀏覽器 CORS 代理。

### 程式分層

- `src/components/atoms`：無商業邏輯的基礎元件。
- `src/components/molecules`：由 atoms 組成的複合元件。
- `src/components/organisms`：完整功能區塊。
- `src/components/templates`：頁面狀態協調與互動。
- `src/lib`：計算、格式化、報價等純函式；商業邏輯放這裡，不要塞進元件。
- `src/constants`、`src/types`：集中管理常數與型別。

新增 UI 前先找可重用的既有元件（`Card`、`Badge`、`StatMetricBox` 等），避免另開一套樣式。

### 顯示格式化

- 所有金額、整數、百分比、時間格式一律使用 `src/lib/formatters.ts`。
- Divisor（鎖定倍數／即時市價）顯示使用 `formatDivisor`、`formatDivisorDisplay` 與 `DIVISOR_MODE_META`。
- 不要在元件內重複寫 `🔒`／`🌐`、`鎖定`／`市價` 或 `$xx.toFixed(2)` 之類的邏輯；需要新格式時先擴充 formatters。
- 兩種資料模式：`locked` 使用 `lockedMultiplier`；`realtime` 使用即時市價。`EtfCalculationResult.divisor` 已依模式解析完成，可直接使用。

### 開發與驗證

- `pnpm dev`：本機開發；`pnpm lint`：ESLint。
- 提交前至少執行 `npx tsc --noEmit` 與相關檔案的 `npx eslint`。

### Git 工作流程

- 從最新的 `main` 開新分支，命名如 `refactor/...`、`feat/...`、`fix/...`。
- Commit 訊息使用 Conventional Commits，scope 依區塊命名（例如 `ui`、`cloudflare`、`branding`）。
- 完成後 `git push -u origin <branch>`；不要 force push `main`。
- 保留本檔由 Next.js CLI 自動產生的 `nextjs-agent-rules` 與 `nextjs-agent-upgrade` 區塊。
