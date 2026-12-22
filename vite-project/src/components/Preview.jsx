import { useState } from "react";

export default function Preview() {
  const [name, setName] = useState("");
  const [docType, setDocType] = useState("보고서");
  const [isUrgent, setIsUrgent] = useState(false);

  return (
    <>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <select value={docType} onChange={(e) => setDocType(e.target.value)}>
            <option value="보고서">보고서</option>
            <option value="매뉴얼">매뉴얼</option>
            <option value="점검표">점검표</option>
          </select>
        </div>
        <input
          type="checkbox"
          checked={isUrgent}
          onChange={(e) => setIsUrgent(e.target.checked)}
        />
        긴급
      </div>
      {name ? (
        <div style={{ border: "2px solid" }}>
          <h2>
            {name}님이 등록할 문서: {docType} ({isUrgent ? "긴급" : "일반"})
          </h2>
        </div>
      ) : (
        <h2>이름을 입력하세요</h2>
      )}
    </>
  );
}
