import { useState } from "react";
import "./Dashboard.css";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase";

function Dashboard() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  const handleAddCoffee = async () => {
    try {
      await addDoc(collection(db, "menu"), {
        name,
        price,
        image,
        description,
      });

      alert("✅ Coffee Added Successfully");

      setName("");
      setPrice("");
      setImage("");
      setDescription("");
    } catch (error) {
      console.error(error);
      alert("❌ Failed to Add Coffee");
    }
  };

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">☕ Admin Dashboard</h1>

      <div className="dashboard-card">
        <div className="form-grid">
          <input
            type="text"
            placeholder="Coffee Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button className="add-btn" onClick={handleAddCoffee}>
          Add Coffee
        </button>
      </div>
    </div>
  );
}

export default Dashboard;