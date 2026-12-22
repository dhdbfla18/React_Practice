import { useState } from "react";
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>
        점검 카운터: {count}
        <button onClick={() => setCount(count + 1)}>+1 증가</button>
      </h2>
    </div>
  );
}
export default Counter;
