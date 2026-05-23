/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import InputPanel from "./components/InputPanel";
import OutputPanel from "./components/OutputPanel";
import { streamAnalyze } from "./services/api";

// type AIResponse = {
//   rootCause: string;
//   fix: string;
//   explanation: string;
// };

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    background: "#0f172a", // dark slate
    color: "#e2e8f0",
    fontFamily: "system-ui, sans-serif",
  },
  leftPanel: {
    width: "40%",
    borderRight: "1px solid #1e293b",
    padding: "24px",
  },
  rightPanel: {
    width: "60%",
    padding: "24px",
  },
};

function App() {
  const [rawText, setRawText] = useState("");
  const [structured, setStructured] = useState<any>(null);

  const handleAnalyze = async (error: string, code: string) => {
    setRawText("");
    setStructured(null);

    await streamAnalyze(
      error,
      code,
      (chunk) => {
        setRawText((prev) => prev + chunk);
      },
      (finalData) => {
        setStructured(finalData);
      }
    );
  };

  return (
    <div style={styles.container}>
      <div style={styles.leftPanel}>
        <InputPanel onAnalyze={handleAnalyze} loading={false} />
      </div>

      <div style={styles.rightPanel}>
        <OutputPanel rawText={rawText} structured={structured} />
      </div>
    </div>
  );
}

export default App;
