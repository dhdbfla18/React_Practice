import { useEffect, useRef } from "react";

export default function SearchBox() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <h2>문서 검색</h2>
      <input type="text" ref={inputRef} placeholder="검색어를 입력하세요" />
      <button onClick={() => inputRef.current.focus()}>검색창으로 이동</button>
    </div>
  );
}
