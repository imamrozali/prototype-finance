import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "@/app";

describe("APP Test", () => {
  it("GET /api/health should return 200", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
  });
});
