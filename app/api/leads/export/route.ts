import { NextResponse } from "next/server";
import { getSessionUserId } from "@/lib/auth-session";
import { leadsToCsv } from "@/lib/csv";
import { getSearchForUser, getUserByClerkId } from "@/lib/data";
import { normalizeLead } from "@/lib/lead-insights";
import { exportSchema } from "@/lib/validators";
import type { Lead } from "@/types";

export async function GET(req: Request) {
  try {
    const clerkId = await getSessionUserId();
    if (!clerkId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const parsed = exportSchema.safeParse({
      searchId: searchParams.get("searchId"),
    });

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid search ID" }, { status: 400 });
    }

    const user = await getUserByClerkId(clerkId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const search = await getSearchForUser(user.id, parsed.data.searchId);
    if (!search) {
      return NextResponse.json({ error: "Search not found" }, { status: 404 });
    }

    const leads = (search.results as Lead[]).map((lead) => normalizeLead(lead));
    const csv = leadsToCsv(leads);
    const filename = `growthbeam-leads-${search.category}-${search.location}.csv`
      .replace(/[^a-z0-9.-]/gi, "_")
      .toLowerCase();

    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error("[export]", error);
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}
