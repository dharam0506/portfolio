import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact/validation";
import { POST } from "@/app/api/contact/route";

describe("contact validation and API", () => {
  it("validates well-formed payloads", () => {
    const parsed = contactSchema.safeParse({
      name: "Recruiter Name",
      email: "recruiter@company.com",
      subject: "Backend Role",
      message: "We would like to schedule an engineering interview.",
      website: "",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects disallowed cross-origin POST requests", async () => {
    const req = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        host: "localhost:3000",
        origin: "https://evil.example",
      },
      body: JSON.stringify({
        name: "Test",
        email: "test@example.com",
        subject: "Hello",
        message: "Valid message body here.",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(403);
  });

  it("accepts valid same-origin contact submissions", async () => {
    const req = new Request("http://localhost:3000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        host: "localhost:3000",
        origin: "http://localhost:3000",
      },
      body: JSON.stringify({
        name: "Alice",
        email: "alice@example.com",
        subject: "Portfolio Inquiry",
        message: "Great engineering portfolio—let us connect soon.",
        website: "",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
  });
});
