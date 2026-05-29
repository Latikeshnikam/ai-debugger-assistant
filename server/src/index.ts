import express from "express";
import cors from "cors";
// import analyzeRoute from "./routes/analyze";
import analyzeStreamRoute from "./routes/analyzeStream";

const app = express();

app.use(cors());
app.use(express.json());

// app.use("/analyze", analyzeRoute);
app.use("/analyze-stream", analyzeStreamRoute);

app.get("/", (req: any, res: any) => {
  res.send("Welcome to ai-debugger-assistant apis....");
});

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
