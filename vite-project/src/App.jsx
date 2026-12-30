import { useEffect, useState } from "react";
import { useForm } from "./components/UseFormPractice";

function App() {
  const { values, setFieldValue, handleChange, reset } = useForm({
    title: "",
    doctype: "",
    file: null,
  });

  const [errors, setErrors] = useState({});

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
    if (!values.file) next.file = "첨부파일을 선택해주세요";

    setErrors(next);

    if (Object.keys(next).length > 0) return;

    alert("전송 준비 완료 ");
  };

  const reInput = (e) => {
    handleChange(e);
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const reFile = (e) => {
    setFieldValue("file", e.target.files?.[0]);
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  return (
    <>
      <p>제목</p>
      <input type="text" name="title" onChange={reInput} />
      <p>타입</p>
      <input type="text" name="doctype" onChange={handleChange} />
      <p>파일</p>
      <input
        type="file"
        name="file"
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
