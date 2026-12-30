import { useEffect, useState } from "react";

export default function ImagePreview() {
  const [previewUrl, setPreviewUrl] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (!previewUrl) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  const handleChange = (e) => {
    const selected = e.target.files[0] ?? null;
    setFile(selected);
    setPreviewUrl(selected ? URL.createObjectURL(selected) : "");
  };

  return (
    <>
      <input type="file" accept="image/*" onChange={handleChange} />
      {!file ? (
        <p>미리보기할 이미지가 없습니다.</p>
      ) : (
        <>
          {file.type.startsWith("image/") ? (
            <img src={previewUrl} alt="미리보기" style={{ maxWidth: 300 }} />
          ) : (
            <p style={{ color: "red" }}>이미지 파일만 미리보기가 제공됩니다.</p>
          )}
          <p>
            파일명: {file.name} / 크기: {(file.size / 1024).toFixed(2)} KB
          </p>
        </>
      )}
    </>
  );
}
