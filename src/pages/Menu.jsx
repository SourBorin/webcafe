import { useEffect, useState } from "react";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import app from "../firebase";
import MenuCard from "../components/MenuCard";

function Menu() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    loadMenu();
  }, []);

  const loadMenu = async () => {
    const db = getFirestore(app);

    const snapshot = await getDocs(
      collection(db, "menu")
    );

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setMenu(data);
  };

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>
        Cafe Menu
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {menu.map((item) => (
          <MenuCard
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </div>
  );
}

export default Menu;