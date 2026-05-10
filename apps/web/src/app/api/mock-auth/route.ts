import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const NAME = "xmfl_mock";
const VALUE = "member";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    action?: string;
  };

  if (body.action === "login") {
    const res = NextResponse.json({ ok: true });
    res.cookies.set(NAME, VALUE, {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  }

  if (body.action === "logout") {
    const res = NextResponse.json({ ok: true });
    res.cookies.set(NAME, "", { path: "/", maxAge: 0 });
    return res;
  }

  return NextResponse.json({ ok: false, error: "unknown action" }, { status: 400 });
}

/** Lets server components know session without duplicating cookie shape. */
export async function GET() {
  const jar = await cookies();
  const ok = jar.get(NAME)?.value === VALUE;
  return NextResponse.json({ member: ok });
}
