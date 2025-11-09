import { useState } from "react";

import Logo from "./Logo";
import PackingList from "./PackingList";
import Stats from "./Stats";
import { Form } from "./Form";

/* const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: false },
  { id: 3, description: "charger", quantity: 5, packed: false},
]; */

export default function App() {
  const [items, setItems] = useState([]);

  function handleAddItems(item) {
    setItems((items) => [...items, item]);
  }

  function supprimeItem(id) {
    setItems((items) => items.filter((item) => item.id !== id));
  }

  function handlelineItem(id) {
    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  function deleteALL() {
    const cofirm = window.confirm("are you shure");
    if (cofirm) setItems([]);
  }

  return (
    <div className="app">
      <Logo />
      <Form handleAddItems={handleAddItems} />
      <PackingList
        items={items}
        supprimeItem={supprimeItem}
        handlelineItem={handlelineItem}
        deleteALL={deleteALL}
      />
      <Stats items={items} />
    </div>
  );
}
