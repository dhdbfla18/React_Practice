import { useEffect, useRef, useState } from "react";

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = () => {
    if (input.trim() === "") return;
    setMessages([...messages, input]);
    setInput("");
  };

  return (
    <div>
      <div
        ref={scrollRef}
        style={{
          height: "200px",
          overflowY: "scroll",
          border: "1px solid gray",
        }}
      >
        {messages.length !== 0 ? (
          messages.map((msg, index) => <p key={index}>{msg}</p>)
        ) : (
          <p>대화를 시작해보세요</p>
        )}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="메세지 입력"
      />
      <button onClick={sendMessage}>보내기</button>
    </div>
  );
}
