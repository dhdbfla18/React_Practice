import { useEffect, useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    alert("환영합니다");
  }, []);

  return (
    <div>
      <h2>환영합니다</h2>
      <p>버튼을 누른 횟수: {count}</p>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        카운트 올리기
      </button>
    </div>
  );
}
export default App;
