import { connection } from "next/server";
import { NextResponse } from "next/server";
import { ETFS } from "@/constants/etfs";
import { fetchAllEtfQuotes } from "@/lib/quotes";

export async function GET() {
  await connection();

  try {
    const payload = await fetchAllEtfQuotes();
    const status = payload.failedTickers.length > 0 ? 502 : 200;

    return NextResponse.json(payload, {
      status,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch ETF quotes";
    return NextResponse.json(
      {
        prices: {},
        updatedAt: "",
        failedTickers: ETFS.map((etf) => etf.ticker),
        error: message,
      },
      {
        status: 502,
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      },
    );
  }
}
