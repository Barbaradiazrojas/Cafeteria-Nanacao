const request = require("supertest");
const server = require("../index");

describe("Operaciones CRUD de cafes", () => {
  
  // REQUERIMIENTO 1 (3 Puntos)
  it("1. GET /cafes devuelve status 200 y un arreglo con al menos 1 objeto", async () => {
    const response = await request(server).get("/cafes").send();
    const status = response.statusCode;
    const body = response.body;
    
    expect(status).toBe(200);
    expect(body).toBeInstanceOf(Array);
    expect(body.length).toBeGreaterThanOrEqual(1);
  });

  // REQUERIMIENTO 2 (2 Puntos)
  it("2. DELETE /cafes/:id devuelve status 404 al eliminar un café con id inexistente", async () => {
    const idInexistente = 999;
    const jwt = "token-de-prueba";
    
    const response = await request(server)
      .delete(`/cafes/${idInexistente}`)
      .set("Authorization", jwt)
      .send();
    
    const status = response.statusCode;
    expect(status).toBe(404);
  });

  // REQUERIMIENTO 3 (2 Puntos)
  it("3. POST /cafes agrega un nuevo café y devuelve status 201", async () => {
    const nuevoCafe = {
      id: 5,
      nombre: "Espresso"
    };
    
    const response = await request(server)
      .post("/cafes")
      .send(nuevoCafe);
    
    const status = response.statusCode;
    const body = response.body;
    
    expect(status).toBe(201);
    expect(body).toContainEqual(nuevoCafe);
  });

  // REQUERIMIENTO 4 (3 Puntos)
  it("4. PUT /cafes/:id devuelve status 400 si el id del parámetro es diferente al id del payload", async () => {
    const cafeActualizado = {
      id: 1,
      nombre: "Cortado Actualizado"
    };
    const idParametroDiferente = 3;
    
    const response = await request(server)
      .put(`/cafes/${idParametroDiferente}`)
      .send(cafeActualizado);
    
    const status = response.statusCode;
    expect(status).toBe(400);
  });
});