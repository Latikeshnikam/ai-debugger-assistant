export const buildPrompt = (error: string, code?: string) => {
  return `
  You are a senior frontend engineer.
  
  Analyze the issue below.
  
  ERROR:
  ${error}
  
  CODE:
  ${code || "Not provided"}
  
  IMPORTANT:
  - Respond ONLY in valid JSON
  - Do NOT add extra text
  - Do NOT use markdown
  
  FORMAT:
  {
    "rootCause": "string",
    "fix": "string",
    "explanation": "string"
  }
  `;
};
