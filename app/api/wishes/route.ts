import { NextResponse } from "next/server";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

function sanitizeInput(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Storage is not configured yet. Please set up Supabase in .env.local." },
      { status: 503 }
    );
  }

  let body: { name?: unknown; message?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const name = sanitizeInput(body.name);
  const message = sanitizeInput(body.message);

  if (name.length < 1 || name.length > 50) {
    return NextResponse.json(
      { error: "Name is required and must be at most 50 characters." },
      { status: 400 }
    );
  }

  if (message.length < 1 || message.length > 500) {
    return NextResponse.json(
      { error: "Message is required and must be at most 500 characters." },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.rpc("submit_birthday_wish", {
      p_name: name,
      p_message: message,
    });

    if (error) {
      return NextResponse.json(
        { error: "Unable to save your wish right now." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, wishId: data }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error while saving your wish." },
      { status: 500 }
    );
  }
}
