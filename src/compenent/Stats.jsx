export default function Stats({ items }) {
  const nbr = items.length;
  let nbrpacked = 0;
  items.forEach((element) => {
    if (element.packed) nbrpacked++;
  });

  const percent = (nbrpacked / nbr) * 100;
  return (
    <footer>
      <em>
        You have {nbr} items on your list, and you already packed {nbrpacked} (
        {percent}%)
      </em>
    </footer>
  );
}
