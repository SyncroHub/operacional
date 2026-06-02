import { NextRequest, NextResponse } from "next/server";
import { getDuplicatas, paginate, TotvsAuthError } from "@/lib/totvs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const page = Number(sp.get("page") ?? "1");
  const size = Number(sp.get("size") ?? "50");
  try {
    const items = await getDuplicatas({
      supplierCode: sp.get("supplier_code") ?? undefined,
    });
    return NextResponse.json(paginate(items, page, size));
  } catch (e: any) {
    const status = e instanceof TotvsAuthError ? 502 : 500;
    return NextResponse.json({ error: String(e?.message ?? e) }, { status });
  }
}
