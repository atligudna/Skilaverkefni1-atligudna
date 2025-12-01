import { z } from "zod";

export const createArticleSchema = z.object ({
    title: z.string().min(1, "Title is required"),
    content: z.string().min(1, "Content is required"),
    authorId: z.string().min(1, "authorId is required")
});