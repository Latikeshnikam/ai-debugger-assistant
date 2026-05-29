export const streamOllama = async (
  prompt: string,
  onData: (chunk: string) => void
) => {
  const ollamaUrl = process.env.OLLAMA_URL || "http://localhost:11434";
  const response = await fetch(`${ollamaUrl}/api/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gemma:2b",
      prompt,
      stream: true,
    }),
  });

  const reader = response.body?.getReader();
  const decoder = new TextDecoder("utf-8");

  if (!reader) return;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    const lines = chunk.split("\n");

    for (const line of lines) {
      if (!line.trim()) continue;

      try {
        const parsed = JSON.parse(line);
        if (parsed.response) {
          onData(parsed.response);
        }
      } catch {
        // ignore malformed chunks
      }
    }
  }
};
