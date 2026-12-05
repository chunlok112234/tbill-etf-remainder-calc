# 美債 ETF 整股餘數計算與比較器

[English Version](./README.en.md)

一個以 **Next.js (App Router + SSR)**、**TypeScript** 與 **Tailwind CSS** 重建的美國國債 ETF 整股資金配置工具。透過計算輸入美金總金額後的可買整股股數、剩餘零錢（餘數）與資金利用率，協助快速選出剩餘零錢最少、資金使用率最高的標的。

---

## 功能特色

- **Server-Side Rendering (SSR)**：頁面於伺服器端完成初始計算與 HTML 輸出，並透過 URL 查詢參數（`?amount=10000&mode=locked&sort=remainder`）同步狀態，重新整理或分享連結即可直接由伺服器渲染對應結果。
- **雙模式數據來源**：
  - **🔒 鎖定倍數模式**：使用嚴格鎖定的預設倍數進行整數倍數對比（`VBIL $76`、`TBIL $51`、`SHV $111`、`BIL $92`、`SGOV $101`）。
  - **🌐 即時抓價模式**：透過 Next.js Server Route Handler（`GET /api/quotes`）直接由後端伺服器向公開市場資料源抓取 5 檔 ETF 最新市價，免除瀏覽器 CORS 代理依賴與跨網域限制。
- **自動排名與結論推薦**：
  - 自動找出最少餘數標的（支援並列第一顯示）。
  - 即時計算整股股數、總動用金額、剩餘餘數與資金利用率進度條。
- **多種檢視與排序**：支援「按餘數由少到多排序」與「按預設順序」，同時提供響應式比較卡片與桌面版完整數據總覽表。
- **原子化組件架構 (Atomic Design)**：將 UI 與商業邏輯分層拆解為 `atoms`、`molecules`、`organisms`、`templates` 與 `lib` 純函式模組，便於維護與擴充。

---

## 支援的 ETF 標的

| 代號 | 名稱 | 債券年期 | 屬性 | 鎖定基數 |
| --- | --- | --- | --- | --- |
| **VBIL** | Vanguard 0-3 個月國庫券 | 0–3 個月 | 超短債（近似現金） | `$76` |
| **TBIL** | US Treasury 3 個月期國庫券 | 3 個月 | 超短債（近似現金） | `$51` |
| **SHV** | iShares 0-1 年期美國國債 | 0–1 年期 | 超短債（近似現金） | `$111` |
| **BIL** | SPDR 1-3 個月國庫券 | 1–3 個月 | 超短債（近似現金） | `$92` |
| **SGOV** | iShares 0-3 個月美國國債 | 0–3 個月 | 超短債（近似現金） | `$101` |

---

## 專案目錄結構

```text
src/
├── app/
│   ├── api/
│   │   └── quotes/
│   │       └── route.ts             # Server-side 即時報價 API Route Handler
│   ├── globals.css                  # Tailwind CSS 與數字輸入框樣式
│   ├── layout.tsx                   # 根佈局與字體設定 (Inter + Noto Sans TC)
│   └── page.tsx                     # SSR 入口頁面 (支援 searchParams 與 Suspense)
├── components/
│   ├── atoms/                       # 基礎原子組件
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── CurrencyInput.tsx
│   │   ├── Icon.tsx
│   │   └── ProgressBar.tsx
│   ├── molecules/                   # 複合分子組件
│   │   ├── ModeSwitcher.tsx
│   │   ├── QuickAmountButtons.tsx
│   │   ├── ReadonlyDivisorBadge.tsx
│   │   ├── RealtimeStatusBar.tsx
│   │   ├── SortToggle.tsx
│   │   └── StatMetricBox.tsx
│   ├── organisms/                   # 完整功能區塊組織組件
│   │   ├── AmountInputCard.tsx
│   │   ├── AppHeader.tsx
│   │   ├── BestConclusionBanner.tsx
│   │   ├── DataSourceCard.tsx
│   │   ├── DisclaimerFooter.tsx
│   │   ├── EtfComparisonTable.tsx
│   │   ├── EtfResultCard.tsx
│   │   └── EtfResultsGrid.tsx
│   └── templates/                   # 頁面模板與互動狀態協調
│       └── EtfCalculatorTemplate.tsx
├── constants/
│   └── etfs.ts                      # 由 JSON 載入 ETF 清單，並定義快捷金額與預設參數
├── data/
│   └── etfs.json                    # ETF 標的資料（代號、名稱、年期、鎖定倍數）
├── lib/
│   ├── calculator.ts                # 整股計算、排名與推薦結論純函式
│   ├── formatters.ts                # 貨幣、單價、百分比與時間格式化工具
│   └── quotes.ts                    # 伺服器端 Yahoo Finance 報價抓取邏輯
└── types/
    └── etf.ts                       # TypeScript 型別定義
```

---

## 計算公式

$$\text{可買整股數} = \left\lfloor \frac{\text{投入總金額}}{\text{鎖定基數或即時市價}} \right\rfloor$$

$$\text{剩餘餘數} = \text{投入總金額} - (\text{可買整股數} \times \text{鎖定基數或即時市價})$$

$$\text{資金利用率} = \frac{\text{總動用金額}}{\text{投入總金額}} \times 100\%$$

---

## 本地開發與執行

### 環境需求

- Node.js `>= 20`（建議 22 或 24）
- `pnpm`

### 安裝與啟動

```bash
# 安裝相依套件
pnpm install

# 啟動開發伺服器 (http://localhost:3000)
pnpm run dev

# 執行 ESLint 檢查
pnpm run lint

# 執行生產環境建置（產生 Cloudflare Workers 的 OpenNext 打包）
pnpm run build

# 只編譯 Next.js（open-next.config.ts 會呼叫此指令）
pnpm run build:next

# 啟動生產環境 SSR 伺服器
pnpm run start
```

---

## API 端點說明

### `GET /api/quotes`

由 Next.js 伺服器端平行請求 5 檔 ETF 最新報價並回傳 JSON（標頭設有 `Cache-Control: no-store`）。

**成功回應範例 (`200 OK`)**：

```json
{
  "prices": {
    "VBIL": 75.58,
    "TBIL": 50.94,
    "SHV": 110.42,
    "BIL": 91.63,
    "SGOV": 100.51
  },
  "updatedAt": "14:30:12",
  "failedTickers": []
}
```
