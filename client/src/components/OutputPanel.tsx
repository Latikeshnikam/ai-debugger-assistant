/* eslint-disable @typescript-eslint/no-explicit-any */

type Props = {
  rawText: string;
  structured: any;
};

const OutputPanel = ({ rawText, structured }: Props) => {
  if (structured) {
    console.log("structured", structured);
    return (
      <div style={styles.container}>
        <h2 style={styles.heading}>Analysis Result</h2>

        <div style={styles.content}>
          <Card title="🧠 Root Cause" content={structured.rootCause} />
          <Card title="🛠 Fix" content={structured.fix} />
          <Card title="📘 Explanation" content={structured.explanation} />
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>AI Thinking...</h2>

      <div style={styles.streamingBox}>
        <pre style={styles.pre}>{rawText || "Analyzing your issue..."}</pre>
      </div>
    </div>
  );
};

const Card = ({ title, content }: any) => (
  <div style={styles.card}>
    <h3 style={styles.cardTitle}>{title}</h3>
    <p style={styles.cardContent}>{content}</p>
  </div>
);

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
  },

  heading: {
    fontSize: "20px",
    marginBottom: "16px",
    color: "#e2e8f0",
  },

  content: {
    overflowY: "auto",
    paddingRight: "6px",
  },

  streamingBox: {
    flex: 1,
    background: "#020617",
    border: "1px solid #1e293b",
    padding: "16px",
    borderRadius: "8px",
    overflowY: "auto",
    overflowX: "auto",
  },

  pre: {
    whiteSpace: "pre-wrap", // wrap text
    wordBreak: "break-word", // break long words
    margin: 0,
    fontFamily: "monospace",
    fontSize: "13px",
    lineHeight: 1.6,
  },

  card: {
    background: "#020617",
    border: "1px solid #1e293b",
    padding: "16px",
    borderRadius: "10px",
    marginBottom: "16px",
  },

  cardTitle: {
    fontSize: "16px",
    marginBottom: "8px",
    color: "#60a5fa",
    fontWeight: 600,
  },

  cardContent: {
    color: "#cbd5f5",
    lineHeight: 1.6,
    wordBreak: "break-word", // prevent overflow
  },
};

export default OutputPanel;
