function MenuCard({ item }) {
  return (
    <div
      style={{
        width: "300px",
        padding: "20px",
        margin: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 10px #ddd",
      }}
    >
      <h2>{item.name}</h2>
      <h3>${item.price}</h3>
      <p>{item.description}</p>
    </div>
  );
}

export default MenuCard;