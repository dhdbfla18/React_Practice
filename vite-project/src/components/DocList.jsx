import DocCard from "./DocCard";
function DocList({ docs }) {
  return (
    <>
      {docs.map((d) => (
        <DocCard key={d.id} doc={d} />
      ))}
    </>
  );
}
export default DocList;
