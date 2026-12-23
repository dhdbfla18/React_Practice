import { useState } from "react";

export default function LoopTest() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </>
  );
}
// 무한루프 테스트한 건 지우고 정석으로 다시 작성한 것.
