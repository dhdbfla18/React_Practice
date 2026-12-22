import { useState } from "react";

export default function CheckList() {
  const [checks, setChecks] = useState(["전원 확인", "온도 점검"]);
  const addCheck = () => {
    setChecks([...checks, `추가 점검 #${checks.length + 1}`]);
  };
  return (
    <div>
      <button onClick={addCheck}>점검 항목 추가</button>
      <ul>
        {checks.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
