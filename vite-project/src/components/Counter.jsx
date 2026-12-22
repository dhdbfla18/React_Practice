import { useState } from "react";
function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  return (
    <>
      <div className="one">
        <h2>
          점검 카운터: {count}
          <button onClick={() => setCount(count + 1)}>+1 증가</button>
          <button
            onClick={() => (count === 0 ? setCount(0) : setCount(count - 1))}
          >
            -1 감소
          </button>
          <button onClick={() => setCount(0)}>리셋</button>
        </h2>
      </div>

      <div className="five">
        <h2>
          점검 카운터2: {step}
          <button onClick={() => setStep(step + 1)}>+1 증가</button>
          <button onClick={() => setStep(step + 5)}>+5 증가</button>
          <button onClick={() => setStep(0)}>리셋</button>
        </h2>
      </div>

      <div className="prev">
        <h2>
          점검 카운터3: {step}
          <button onClick={() => setStep((prev) => prev + step)}>
            {step}만큼 증가
          </button>
          <button onClick={() => setStep((prev) => prev - step)}>
            {step}만큼 감소
          </button>
          <button onClick={() => setStep(1)}>1로 리셋</button>
        </h2>
      </div>
    </>
  );
}
export default Counter;
