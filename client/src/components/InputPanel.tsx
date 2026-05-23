import { useState } from "react";

type Props = {
  onAnalyze: (error: string, code: string) => void;
  loading: boolean;
};

const styles: { [key: string]: React.CSSProperties } = {
  textarea: {
    width: "100%",
    minHeight: "120px",
    marginBottom: "16px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #1e293b",
    background: "#020617",
    color: "#e2e8f0",
    resize: "vertical",
  },
  heading: {
    fontSize: "22px",
    marginBottom: "20px",
  },
  label: {
    display: "block",
    marginBottom: "6px",
    fontSize: "13px",
    color: "#94a3b8",
  },
  button: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#2563eb",
    color: "white",
    fontWeight: 600,
    cursor: "pointer",
  },
};

const InputPanel = ({ onAnalyze, loading }: Props) => {
  const [error, setError] = useState("");
  const [code, setCode] = useState("");

  return (
    <div>
      <h2 style={styles.heading}>AI Debugger</h2>

      <label style={styles.label}>Error / Stack Trace</label>
      <textarea
        value={error}
        onChange={(e) => setError(e.target.value)}
        style={styles.textarea}
        placeholder="Paste your error here..."
      />

      <label style={styles.label}>Code (optional)</label>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        style={styles.textarea}
        placeholder="Paste relevant code..."
      />

      <button
        onClick={() => onAnalyze(error, code)}
        disabled={!error || loading}
        style={{
          ...styles.button,
          opacity: loading ? 0.6 : 1,
        }}
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>
    </div>
  );
};

export default InputPanel;
