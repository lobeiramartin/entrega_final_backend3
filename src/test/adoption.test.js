import chai from "chai";
import supertest from "supertest";
import app from "../app.js";

const expect = chai.expect;
const requester = supertest(app);

describe("Adoption Router Tests", () => {
  let createdUserId;
  let createdPetId;
  let createdAdoptionId;

  before(async () => {
    const userRes = await requester.post("/api/users").send({
      first_name: "Test",
      last_name: "User",
      email: "testuser@example.com",
      password: "password123",
      role: "user"
    });
    createdUserId = userRes.body.payload._id;

    const petRes = await requester.post("/api/pets").send({
      name: "TestPet",
      specie: "dog",
      adopted: false
    });
    createdPetId = petRes.body.payload._id;
  });

  it("GET /api/adoptions debe devolver todas las adopciones", async () => {
    const res = await requester.get("/api/adoptions");
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property("status", "success");
    expect(res.body).to.have.property("payload");
  });

  it("POST /api/adoptions/:uid/:pid debe crear una adopción", async () => {
    const res = await requester.post(`/api/adoptions/${createdUserId}/${createdPetId}`);
    expect(res.status).to.equal(201);
    expect(res.body).to.have.property("status", "success");
    createdAdoptionId = res.body.payload?._id;
  });

  it("GET /api/adoptions/:aid debe devolver una adopción existente", async () => {
    const res = await requester.get(`/api/adoptions/${createdAdoptionId}`);
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property("status", "success");
    expect(res.body.payload).to.have.property("_id", createdAdoptionId);
  });

  it("PUT /api/adoptions/:aid debe actualizar una adopción", async () => {
    const res = await requester.put(`/api/adoptions/${createdAdoptionId}`).send({ status: "completed" });
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property("status", "success");
    expect(res.body.payload).to.have.property("status", "completed");
  });

  it("DELETE /api/adoptions/:aid debe eliminar una adopción", async () => {
    const res = await requester.delete(`/api/adoptions/${createdAdoptionId}`);
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property("status", "success");
    expect(res.body).to.have.property("message", "Adoption deleted");
  });

  it("GET /api/adoptions/:aid con ID inexistente debe devolver error", async () => {
    const res = await requester.get("/api/adoptions/000000000000000000000000");
    expect(res.status).to.equal(404);
    expect(res.body).to.have.property("status", "error");
  });
});