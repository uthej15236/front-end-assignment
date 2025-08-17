import React from 'react';

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

interface DataTableState<T> {
  sortKey?: keyof T;
  sortOrder?: 'asc' | 'desc';
  selectedRows: T[];
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = React.useState<keyof T | undefined>();
  const [sortOrder, setSortOrder] = React.useState<'asc' | 'desc'>('asc');
  const [selectedRows, setSelectedRows] = React.useState<T[]>([]);

  const sortedData = React.useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      if (a[sortKey] < b[sortKey]) return sortOrder === 'asc' ? -1 : 1;
      if (a[sortKey] > b[sortKey]) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortKey, sortOrder]);

  const handleSort = (key: keyof T) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const handleSelectRow = (row: T) => {
    let updatedRows;
    if (selectedRows.includes(row)) {
      updatedRows = selectedRows.filter(r => r !== row);
    } else {
      updatedRows = [...selectedRows, row];
    }
    setSelectedRows(updatedRows);
    onRowSelect && onRowSelect(updatedRows);
  };

  return (
    <div className="w-full overflow-x-auto">
      {loading ? (
        <div className="py-8 text-center text-gray-500">Loading...</div>
      ) : data.length === 0 ? (
        <div className="py-8 text-center text-gray-400">No data available.</div>
      ) : (
        <table className="min-w-full border border-gray-200 rounded">
          <thead className="bg-gray-50">
            <tr>
              {selectable && <th className="px-4 py-2"></th>}
              {columns.map(col => (
                <th
                  key={col.key}
                  className="px-4 py-2 text-left cursor-pointer select-none"
                  aria-sort={
                    sortKey === col.dataIndex
                      ? sortOrder === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : 'none'
                  }
                  onClick={() => col.sortable && handleSort(col.dataIndex)}
                >
                  {col.title}
                  {col.sortable && (
                    <span className="ml-1 text-xs">
                      {sortKey === col.dataIndex ? (sortOrder === 'asc' ? '▲' : '▼') : '↕'}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, idx) => (
              <tr key={idx} className="hover:bg-gray-100">
                {selectable && (
                  <td className="px-4 py-2">
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(row)}
                      onChange={() => handleSelectRow(row)}
                      aria-label="Select row"
                    />
                  </td>
                )}
                {columns.map(col => (
                  <td key={col.key} className="px-4 py-2">
                    {String(row[col.dataIndex])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
