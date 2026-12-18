import type { IncomingMessage, ServerResponse } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export default async function handler(_req: IncomingMessage, res: ServerResponse) {
  const html = await readFile(join(process.cwd(), "api-home.html"), "utf8");
  res.statusCode = 200;
  res.setHeader("content-type", "text/html; charset=utf-8");
  res.end(html);
}
