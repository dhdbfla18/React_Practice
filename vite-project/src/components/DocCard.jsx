function DocCard({ doc }) {
  return (
    <>
      <h3>{doc.title}</h3>
      <p>
        {doc.type} / {doc.date}
      </p>
    </>
  );
}
export default DocCard;
