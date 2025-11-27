import { create } from 'zustand';

export const useTableStore = create((set) => ({
	rowIds: [1, 2],
	rowMap: {
		1: { id: 1, name: 'Alice', age: 24 },
		2: { id: 2, name: 'Bob', age: 29 },
	},
	rows: [
		{ id: 1, name: 'Alice', age: 24 },
		{ id: 2, name: 'Bob', age: 29 },
	],
	updateRow: (id, updated) =>
		set((state) => ({
			rows: state.rows.map((row) => (row.id === id ? { ...row, ...updated } : row)),
		})),

	updateRowOptimized: (id, updated) =>
		set((state) => {
			const updatedRow = { ...state.rowMap[id], ...updated };
			return {
				rowMap: {
					...state.rowMap,
					[id]: updatedRow,
				},
			};
		}),
}));
