import validate from "../middleware/validate.ts";
import { createAuthorSchema } from "../schemas/authorSchema.ts";
import express from "express";
import { readJSON, createId, writeJSON } from "../data/utils.ts";

const router = express.Router();

const authorsFile = "./src/data/authors.json";
const articlesFile = "./src/data/articles.json";

router.get ("/", async (req, res) => {
    const authors = await readJSON(authorsFile);
    res.json(authors)
});

router.get ("/:id", async (req, res) => {
    const authors = await readJSON(authorsFile);
    const id = req.params.id;
    const author = authors.find((a: any) => a.id === id);

    if (!author) {
        return res.status(404).json({
            error: {status: 404, message: "Author not found"}
        });
    }
    res.json(author);
});

router.get ("/:id/articles", async (req, res) => {
    const authorId = req.params.id;
    const articles = await readJSON(articlesFile);

    const authorArticles = articles.filter(
        (a: any) => a.authorId === authorId
    );
    res.json(authorArticles);
})

router.post("/", validate(createAuthorSchema), async (req, res) => {
    const authors = await readJSON(authorsFile);

    const newAuthor = {
        id: createId(),
        ...req.body
    };
    authors.push(newAuthor);
    await writeJSON(authorsFile, authors);

    res.status(201).json(newAuthor)
});

router.delete("/:id", async (req, res) => {
    const authors = await readJSON(authorsFile);
    const id = req.params.id;

    const updated = authors.filter((a:any) => a.id === id);

    if(updated.length === authors.lenght) {
        return res.status(404).json({
            error: {status: 404, message: "Author not found"}
        });
    }
    await writeJSON(authorsFile, updated);

    res.json({message:  "Author deleted"});
});

export default router;