import express from "express";
import { createArticleSchema } from "../schemas/articleSchema.ts";
import { createId, readJSON, writeJSON } from "../data/utils.ts";
import { ar } from "zod/locales";
import validate from "../middleware/validate.ts";

const router = express.Router();

const articlesFile = "./src/data/articles.json";

router.get("/", async (req, res) => {
    const articles = await readJSON(articlesFile);
    res.json(articles);
});

router.get("/:id", async (req, res) => {
    const articles = await readJSON(articlesFile);
    const id = req.params.id;

    const article = articles.find((a: any) => a.id === id);
    
    if (!article) {
        return res.status(404).json({
            error: { status: 404, message: "Article not found"}
        });
    }
    res.json(article);
});

router.post("/", validate(createArticleSchema), async (req, res) => {
    const articles = await readJSON(articlesFile);

    const newArticle = {
        id: createId(),
        ...req.body
    };
    articles.push(newArticle);
    await writeJSON(articlesFile, articles);
    res.status(201).json(newArticle);
});

router.delete("/:id", async (req, res) => {
    const articles = await readJSON(articlesFile);
    const id = req.params.id;

    const updated = articles.filter((a:any) => a.id === id);

    if (updated.lenght === articles.length) {
        return res.status(404).json({
            error: { status: 404, message: "Article not found"}
        });
    }

    await writeJSON(articlesFile, updated);
    res.json({message: "Article deleted"});
});

export default router;
