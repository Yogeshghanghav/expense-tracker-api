const request = require("supertest");
const app = require("../src/app");
describe("Expense Tracker Api",()=>{
     let expenseId;
     test("GET /health should return API Status",async() => {
        const response = await request(app).get("/health");
        expect(response.statusCode).toBe(200);
    expect(response.body.success).toBe(true);
    });
    test("POST /expenses should create a new expense",async () =>{
        const response = await request(app)
        .post("/expenses")
        .send({
            title: "coffee",
            amount: 100,
            category: "Food",
            date: "2026-08-01"
        });
        expenseId = response.body.data.id;
        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
    });
     test("POST /expenses should return 400 for invalid data", async () => {

        const response = await request(app)
            .post("/expenses")
            .send({
                title: "",
                amount: 0,
                category: "",
                date: ""
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
    });

    test("GET /expenses should return all expenses", async () => {

        const response = await request(app).get("/expenses");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
    });

    test("GET /expenses?category=Food should filter expenses", async () => {

        const response = await request(app)
            .get("/expenses?category=Food");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
    });

    test("GET /expenses/summary should return summary", async () => {

        const response = await request(app)
            .get("/expenses/summary");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
    });

    test("DELETE /expenses/:id should delete expense", async () => {

        const response = await request(app)
            .delete(`/expenses/${expenseId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
    });

    test("DELETE should return 404 for invalid id", async () => {

        const response = await request(app)
            .delete("/expenses/invalid-id");

        expect(response.statusCode).toBe(404);
        expect(response.body.success).toBe(false);
    });

    test("Unknown route should return 404", async () => {

        const response = await request(app)
            .get("/unknown");

        expect(response.statusCode).toBe(404);
        expect(response.body.success).toBe(false);
    });

});

