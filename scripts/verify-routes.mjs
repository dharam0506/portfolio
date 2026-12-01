const baseUrl = process.env.VERIFY_BASE_URL || "http://127.0.0.1:3000";

const publicRoutes = [
  "/",
  "/resume",
  "/projects/bi-kitchen",
  "/projects/tradelogx",
  "/projects/handwriting-synthesis",
  "/projects/legal-ai",
  "/login",
  "/robots.txt",
  "/sitemap.xml",
];

async function run() {
  for (const route of publicRoutes) {
    const res = await fetch(`${baseUrl}${route}`, { redirect: "manual" });
    if (res.status !== 200) {
      throw new Error(`Expected 200 for ${route}, got ${res.status}`);
    }
    console.log(`PASS 200 ${route}`);
  }

  const dashRes = await fetch(`${baseUrl}/dashboard`, { redirect: "manual" });
  if (dashRes.status < 300 || dashRes.status >= 400) {
    throw new Error(
      `Expected 3xx redirect for unauthenticated /dashboard, got ${dashRes.status}`
    );
  }
  const location = dashRes.headers.get("location") || "";
  if (!location.includes("/login")) {
    throw new Error(
      `Expected /dashboard redirect location to include /login, got ${location}`
    );
  }
  console.log(`PASS ${dashRes.status} /dashboard -> ${location}`);

  const sessionRes = await fetch(`${baseUrl}/api/auth/session`);
  if (sessionRes.status !== 200) {
    throw new Error(`Expected 200 for /api/auth/session, got ${sessionRes.status}`);
  }
  const sessionBody = await sessionRes.json();
  if (sessionBody.authenticated !== false) {
    throw new Error("Expected unauthenticated session response to be false");
  }
  console.log("PASS 200 /api/auth/session (authenticated: false)");
}

run().catch((error) => {
  console.error("Route verification failed:", error);
  process.exit(1);
});
