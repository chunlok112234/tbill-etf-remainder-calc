# US Treasury ETF Whole-Share Remainder Calculator & Comparator

[繁體中文版](./README.md)

A **Next.js (App Router + SSR)**, **TypeScript**, and **Tailwind CSS** web application for planning whole-share US Treasury ETF allocations. Given a USD investment amount, it calculates whole shares purchasable, leftover cash (remainder), and capital utilization across five Treasury ETFs, automatically highlighting the option with the smallest cash remainder.

---

## Features

- **Server-Side Rendering (SSR)**: Initial calculations and HTML are rendered on the server. URL query parameters (`?amount=10000&mode=locked&sort=remainder`) stay synchronized with the UI so page reloads and shared links are directly server-rendered with the requested state.
- **Dual Price Source Modes**:
  - **🔒 Locked Multiplier Mode**: Compares against fixed integer reference divisors (`VBIL $76`, `TBIL $51`, `SHV $111`, `BIL $92`, `SGOV $101`).
  - **🌐 Real-Time Quote Mode**: Uses a Next.js server-side Route Handler (`GET /api/quotes`) to fetch live ETF market prices directly from the backend, eliminating browser CORS proxy hacks.
- **Automatic Ranking & Winner Summary**:
  - Identifies the ETF(s) with the lowest remainder, including tie-handling.
  - Displays purchasable shares, capital deployed, remainder in USD, and utilization progress bars.
- **Flexible Sorting & Views**: Toggle between sorting by lowest remainder or default order, presented across both responsive comparison cards and a full desktop summary table.
- **Atomic Component Architecture**: Strictly separated into `atoms`, `molecules`, `organisms`, `templates`, and pure domain modules under `lib/` for maintainability and testability.

---

## Supported ETFs

| Ticker | Name | Maturity | Category | Locked Multiplier |
| --- | --- | --- | --- | --- |
| **VBIL** | Vanguard 0-3 Month Treasury Bill ETF | 0–3 Months | Ultra-short (cash-like) | `$76` |
| **TBIL** | US Treasury 3 Month Bill ETF | 3 Months | Ultra-short (cash-like) | `$51` |
| **SHV** | iShares Short Treasury Bond ETF | 0–1 Year | Ultra-short (cash-like) | `$111` |
| **BIL** | SPDR Bloomberg 1-3 Month T-Bill ETF | 1–3 Months | Ultra-short (cash-like) | `$92` |
| **SGOV** | iShares 0-3 Month Treasury Bond ETF | 0–3 Months | Ultra-short (cash-like) | `$101` |

---

## Project Structure

```text
src/
├── app/
│   ├── api/
│   │   └── quotes/
│   │       └── route.ts             # Server-side live quote API Route Handler
│   ├── globals.css                  # Tailwind CSS setup and input spinner rules
│   ├── layout.tsx                   # Root layout & Google Fonts (Inter + Noto Sans TC)
│   └── page.tsx                     # SSR entry page (searchParams + Suspense boundary)
├── components/
│   ├── atoms/                       # Base UI primitives
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── CurrencyInput.tsx
│   │   ├── Icon.tsx
│   │   └── ProgressBar.tsx
│   ├── molecules/                   # Composed UI controls
│   │   ├── ModeSwitcher.tsx
│   │   ├── QuickAmountButtons.tsx
│   │   ├── ReadonlyDivisorBadge.tsx
│   │   ├── RealtimeStatusBar.tsx
│   │   ├── SortToggle.tsx
│   │   └── StatMetricBox.tsx
│   ├── organisms/                   # Domain-level UI sections
│   │   ├── AmountInputCard.tsx
│   │   ├── AppHeader.tsx
│   │   ├── BestConclusionBanner.tsx
│   │   ├── DataSourceCard.tsx
│   │   ├── DisclaimerFooter.tsx
│   │   ├── EtfComparisonTable.tsx
│   │   ├── EtfResultCard.tsx
│   │   └── EtfResultsGrid.tsx
│   └── templates/                   # Page layout & client state coordination
│       └── EtfCalculatorTemplate.tsx
├── constants/
│   └── etfs.ts                      # Loads ETF list from JSON; quick presets and defaults
├── data/
│   └── etfs.json                    # ETF definitions (ticker, name, maturity, locked multiplier)
├── lib/
│   ├── calculator.ts                # Pure allocation, ranking, and summary logic
│   ├── formatters.ts                # USD, divisor, percentage, and time formatters
│   └── quotes.ts                    # Server-side Yahoo Finance quote fetcher
└── types/
    └── etf.ts                       # Shared TypeScript interfaces and types
```

---

## Calculation Formulas

$$\text{Shares} = \left\lfloor \frac{\text{Total Amount}}{\text{Divisor (Locked or Live Price)}} \right\rfloor$$

$$\text{Remainder} = \text{Total Amount} - (\text{Shares} \times \text{Divisor})$$

$$\text{Capital Utilization} = \frac{\text{Deployed Amount}}{\text{Total Amount}} \times 100\%$$

---

## Getting Started

### Prerequisites

- Node.js `>= 20` (Node 22 or 24 recommended)
- `pnpm`

### Installation & Commands

```bash
# Install dependencies
pnpm install

# Start development server (http://localhost:3000)
pnpm run dev

# Run ESLint
pnpm run lint

# Build production SSR bundle
pnpm run build

# Start production SSR server
pnpm run start
```

---

## API Reference

### `GET /api/quotes`

Fetches live quotes for all five ETFs in parallel on the server and returns JSON with `Cache-Control: no-store`.

**Example Response (`200 OK`)**:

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
