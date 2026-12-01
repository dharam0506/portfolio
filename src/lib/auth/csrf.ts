export function verifyLoginOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  const host = request.headers.get("host");
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  try {
    const originHost = new URL(origin).host;
    if (host && originHost === host) return true;
    if (configuredSiteUrl && new URL(configuredSiteUrl).host === originHost) {
      return true;
    }
  } catch {
    return false;
  }

  return false;
}
