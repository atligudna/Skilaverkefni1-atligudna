import { promises as fs } from "fs";
import { randomUUID } from "crypto";
import { file } from "zod";

export function createId() {
    return randomUUID();
}

export async function readJSON(filePath: string) {
    const data = await fs.readFile(filePath, "utf8");
    return JSON.parse(data);
}

export async function writeJSON(filePath: string, data: any) {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}
