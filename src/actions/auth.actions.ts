"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const BACKEND_URL = process.env.BACKEND_URL;

export async function loginAction(email: string, password: string) {
  const res = await fetch(`${BACKEND_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  });

  if (!res.ok) {
    return { error: "Неверный логин или пароль" };
  }

  const data = await res.json();
  const cookieStore = await cookies();

  cookieStore.set("jwt_token", data.token, {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  redirect("/channels/@me");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("jwt_token");
  redirect("/");
}