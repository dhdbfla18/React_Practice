import "./App.css";
import DocList from "./components/DocList";
function App() {
  const docs = [
    { id: 1, title: "작업표준서", type: "표준", date: "2026-12-18" },
    { id: 2, title: "검사기준서", type: "품질", date: "2026-12-19" },
    { id: 3, title: "설비점검표", type: "점검", date: "2026-12-20" },
    { id: 4, title: "부적합보고서", type: "보고", date: "2026-12-21" },
  ];
  return <DocList docs={docs} />;
}
export default App;
