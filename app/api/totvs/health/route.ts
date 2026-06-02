import { NextResponse } from "next/server";
import { health } from "@/lib/totvs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const info = await health();
    return NextResponse.json({ ok: true, source: "api", ...info });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, source: "api", error: String(e?.message ?? e) },
      { status: 200 }
    );
  }
}
