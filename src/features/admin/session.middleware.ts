import { createMiddleware } from "@tanstack/react-start";
import { adminSessionHeaders } from "./session";

export const attachAdminSession = createMiddleware({ type: "function" }).client(
  ({ next }) => next({ headers: adminSessionHeaders() }),
);