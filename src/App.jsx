import { useTableStore } from "./store";
import './App.css';
import Row from "./Row";

export default function Table() {
  const rowIds = useTableStore((s) => s.rowIds);

  console.log("➡️ Table Rendered");

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {rowIds.map((id) => (
          <Row key={id} rowId={id} />
        ))}
      </tbody>
    </table>
  );
}
