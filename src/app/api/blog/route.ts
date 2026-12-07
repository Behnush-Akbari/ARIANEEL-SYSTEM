import { NextResponse } from "next/server";
import { BLOG_POOL } from "@/data/blogPool";
import type { Lang } from "@/context/AppContext";

const TWO_HOURS_MS = 2 * 60 * 60 * 1000;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const rawLang = searchParams.get("lang") || "fa";
  const lang: Lang =
    rawLang === "en" || rawLang === "de" ? rawLang : "fa";

  const pool = BLOG_POOL[lang];
  const now = Date.now();
  const slot = Math.floor(now / TWO_HOURS_MS);
  const nextUpdateAt = (slot + 1) * TWO_HOURS_MS;

  const posts = [
    pool[slot % pool.length],
    pool[(slot + 1) % pool.length],
    pool[(slot + 2) % pool.length],
  ];

  return NextResponse.json({
    ok: true,
    slot,
    nextUpdateAt,
    posts,
  });
}
