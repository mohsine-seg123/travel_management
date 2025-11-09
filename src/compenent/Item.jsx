export default function Item(props) {
  return (
    <li>
      <input
        type="checkbox"
        value={props.item.packed}
        onClick={() => props.handlelineItem(props.item.id)}
      />

      <span style={props.item.packed ? { textDecoration: "line-through" } : {}}>
        {" "}
        {props.item.quantity} {props.item.description}{" "}
      </span>
      <button onClick={() => props.supprimeItem(props.item.id)}>&times;</button>
    </li>
  );
}
