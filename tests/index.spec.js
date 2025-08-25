import app from "../src/app.js";
import request from "supertest";

describe("GET /tasks", () => {
  test("should responde with  a 200 status code", async () => {
    const response = await request(app).get("/tasks").send();
    expect(response.statusCode).toBe(200);
  });

  test("should response with an array", async () => {
    const responde = await request(app).get("/tasks").send();
    expect(responde.body).toBeInstanceOf(Array);
  });
});

describe("POST /tasks", () => {
  describe("Given a title and description", () => {
    const newTask = {
      title: "test task",
      description: "test description",
    };

    test("should response with a 200 status code", async () => {
      const response = await request(app).post("/tasks").send(newTask);
      expect(response.statusCode).toBe(200);
    });

    test("should response with a content-type : application/json in header", async () => {
      const response = await request(app).post("/tasks").send(newTask);
      expect(response.headers["content-type"]).toEqual(
        expect.stringContaining("json")
      );
    });

    test("should response with a json object containing the new task with an id", async () => {
      const response = await request(app).post("/tasks").send(newTask);
      expect(response.body.id).toBeDefined();
    });
  });

  describe("When title and description is missing", () => {
    test('should response with a 400 status code', async () => {
      const fields = [
        {},
        {title:"title test"},
        {description:"desc test"}
      ]

      for(const body of fields){
        const response = await request(app).post("/task").send(body)
        expect(response.statusCode).toBe(404)
      }
    })
  })
});
