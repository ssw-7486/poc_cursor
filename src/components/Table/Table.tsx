import React, { useState } from 'react';
import { Icon } from '../Icon';
import './Table.css';

export interface TableColumn<T = any> {
  /**
   * Unique identifier for the column
   */
  key: string;
  /**
   * Display label for the column header
   */
  label: string;
  /**
   * Whether the column is sortable
   * @default false
   */
  sortable?: boolean;
  /**
   * Custom render function for cell content
   */
  render?: (value: any, row: T, index: number) => React.ReactNode;
  /**
   * Width of the column (CSS value)
   */
  width?: string;
  /**
   * Alignment of column content
   * @default 'left'
   */
  align?: 'left' | 'center' | 'right';
}

export interface TableProps<T = any> extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Array of column definitions
   */
  columns: TableColumn<T>[];
  /**
   * Array of data rows
   */
  data: T[];
  /**
   * Key to use as unique identifier for each row
   */
  rowKey?: string | ((row: T, index: number) => string);
  /**
   * Callback when a column header is clicked for sorting
   */
  onSort?: (columnKey: string, direction: 'asc' | 'desc') => void;
  /**
   * Currently sorted column key
   */
  sortColumn?: string;
  /**
   * Current sort direction
   */
  sortDirection?: 'asc' | 'desc';
  /**
   * Whether to show empty state when no data
   */
  showEmptyState?: boolean;
  /**
   * Empty state message
   */
  emptyMessage?: string;
}

/**
 * Table component - Data grid with sortable columns
 * 
 * Features:
 * - WCAG 2.2 Level AA compliant
 * - Sortable column headers
 * - Keyboard navigation support
 * - Responsive design
 * - Custom cell rendering
 */
export const Table = <T extends Record<string, any> = Record<string, any>>({
  columns,
  data,
  rowKey,
  onSort,
  sortColumn,
  sortDirection,
  showEmptyState = true,
  emptyMessage = 'No data available',
  className = '',
  ...props
}: TableProps<T>) => {
  const [internalSortColumn, setInternalSortColumn] = useState<string | undefined>(sortColumn);
  const [internalSortDirection, setInternalSortDirection] = useState<'asc' | 'desc'>(sortDirection || 'asc');

  const isControlled = sortColumn !== undefined;
  const currentSortColumn = isControlled ? sortColumn : internalSortColumn;
  const currentSortDirection = isControlled ? sortDirection : internalSortDirection;

  const handleSort = (columnKey: string) => {
    const column = columns.find((col) => col.key === columnKey);
    if (!column || !column.sortable) return;

    const newDirection =
      currentSortColumn === columnKey && currentSortDirection === 'asc' ? 'desc' : 'asc';

    if (!isControlled) {
      setInternalSortColumn(columnKey);
      setInternalSortDirection(newDirection);
    }

    onSort?.(columnKey, newDirection);
  };

  const getRowKey = (row: T, index: number): string => {
    if (typeof rowKey === 'function') {
      return rowKey(row, index);
    }
    if (typeof rowKey === 'string') {
      return String(row[rowKey]);
    }
    return `table-row-${index}`;
  };

  const getCellValue = (row: T, column: TableColumn<T>): any => {
    return row[column.key];
  };

  const tableClasses = ['aurora-table', className].filter(Boolean).join(' ');

  if (data.length === 0 && showEmptyState) {
    return (
      <div className={tableClasses} {...props}>
        <div className="aurora-table__empty-state">
          <p>{emptyMessage}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={tableClasses} {...props}>
      <div className="aurora-table__container">
        <table className="aurora-table__table" role="table">
          <thead className="aurora-table__thead">
            <tr className="aurora-table__tr">
              {columns.map((column) => {
                const isSorted = currentSortColumn === column.key;
                const sortIcon =
                  isSorted && column.sortable ? (
                    <Icon
                      name={currentSortDirection === 'asc' ? 'chevron-up' : 'chevron-down'}
                      size="small"
                      className="aurora-table__sort-icon"
                      aria-hidden="true"
                    />
                  ) : column.sortable ? (
                    <Icon
                      name="caret-down"
                      size="small"
                      className="aurora-table__sort-icon aurora-table__sort-icon--inactive"
                      aria-hidden="true"
                    />
                  ) : null;

                return (
                  <th
                    key={column.key}
                    className={[
                      'aurora-table__th',
                      column.sortable && 'aurora-table__th--sortable',
                      isSorted && 'aurora-table__th--sorted',
                      column.align && `aurora-table__th--${column.align}`,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={column.width ? { width: column.width } : undefined}
                    scope="col"
                  >
                    {column.sortable ? (
                      <button
                        type="button"
                        className="aurora-table__sort-button"
                        onClick={() => handleSort(column.key)}
                        aria-label={`Sort by ${column.label}`}
                        aria-sort={
                          isSorted
                            ? currentSortDirection === 'asc'
                              ? 'ascending'
                              : 'descending'
                            : 'none'
                        }
                      >
                        <span className="aurora-table__sort-label">{column.label}</span>
                        {sortIcon}
                      </button>
                    ) : (
                      <span className="aurora-table__header-label">{column.label}</span>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="aurora-table__tbody">
            {data.map((row, rowIndex) => (
              <tr key={getRowKey(row, rowIndex)} className="aurora-table__tr">
                {columns.map((column) => {
                  const cellValue = getCellValue(row, column);
                  const cellContent = column.render
                    ? column.render(cellValue, row, rowIndex)
                    : cellValue;

                  return (
                    <td
                      key={column.key}
                      className={[
                        'aurora-table__td',
                        column.align && `aurora-table__td--${column.align}`,
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    >
                      {cellContent}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;

