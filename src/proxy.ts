import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  const host = req.headers.get("host");
  console.log("host", host);

  if (host === "help.raychat.io") {
    return NextResponse.rewrite(
      new URL(`/help${req.nextUrl.pathname}`, req.url)
    );
  }

  return NextResponse.next();
}
