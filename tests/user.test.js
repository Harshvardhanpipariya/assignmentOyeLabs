const request = require("supertest");
const app = require("../src/app");
const sequelize = require("../src/config/database");

let token;
let userId;
const email = `test${Date.now()}@gmail.com`;

beforeAll(async () => {
  // Register
  await request(app)
    .post("/auth/register")
    .send({
      name: "Test User",
      email,
      password: "Password@123",
    });

  // Login
  const loginRes = await request(app)
    .post("/auth/login")
    .send({
      email,
      password: "Password@123",
    });

  token = loginRes.body.data.token;
});

afterAll(async () => {
  await sequelize.close();
});

describe("Authentication", () => {
  test("Login should return JWT token", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({
        email,
        password: "Password@123",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
  });
});

describe("Users API", () => {
  test("GET /users", async () => {
    const res = await request(app)
      .get("/users")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test("POST /users", async () => {
    const res = await request(app)
      .post("/users")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Alice",
        email: `alice${Date.now()}@gmail.com`,
        password: "Alice@123",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);

    userId = res.body.data.id;
  });

  test("GET /users/:id", async () => {
    const res = await request(app)
      .get(`/users/${userId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test("PUT /users/:id", async () => {
    const res = await request(app)
      .put(`/users/${userId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Alice Updated",
        email: `aliceupdated${Date.now()}@gmail.com`,
        password: "NewPass@123",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test("DELETE /users/:id", async () => {
    const res = await request(app)
      .delete(`/users/${userId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test("GET /users with pagination", async () => {
    const res = await request(app)
      .get("/users?page=1&limit=5")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.currentPage).toBe(1);
  });
});