import { useState } from "react";
import axios from "axios";

const Chat = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(
        "YOUR_DEEPSEEK_API_ENDPOINT", // Check DeepSeek API docs
        { messages: [{ role: "user", content: question }] },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.REACT_APP_DEEPSEEK_API_KEY}`,
          },
        }
      );

      setAnswer(response.data.choices[0].message.content);
    } catch (error) {
      console.error("API Error:", error);
      setAnswer("Error fetching response");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question..."
        />
        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Ask"}
        </button>
      </form>
      {answer && <div className="answer">{answer}</div>}
    </div>
  );
};

export default Chat;
