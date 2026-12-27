import { useRef, useState } from "react";

export default function StopWatch() {
  const [sec, setSec] = useState(0);
  const timerRef = useRef(null);
  const start = () => {
    if (timerRef.current) return;
    timerRef.current = setInterval(() => setSec((p) => p + 1), 1000);
  };
  const stop = (reset = false) => {
    clearInterval(timerRef.current);
    timerRef.current = null;
    if (reset) setSec(0);
  };

  return (
    <div>
      <p>{sec}초</p>
      <button onClick={start}>시작</button>
      <button onClick={() => stop()}>정지</button>
      <button onClick={() => stop(true)}>초기화</button>
    </div>
  );
}
