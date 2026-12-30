import { useRef, useState } from "react";

export default function DropZone() {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState([]);

  const handleFIles = (fileList) => {
    const fileArr = Array.from(fileList);
    if (fileArr.length > 0) setFiles(fileArr);
  };

  return (
    <>
      <input
        type="file"
        ref={inputRef}
        hidden
        multiple
        onChange={(e) => handleFIles(e.target.files)}
      />
      <div
        onClick={() => inputRef.current.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFIles(e.dataTransfer.files);
        }}
        className={isDragging ? "dropzone active" : "dropzone"}
        style={{
          width: "400px",
          height: "300px",
          border: isDragging ? "3px dashed red" : "2px dashed gray",
        }}
      >
        파일을 끌어다 놓거나 클릭해서 선택하세요.
      </div>
      <div style={{ margin: "40px" }}>
        <p>현재 파일 목록</p>
        {files.map((file, i) => (
          <p key={i}>{file.name}</p>
        ))}
      </div>
    </>
  );
}
