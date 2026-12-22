import { useState } from "react";

export default function Toggle() {
  const [isOn, setIsOn] = useState(false);
  function handleToggle() {
    setIsOn(!isOn);
  }
  return (
    <div>
      <button onClick={handleToggle}>{isOn ? "알림 끄기" : "알림 켜기"}</button>
      <p
        style={
          isOn
            ? { backgroundColor: "blue", color: "white" }
            : { backgroundColor: "red", color: "white" }
        }
      >
        현재 상태: {isOn ? "알림을 받습니다" : "알림이 꺼져 있습니다"}
      </p>
    </div>
  );
}
