import { useState } from "react";
import Item from "./Item";

export default function PackingList({
  items,
  supprimeItem,
  handlelineItem,
  deleteALL,
}) {
  const [sortBy, setSortBy] = useState("packed");
  let sortedItems;
  if (sortBy === "input") sortedItems = items;
  if (sortBy === "description")
    sortedItems = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  if (sortBy === "packed")
    sortedItems = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));

  return (
    <div className="list">
      <ul>
        {sortedItems.map((item) => (
          <Item
            item={item}
            key={item.id}
            supprimeItem={supprimeItem}
            handlelineItem={handlelineItem}
          />
        ))}
      </ul>

      <div className="actions">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input"> Sort by input</option>
          <option value="description">sort by description</option>
          <option value="packed">packed status</option>
        </select>
        <button onClick={() => deleteALL()}>clear list</button>
      </div>
    </div>
  );
}
