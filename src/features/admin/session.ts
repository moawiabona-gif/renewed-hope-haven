// Keep the encrypted credential only in this page's memory, never in browser storage.
let adminSession: string | undefined;

export function setAdminSession(token: string | undefined) {
  adminSession = token;
}

export function adminSessionHeaders(): Record<string, string> {
  return adminSession ? { "x-peta-admin-session": adminSession } : {};
}