import { useState } from "react";

export default function FileInfo() {
  const [file, setFile] = useState(null);
  const labels = {
    "text/plain": "텍스트",
    "application/pdf": "PDF",
    "image/jpg": "jpg",
  };

  const handleChange = (e) => {
    const selected = e.target.files[0];

    if (!selected) return alert("파일이 선택되지 않음.");
    setFile(selected);
  };

  return (
    <div>
      <input type="file" onChange={handleChange} />
      {file && (
        <ul>
          <li>이름: {file.name}</li>
          <li>크기: {(file.size / (1024 * 1024)).toFixed(2)} MB</li>
          <li>종류: {labels[file.type] || file.type || "알 수 없음"}</li>
        </ul>
      )}
    </div>
  );
}
