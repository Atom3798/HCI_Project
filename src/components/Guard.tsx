import { Navigate } from "react-router-dom";
import { getPending, getSession } from "../auth";
import { apps } from "../data/apps";

const VERIFY_ROUTES = ["/verify", "/verify/push", "/verify/sms", "/verify/code", "/verify/key", "/denied", "/protect", "/recover"];
const APP_ROUTES = ["/security", "/security/method", "/security/codes", "/apps", ...apps.map((app) => `/apps/${app.slug}`)];

/** Where `pathname` must redirect to, or null if it may be shown. */
export function redirectFor(pathname: string): string | null {
  const session = getSession();
  if (pathname === "/") return session ? "/apps" : null;
  if (VERIFY_ROUTES.includes(pathname)) return session ? "/apps" : getPending() ? null : "/";
  if (pathname === "/success") return session || getPending() ? null : "/";
  if (APP_ROUTES.includes(pathname)) return session ? null : "/";
  return "/";
}

export default function Guard({ pathname }: { pathname: string }) {
  const to = redirectFor(pathname);
  return to ? <Navigate to={to} replace /> : null;
}
