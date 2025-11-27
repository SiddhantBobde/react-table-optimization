import { useTableStore } from './store';

const Row = ({ rowId }) => {
    // const updateRow = useTableStore((s) => s.updateRow);
    const row = useTableStore((s) => s.rowMap[rowId]);
    const updateRowOptimized = useTableStore((s) => s.updateRowOptimized);

    console.log(`➡️ Row ${row.id} re-rendered`);

    return (
        <tr key={row.id}>
            <td>{row.name}</td>
            <td>{row.age}</td>
            <td>
                <button onClick={() => updateRowOptimized(row.id, { age: row.age + 1 })}>
                    Age++
                </button>
            </td>
        </tr>
    )
}

export default Row