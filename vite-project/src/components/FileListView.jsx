import { useState } from "react";

function formatSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
export default function FileListView() {
  const [files, setFiles] = useState([]);

  const totals = files.reduce((sum, file) => sum + file.size, 0);

  const handleChange = (e) => {
    const selected = Array.from(e.target.files);

    if (selected.length === 0) return;
    setFiles(selected);
  };

  return (
    <div>
      <input type="file" multiple onChange={handleChange} />
      {files.map((file, i) => (
        <p key={i}>
          파일명: {file.name}/ 크기: {formatSize(file.size)}
        </p>
      ))}
      <p>
        총 파일의 수: {files.length}/ 전체용량: {formatSize(totals)}
      </p>
    </div>
  );
}
