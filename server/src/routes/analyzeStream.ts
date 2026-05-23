import { Router, Request, Response } from "express";
import { buildPrompt } from "../utils/prompt";
import { streamOllama } from "../services/ollama";

const router = Router();

router.post("/", async (req: Request, res: Response) => {
  const { error, code } = req.body;

  const prompt = buildPrompt(error, code);

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  let fullText = "";

  await streamOllama(prompt, (chunk) => {
    fullText += chunk;

    res.write(
      `data: ${JSON.stringify({
        type: "chunk",
        content: chunk,
      })}\n\n`
    );
  });

  let parsed = null;

  try {
    parsed = JSON.parse(fullText);
  } catch {
    const match = fullText.match(/\{[\s\S]*\}/);
    if (match) {
      parsed = JSON.parse(match[0]);
    }
  }

  if (parsed) {
    res.write(
      `data: ${JSON.stringify({
        type: "final",
        content: parsed,
      })}\n\n`
    );
  }

  res.write(`data: ${JSON.stringify({ type: "done" })}\n\n`);
  res.end();
});

export default router;
