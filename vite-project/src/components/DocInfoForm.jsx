import { useState } from "react";

export default function DocInfoForm() {
  const [form, setForm] = useState({ title: "", docType: "", equipment: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
  return (
    <>
      <input
        type="text"
        name="title"
        value={form.title}
        onChange={handleChange}
      />
      <input
        type="text"
        name="docType"
        value={form.docType}
        onChange={handleChange}
      />
      <input
        type="text"
        name="equipment"
        value={form.equipment}
        onChange={handleChange}
      />

      <div style={{ border: "2px solid black" }}>
        <p>제목: {form.title}</p>
        <p>문서 타입: {form.docType}</p>
        <p>설비명: {form.equipment}</p>
      </div>

      {form.title && form.docType && form.equipment && (
        <p style={{ color: "red", margin: "10px" }}>
          모든 항목이 입력되었습니다.
        </p>
      )}
    </>
  );
}
