import { Route, Routes } from "react-router-dom";
import Documents from "./pages/Documents";
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Nav from "./components/Nav";

function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route element={<Home />} path="/"></Route>
        <Route element={<Documents />} path="/documents"></Route>
        <Route element={<Upload />} path="/upload"></Route>
      </Routes>
    </>
  );
}
export default App;
