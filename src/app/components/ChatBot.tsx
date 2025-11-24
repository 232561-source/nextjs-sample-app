"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  question: string;
  answer?: string;
}

interface FAQ {
  question: string;
  answer: string;
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [typing, setTyping] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const keywordResponses: { [key: string]: string } = {
    hello: "Hi there! How can I help you today?",
    help: "Ask me about travel bookings or FAQs.",
    pricing: "Pricing depends on the destination. Please specify.",
  };

  // -----------------------------
  // Fetch FAQs safely on client
  // -----------------------------
  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/get-faqs");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setFaqs(data);
      } catch (err) {
        console.error("Failed to fetch FAQs:", err);
      }
    };

    fetchFaqs();
  }, []);

  // -----------------------------
  // Save chat to backend
  // -----------------------------
  const saveChat = async (question: string, answer?: string) => {
    try {
      await fetch("http://localhost:5000/api/save-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, answer, userId: "anonymous" }),
      });
    } catch (err) {
      console.error("Failed to save chat:", err);
    }
  };

  // -----------------------------
  // Send message
  // -----------------------------
  const sendMessage = (question: string, answer?: string) => {
    setMessages((prev) => [...prev, { question }]);
    setTyping(true);

    let botAnswer = answer || "Sorry, I don't have an answer for that.";

    // Keyword matching
    const lowerQuestion = question.toLowerCase();
    for (const key in keywordResponses) {
      if (lowerQuestion.includes(key.toLowerCase())) {
        botAnswer = keywordResponses[key];
        break;
      }
    }

    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.question === question && !msg.answer
            ? { ...msg, answer: botAnswer }
            : msg
        )
      );
      setTyping(false);
      saveChat(question, botAnswer);
    }, 800);
  };

  const handleFAQClick = (faq: FAQ) => sendMessage(faq.question, faq.answer);

  const handleUserSend = () => {
    if (!userInput.trim()) return;
    sendMessage(userInput);
    setUserInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleUserSend();
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  return (
    <>
      {/* Chat Icon */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition"
      >
        💬
      </button>

      {open && (
        <div className="fixed bottom-20 right-6 w-96 h-[500px] bg-white shadow-2xl rounded-2xl p-4 border border-gray-200 flex flex-col">
          <h2 className="text-lg font-bold mb-2 text-center text-blue-600">
            Travel ChatBot
          </h2>

          {/* FAQ Questions */}
          {faqs.length > 0 && (
            <div className="flex flex-col gap-2 mb-3 h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-gray-100">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  onClick={() => handleFAQClick(faq)}
                  className="cursor-pointer bg-white p-3 rounded-lg shadow-md hover:shadow-xl transition transform hover:scale-105 border border-gray-200"
                >
                  {faq.question}
                </div>
              ))}
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 bg-gray-50 p-3 rounded-lg overflow-y-auto scrollbar-thin scrollbar-thumb-blue-400 scrollbar-track-gray-200 space-y-2 mb-2 min-h-0">
            {messages.length === 0 && (
              <p className="text-gray-400 text-sm text-center mt-4">
                Choose a question or type a message to start the chat.
              </p>
            )}

            {messages.map((msg, idx) => (
              <div key={idx} className="flex flex-col space-y-1">
                <div className="self-end bg-blue-500 text-white p-2 rounded-lg max-w-[80%] break-words shadow-md">
                  {msg.question}
                </div>
                {msg.answer && (
                  <div className="self-start bg-gray-200 text-gray-900 p-2 rounded-lg max-w-[80%] break-words shadow-md">
                    {msg.answer}
                  </div>
                )}
                {!msg.answer && typing && (
                  <div className="self-start bg-gray-200 text-gray-500 italic p-2 rounded-lg max-w-[80%] break-words shadow-md">
                    Typing...
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* User Input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={handleUserSend}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 transition"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
