import { webcrypto } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { requestHandler, sealSession, updateSession, useSession } from "@tanstack/react-start/server";
import { adminSessionHeaders, setAdminSession } from "@/features/admin/session";

const config = {
  password: "test-only-session-encryption-password-not-used-by-the-app",
  name: "peta_admin",
  sessionHeader: "x-peta-admin-session",
  maxAge: 8 * 60 * 60,
  cookie: false as const,
};

beforeEach(() => vi.stubGlobal("crypto", webcrypto));
afterEach(() => {
  setAdminSession(undefined);
  vi.unstubAllGlobals();
});

describe("Admin session when cookies are blocked", () => {
  it("verifies a server-encrypted session carried by the admin header without cookies", async () => {
    const issue = requestHandler(async () => {
      await updateSession(config, { admin: true });
      return new Response(await sealSession(config));
    });
    const response = await issue(new Request("http://localhost/login"), {});
    setAdminSession(await response.text());
    const verify = requestHandler(async () => {
      const session = await useSession<{ admin: boolean }>(config);
      return Response.json({ unlocked: session.data.admin === true });
    });
    const result = await verify(new Request("http://localhost/admin", { headers: adminSessionHeaders() }), {});
    expect(await result.json()).toEqual({ unlocked: true });
  });

  it("rejects a forged admin header", async () => {
    setAdminSession("forged-admin-session");
    const verify = requestHandler(async () => {
      const session = await useSession<{ admin: boolean }>(config);
      return Response.json({ unlocked: session.data.admin === true });
    });
    const result = await verify(new Request("http://localhost/admin", { headers: adminSessionHeaders() }), {});
    expect(await result.json()).toEqual({ unlocked: false });
  });

  it("stops attaching the credential after locking the dashboard", () => {
    setAdminSession("encrypted-session");
    expect(adminSessionHeaders()).toHaveProperty("x-peta-admin-session");
    setAdminSession(undefined);
    expect(adminSessionHeaders()).toEqual({});
  });
});