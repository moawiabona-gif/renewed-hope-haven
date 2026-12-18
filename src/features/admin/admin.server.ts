import {
  clearSession,
  getRequestIP,
  sealSession,
  setResponseHeader,
  updateSession,
  useSession,
} from "@tanstack/react-start/server";

const SESSION_HOURS = 8;

function sessionConfig() {
  const password = process.env["PETA_ADMIN_SESSION_SECRET"];
  if (!password) throw new Error("Admin sign-in is unavailable");
  return {
    password,
    name: "peta_admin",
    sessionHeader: "x-peta-admin-session",
    maxAge: SESSION_HOURS * 60 * 60,
    cookie: {
      httpOnly: true,
      secure: true,
      sameSite: "none" as const,
      path: "/",
    },
  };
}

export async function hasAdminSession() {
  setResponseHeader("cache-control", "private, no-store");
  const password = process.env["PETA_ADMIN_SESSION_SECRET"];
  if (!password) return false;
  try {
    const session = await useSession<{ admin: boolean }>(sessionConfig());
    return session.data.admin === true;
  } catch {
    return false;
  }
}

export async function requireAdmin() {
  if (!(await hasAdminSession())) throw new Error("Unauthorized");
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

export async function closeAdminSession() {
  await clearSession(sessionConfig());
}

async function sha256(value: string) {
  const bytes = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function pinsMatch(supplied: string, expected: string) {
  const [left, right] = await Promise.all([sha256(supplied), sha256(expected)]);
  let difference = left.length === right.length ? 0 : 1;
  for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
    difference |= (left.charCodeAt(index) || 0) ^ (right.charCodeAt(index) || 0);
  }
  return difference === 0;
}

export async function unlockAdmin(pin: string) {
  setResponseHeader("cache-control", "private, no-store");
  const expectedPin = process.env["PETA_ADMIN_PIN"];
  const sessionSecret = process.env["PETA_ADMIN_SESSION_SECRET"];
  if (!expectedPin || !sessionSecret) return { ok: false as const, reason: "unavailable" as const };

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
  const ipHash = await sha256(`${sessionSecret}:${ip}`);
  const cutoff = new Date(Date.now() - 15 * 60 * 1000).toISOString();
  const attempts = await supabaseAdmin
    .from("admin_pin_attempts")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ipHash)
    .gte("attempted_at", cutoff);

  if (attempts.error) throw attempts.error;
  if ((attempts.count ?? 0) >= 5) return { ok: false as const, reason: "blocked" as const };

  if (!(await pinsMatch(pin, expectedPin))) {
    const { error } = await supabaseAdmin.from("admin_pin_attempts").insert({ ip_hash: ipHash });
    if (error) throw error;
    return { ok: false as const, reason: "invalid" as const };
  }

  const { error } = await supabaseAdmin.from("admin_pin_attempts").delete().eq("ip_hash", ipHash);
  if (error) throw error;
  await updateSession(sessionConfig(), { admin: true });
  return { ok: true as const, token: await sealSession(sessionConfig()) };
}
