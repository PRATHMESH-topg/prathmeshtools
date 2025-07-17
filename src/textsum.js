import React, { useState } from "react";
import axios from "axios";

const TextSummarization = () => {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSummarize = async () => {
    if (!text) return;

    setIsLoading(true);
    try {
      const response = await axios.post(
        "https://gpt-summarization.p.rapidapi.com/summarize",
        {
          text: text,
          num_sentences: 3,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "x-rapidapi-host": "gpt-summarization.p.rapidapi.com",
            "x-rapidapi-key": "f53bce8d8cmsh7a715dfe97fb9c3p18d4bcjsn92c562173f30",
          },
        }
      );
      
      setSummary(response.data.summary);
    } catch (error) {
      console.error("Error fetching summary:", error);
    }
    setIsLoading(false);
  };

  return (
    <div style={styles.container}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter large text here..."
        style={styles.textarea}
      />
      <button onClick={handleSummarize} style={styles.button}>
        {isLoading ? "Summarizing..." : "Summarize"}
      </button>
      {summary && <div style={styles.summaryBox}>{summary}</div>}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    padding: "20px",
    maxWidth: "600px",
    margin: "auto",
  },
  textarea: {
    width: "100%",
    height: "150px",
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    fontSize: "16px",
    padding: "10px 15px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  summaryBox: {
    marginTop: "10px",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    backgroundColor: "#f9f9f9",
  },
};

export default TextSummarization;
