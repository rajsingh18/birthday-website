import { NextResponse } from "next/server";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

export async function POST(request: Request) {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_ADMIN_EMAIL) {
    return NextResponse.json(
      { error: "Admin authentication is not configured on the server." },
      { status: 503 }
    );
  }

  let body: { adminId?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const adminId = typeof body.adminId === "string" ? body.adminId.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (adminId !== "admin" || !password) {
    return NextResponse.json(
      { error: "Invalid Admin ID or password." },
      { status: 401 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: process.env.SUPABASE_ADMIN_EMAIL,
      password,
    });

    if (error || !data.session) {
      return NextResponse.json(
        { error: "Invalid Admin ID or password." },
        { status: 401 }
      );
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set("sb_admin_token", data.session.access_token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: data.session.expires_in || 3600,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Authentication service unavailable." },
      { status: 500 }
    );
  }
}
