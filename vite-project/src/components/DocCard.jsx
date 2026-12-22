function DocCard({ doc }) {
  return (
    <div>
      <h3>{doc.title}</h3>
      <p>
        종류: {doc.type} / 작성일 {doc.date}
      </p>
    </div>
  );
}
export default DocCard;
