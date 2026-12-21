import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import request from "supertest";
import app from "../src/app.js";

let mongoServer;

before(async () => {
  mongoServer = await MongoMemoryServer.create({
    instance: { launchTimeout: 60000 },
  });
  await mongoose.connect(mongoServer.getUri());
});

beforeEach(async () => {
  await mongoose.connection.db.collection("expenses").deleteMany({});
});

after(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

const validExpense = {
  title: "Coffee",
  amount: 4.5,
  category: "Food",
  expenseDate: "2026-01-10",
  description: "Morning coffee",
};

test("health endpoint remains available", async () => {
  const response = await request(app).get("/api/health");
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: "ok" });
});

test("creates, lists, fetches, updates, and deletes an expense", async () => {
  const created = await request(app).post("/api/expenses").send(validExpense);
  assert.equal(created.status, 201);
  assert.equal(created.body.title, validExpense.title);
  assert.equal(created.body.amount, validExpense.amount);
  assert.ok(created.body.createdAt);
  assert.ok(created.body.updatedAt);

  const listed = await request(app).get("/api/expenses");
  assert.equal(listed.status, 200);
  assert.equal(listed.body.length, 1);
  assert.equal(listed.body[0]._id, created.body._id);

  const fetched = await request(app).get(`/api/expenses/${created.body._id}`);
  assert.equal(fetched.status, 200);
  assert.equal(fetched.body.category, validExpense.category);

  const updated = await request(app)
    .put(`/api/expenses/${created.body._id}`)
    .send({ ...validExpense, title: "Tea", amount: 3 });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.title, "Tea");
  assert.equal(updated.body.amount, 3);

  const deleted = await request(app).delete(`/api/expenses/${created.body._id}`);
  assert.equal(deleted.status, 204);
  assert.equal((await request(app).get(`/api/expenses/${created.body._id}`)).status, 404);
});

test("rejects missing required fields, non-positive amounts, and invalid dates", async () => {
  const missingTitle = { ...validExpense };
  delete missingTitle.title;
  assert.equal((await request(app).post("/api/expenses").send(missingTitle)).status, 400);
  assert.equal((await request(app).post("/api/expenses").send({ ...validExpense, amount: 0 })).status, 400);
  assert.equal(
    (await request(app).post("/api/expenses").send({ ...validExpense, expenseDate: "not-a-date" })).status,
    400,
  );
});

test("requires complete fields for PUT updates", async () => {
  const created = await request(app).post("/api/expenses").send(validExpense);
  const response = await request(app)
    .put(`/api/expenses/${created.body._id}`)
    .send({ title: "Replacement" });
  assert.equal(response.status, 400);
  assert.match(response.body.error, /amount is required/);
});

test("returns 400 for malformed IDs and 404 for missing expenses and routes", async () => {
  assert.equal((await request(app).get("/api/expenses/not-an-id")).status, 400);
  assert.equal((await request(app).get(`/api/expenses/${new mongoose.Types.ObjectId()}`)).status, 404);
  assert.equal((await request(app).get("/api/missing")).status, 404);
});
