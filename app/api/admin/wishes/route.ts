import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 503 }
    );
  }

  const cookieStore = await cookies();
  const token = cookieStore.get("sb_admin_token")?.value;

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const supabase = getSupabaseClient(token);
    const { data: userData, error: userError } = await supabase.auth.getUser(token);

    if (userError || !userData.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (
      process.env.SUPABASE_ADMIN_EMAIL &&
      userData.user.email !== process.env.SUPABASE_ADMIN_EMAIL
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { data: wishes, error } = await supabase
      .from("birthday_wishes")
      .select("id, name, message, created_at, heart_count")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json(
        { error: "Failed to load birthday wishes." },
        { status: 500 }
      );
    }

    const rows = wishes || [];
    const totalWishes = rows.length;
    const totalHeartClicks = rows.reduce(
      (sum, row) => sum + (Number(row.heart_count) || 0),
      0
    );
    const uniqueContributors = new Set(
      rows.map((row) => row.name.trim().toLowerCase())
    ).size;
    const latestWishAt = rows[0]?.created_at ?? null;

    return NextResponse.json({
      wishes: rows,
      stats: {
        totalWishes,
        totalHeartClicks,
        uniqueContributors,
        latestWishAt,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to verify admin session." },
      { status: 500 }
    );
  }
}
