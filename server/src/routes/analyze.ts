// import { Router, Request, Response } from "express";
// import { buildPrompt } from "../utils/prompt";
// import { callOllama } from "../services/ollama";

// const router = Router();

// router.post("/", async (req: Request, res: Response) => {
//   try {
//     const { error, code } = req.body;

//     if (!error) {
//       return res.status(400).json({ message: "Error is required" });
//     }

//     const prompt = buildPrompt(error, code);

//     const result = await callOllama(prompt);

//     res.json({
//       success: true,
//       data: result,
//     });
//   } catch (err) {
//     console.error(err);

//     res.status(500).json({
//       success: false,
//       message: "Failed to analyze",
//     });
//   }
// });

// export default router;
