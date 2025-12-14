const request = require("supertest");
const app = require("../src/index");

describe("POST /api/auth/register", () => {
  it("should register a user successfully", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Preksha",
        email: "preksha@test.com",
        password: "password123"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("message");
    expect(res.body.message).toBe("User registered successfully");
  });
  it("should fail if required fields are missing", async () => {
    const res = await request(app)
        .post("/api/auth/register")
        .send({
        email: "preksha@test.com"
        });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("error");
    });
    it("should not return password in response", async () => {
      const res = await request(app)
          .post("/api/auth/register")
          .send({
            name: "Preksha",
            email: "preksha2@test.com",
            password: "password123"
          });

        expect(res.statusCode).toBe(201);
        expect(res.body).not.toHaveProperty("password");
      });
    it("should hash the password before processing", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Preksha",
        email: "preksha3@test.com",
        password: "password123"
      });

    expect(res.statusCode).toBe(201);

    // hashed password should exist and not match plain password
    expect(res.body).toHaveProperty("hashedPassword");
    expect(res.body.hashedPassword).not.toBe("password123");
  });


});
