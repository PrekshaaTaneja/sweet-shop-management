const request = require("supertest");
const app = require("../src/index");

describe("Health Check", () => {
  it("should return API running message", async () => {
    const res = await request(app).get("/");

    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Sweet Shop API is running");
  });
});
