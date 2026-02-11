import { beforeAll, afterAll, vi } from "vitest";
import request from "supertest";

vi.mock("@/db/connection", () => {
  return {
    db: {
      select: vi.fn(),
      insert: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      query: vi.fn(),
    },
  };
});

import app from "@/app";

export const api = request(app);

beforeAll(() => {});
afterAll(() => {
  vi.restoreAllMocks();
});
