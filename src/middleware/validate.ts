import { ZodObject } from "zod";
import type { Request, Response, NextFunction } from "express";

export default function validate(schema: ZodObject) {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            schema.parse(req.body);
            next();
        } catch (error: any) {
            return res.status(400).json({
                error: {
                    status: 400,
                    message: "Validation failed",
                    details: error.errors
                }
            });
        }
    };
}
