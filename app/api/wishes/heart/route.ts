import { NextResponse } from "next/server";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Storage is not configured." },
      { status: 503 }
    );
  }

  let body: { wishId?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const wishId = typeof body.wishId === "string" ? body.wishId.trim() : "";
  if (!UUID_REGEX.test(wishId)) {
    return NextResponse.json({ error: "Invalid wish identifier." }, { status: 400 });
  }

  try {
    const supabase = getSupabaseClient();
    const { error } = await supabase.rpc("increment_wish_heart", {
      p_wish_id: wishId,
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to record heart reaction." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error recording heart reaction." },
      { status: 500 }
    );
  }
}
