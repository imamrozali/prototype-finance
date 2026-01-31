import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app";

describe("API Integration Tests", () => {
  describe("GET /health", () => {
    it("should return 200 and success message", async () => {
      const res = await request(app).get("/health");

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("message", "Backend is running");
      expect(res.body).toHaveProperty("timestamp");
    });
  });

  describe("Error Handling", () => {
    it("should return 404 for non-existent routes", async () => {
      const res = await request(app).get("/unknwon-route");
      expect(res.status).toBe(404);
    });
  });
});
