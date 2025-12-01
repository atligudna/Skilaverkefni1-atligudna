import express from 'express';
import { readJSON } from './data/utils.ts';
import authorsRouter from "./routes/authors.ts";
import articlesRouter from "./routes/articles.ts";
import errorHandler from './middleware/errorHandler.ts';
import validate from "./middleware/validate.ts";


const app = express();

app.use(express.json());

app.use("/api/authors", authorsRouter);
app.use("/api/articles", articlesRouter);

app.get("/", (request, response) => {
    response.send("API is running");
});

app.get("/test-read", async (request, response) =>  {
    const data = await readJSON("./src/data/authors.json");
    response.json(data);
})

app.use(errorHandler);

app.listen(3009, () => {
    console.log("Server is running on http://localhost:3009");
});