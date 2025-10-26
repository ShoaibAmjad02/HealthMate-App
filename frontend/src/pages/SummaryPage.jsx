import { useState } from "react";
import axios from "axios";

export default function SummaryPage() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");

  const handleSummarize = async () => {
    if (!text.trim()) return alert("Enter some text first!");
    try {
      const res = await axios.post("http://localhost:5000/api/ai/summary", { text });
      setSummary(res.data.summary);
    } catch (error) {
      console.error(error);
      alert("Gemini API error");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>AI Report Summary</h2>
      <textarea
        rows="5"
        placeholder="Paste your medical text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />
      <button onClick={handleSummarize}>Generate Summary</button>

      {summary && (
        <div style={{ marginTop: "20px" }}>
          <h3>Summary:</h3>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}
