import { NextRequest, NextResponse } from "next/server";
import { ISLETME } from "./app/data/isletme";

/** Masalardaki basılı karekodlar menu.emrepide.com.tr'yi açar: yeni menüye geçici (302) yönlenir. */
export function proxy(istek: NextRequest) {
  const alan = istek.headers.get("host")?.toLowerCase() ?? "";
  if (alan.startsWith("menu.")) return NextResponse.redirect(ISLETME.menu, 302);
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/).*)"] };
