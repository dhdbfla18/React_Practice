import { useState } from "react";
import Timer from "./components/Timer";

function App() {
  const [show, setShow] = useState(true);
  return (
    <>
      <div>
        <button onClick={() => setShow(!show)}>타이머 켜기/끄기</button>
        {show && <Timer />}
      </div>
    </>
  );
}
export default App;
