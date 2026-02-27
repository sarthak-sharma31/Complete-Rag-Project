import { useState } from "react";
import { IoSend } from "react-icons/io5";

export default function ChatInput({ setMessages }) {
  const [question, setQuestion] = useState("");
  
  const handleQuestion = async (e) => {
    e.preventDefault();

    if (!question.trim()) return;

    const userMessage = {
      sender: "user",
      text: question
    };

    setMessages(prev => [...prev, userMessage]);
    setQuestion("");

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://127.0.0.1:5000/chat/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Some error occured");
      }

      const botMessage = {
        sender: "bot",
        text: data.answer // adjust based on your API
      };

      setMessages(prev => [...prev, botMessage]);
      

    } catch (err) {
      console.error(err);
    }
  };


  return (
    <div className="chat-input">
      <form onSubmit={handleQuestion}>
        <input
          placeholder="Message AI Chat..."
          type="text"
          onChange={(e) => setQuestion(e.target.value)}
          value={question}
        />
        <button className="send-btn" type="submit">
          <IoSend />
        </button>
      </form>
    </div>
  );
}
