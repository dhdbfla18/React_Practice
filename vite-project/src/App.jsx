import { useEffect, useState } from "react";
import { useForm } from "./components/UseFormPractice";

function App() {
  const { values, setFieldValue, handleChange, reset } = useForm({
    title: "",
    docType: "",
    equipment: "",
    files: null,
  });

  const [errors, setErrors] = useState({});

  function buildFormData(form) {
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("docType", form.docType);
    formData.append("equipment", form.equipment);
    formData.append("files", form.files ? form.files : null);

    for (const [key, value] of formData.entries()) {
      console.log(`key: ${key} / value: ${value}`);
    }

    return formData;
  }

  // useEffect(() => {
  //   setErrors({});
  // }, [values]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};

    if (values.title.trim() === "") {
      next.title = "제목이 작성되지 않았습니다.";
    } else if (values.title.trim().length < 3)
      next.title = "제목을 3글자 이상 작성해주세요.";
    // if (!values.file) next.file = "첨부파일을 선택해주세요";

    setErrors(next);

    if (Object.keys(next).length > 0) return;

    alert("전송 준비 완료 ");
    const infoFormDate = buildFormData(values);

    console.log("현재의 FormData: " + infoFormDate);
  };

  const reInput = (e) => {
    handleChange(e);
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const reFile = (e) => {
    setFieldValue("files", e.target.files);
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  return (
    <>
      <p>제목</p>
      <input type="text" name="title" onChange={reInput} />
      <p>타입</p>
      <input type="text" name="docType" onChange={handleChange} />
      <p>설비</p>
      <input type="text" name="equipment" onChange={reInput} />
      <p>파일</p>
      <input
        type="file"
        name="files"
        multiple
        onChange={reFile}
        // onChange={(e) => setFieldValue("file", e.target.files?.[0])}
      />
      <button onClick={handleSubmit}>제출</button>

      <div>
        {errors.title && <p style={{ color: "red" }}>{errors.title}</p>}
        {errors.file && <p style={{ color: "red" }}>{errors.file}</p>}
      </div>
    </>
  );
}
export default App;
