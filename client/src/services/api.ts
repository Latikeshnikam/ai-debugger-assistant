/* eslint-disable @typescript-eslint/no-explicit-any */
export const streamAnalyze = async (
  error: string,
  code: string,
  onChunk: (chunk: string) => void,
  onFinal: (data: any) => void
) => {
  const response = await fetch("http://localhost:4000/analyze-stream", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ error, code }),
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
      if (!line.startsWith("data: ")) continue;

      const data = line.replace("data: ", "");

      try {
        const parsed = JSON.parse(data);

        if (parsed.type === "chunk") {
          onChunk(parsed.content);
        }

        if (parsed.type === "final") {
          onFinal(parsed.content);
        }

        if (parsed.type === "done") {
          return;
        }
      } catch {
        // ignore
      }
    }
  }
};
