import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL;

export async function GET(request: Request) {
  const cookieStore = await cookies();

  try {
    const res = await fetch(`${BACKEND_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: "000000001" }),
      cache: "no-store",
    });

    if (!res.ok) {
      const errorText = await res.text();
      return NextResponse.json(
        { error: "Бэкенд отклонил авторизацию", status: res.status, details: errorText },
        { status: 500 }
      );
    }

    const data = await res.json();
    cookieStore.set("jwt_token", data.token, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });

    return NextResponse.redirect(new URL("/channels/@me", request.url));
  } catch (error) {
    return NextResponse.json(
      { error: "Go-бэкенд недоступен", details: String(error) },
      { status: 503 }
    );
  }
}