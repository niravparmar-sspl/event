// DataGrid.tsx (revised)

import {
  flexRender,
  getCoreRowModel,
  getFacetedMinMaxValues,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getExpandedRowModel,
  type SortingState,
  useReactTable,
  type ColumnSizingState,
  getFacetedRowModel,
  getGroupedRowModel,
  type ColumnDef,
  type ColumnFiltersState,
  type VisibilityState,
  type ExpandedState,
  type TableState,
  type TableMeta,
  type RowSelectionState,
} from '@tanstack/react-table';
import clsx from 'clsx';
import {
  useState,
  Fragment,
  type ReactNode,
  useRef,
  type Dispatch,
  type SetStateAction,
  useMemo,
} from 'react';
import { Card, Table, THead, TBody, Th, Td, Tr } from '../../ui';
import { Collapse } from '../Collapse';
import { useThemeContext } from '@/app/contexts/theme/context';
import { useBreakpointsContext } from '@/app/contexts/breakpoint/context';
import { useBoxSize } from '@/hooks/useBoxSize';
import { PaginationSection } from './PaginationSection';
import { TableSortIcon } from './TableSortIcon';
import type { FilterConfig } from './Toolbar';
import { Toolbar } from './Toolbar';
import type { TableSettings } from '@/components/shared/table/TableSettings';

// ----------------------------------------------------------------------

// Type extensions for React Table
interface ExtendedTableState extends TableState {
  tableSettings: TableSettings;
}

interface ExtendedTableMeta extends TableMeta<any> {
  setTableSettings: Dispatch<SetStateAction<TableSettings>>;
}

// ----------------------------------------------------------------------

export interface TableProps<TData extends object> {
  title: string;
  data: TData[];
  columns: ColumnDef<TData, any>[];
  filterConfig?: FilterConfig[];
  loading?: boolean;
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enablePagination?: boolean;
  enableRowSelection?: boolean;
  enableColumnResizing?: boolean;
  enableRowExpansion?: boolean;
  enableFullScreen?: boolean;
  enableRowDense?: boolean;
  initialColumnVisibility?: VisibilityState;
  pageSize?: number;
  onRowClick?: (row: TData) => void;
  className?: string;
  emptyMessage?: string;
  footer?: ReactNode;
}

// ----------------------------------------------------------------------

export default function DataGrid<TData extends object>({
  title,
  data = [],
  columns = [],
  filterConfig = [],
  loading = false,
  enableSorting = true,
  enableFiltering = false,
  enablePagination = true,
  enableRowSelection = false,
  enableColumnResizing = false,
  enableRowExpansion = false,
  enableFullScreen = false,
  enableRowDense = false,
  initialColumnVisibility = {},
  pageSize = 15,
  onRowClick,
  className = '',
  emptyMessage = 'No data available',
  footer,
}: TableProps<TData>) {
  // Context hooks
  const { cardSkin } = useThemeContext();
  const { lgAndDown } = useBreakpointsContext();

  // Refs
  const cardRef = useRef<HTMLDivElement>(null);
  const { width: cardWidth } = useBoxSize({ ref: cardRef });

  // Table settings state
  const [tableSettings, setTableSettings] = useState<TableSettings>({
    enableFullScreen: enableFullScreen || false,
    enableRowDense: enableRowDense || false,
  });

  // Table state
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnSizing, setColumnSizing] = useState<ColumnSizingState>({});
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(
    initialColumnVisibility || {},
  );
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnSizing,
      columnVisibility,
      columnFilters,
      expanded,
      rowSelection,
      tableSettings,
    } as ExtendedTableState,
    meta: {
      setTableSettings,
    } as ExtendedTableMeta,
    initialState: {
      pagination: {
        pageSize,
      },
    },
    onSortingChange: setSorting,
    onColumnSizingChange: setColumnSizing,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnFiltersChange: setColumnFilters,
    onExpandedChange: setExpanded,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: enableRowExpansion ? getExpandedRowModel() : undefined,
    getFacetedMinMaxValues: enableFiltering ? getFacetedMinMaxValues() : undefined,
    getFacetedRowModel: enableFiltering ? getFacetedRowModel() : undefined,
    getFacetedUniqueValues: enableFiltering ? getFacetedUniqueValues() : undefined,
    getFilteredRowModel: enableFiltering ? getFilteredRowModel() : undefined,
    getGroupedRowModel: getGroupedRowModel(),
    getPaginationRowModel: enablePagination ? getPaginationRowModel() : undefined,
    getSortedRowModel: enableSorting ? getSortedRowModel() : undefined,
    enableColumnResizing,
    enableRowSelection,
    columnResizeMode: 'onChange',
  });

  // Precompute center size with a safe fallback to avoid NaN on first render
  const centerSize = useMemo(() => table.getCenterTotalSize() || 1, [table]);

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-gray-600 dark:text-gray-400">Loading...</span>
      </div>
    );
  }

  // Empty state
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
          {emptyMessage}
        </h3>
      </div>
    );
  }

  return (
    <div className={clsx('space-y-1', className)}>
      {/* Toolbar section */}
      <Toolbar table={table} title={title} enableView={true} filtersConfig={filterConfig} />

      {/* Table */}
      <div
        className={clsx(
          'transition-content flex grow flex-col pt-2',
          tableSettings.enableFullScreen ? 'overflow-hidden' : 'px-[var(--margin-x)]',
        )}
      >
        <Card
          ref={cardRef}
          className={clsx(
            'relative flex grow flex-col',
            tableSettings.enableFullScreen && 'overflow-hidden',
          )}
        >
          <div
            className="table-wrapper grow overflow-y-auto h-[calc(100vh-255px)]"
            style={{ overflowX: cardWidth && cardWidth < centerSize ? 'auto' : 'hidden' }}
          >
            <Table
              hoverable
              dense={tableSettings.enableRowDense}
              sticky={tableSettings.enableFullScreen}
              className="text-left rtl:text-right"
              style={{
                width: '100%',
                tableLayout: cardWidth && cardWidth >= centerSize ? 'fixed' : 'auto',
              }}
            >
              <THead className="sticky top-0 z-10">
                {table.getHeaderGroups().map((headerGroup) => (
                  <Tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <Th
                        key={header.id}
                        className="dark:bg-dark-800 dark:text-dark-100 bg-gray-200 font-semibold text-xs text-gray-800 uppercase first:ltr:rounded-tl-lg last:ltr:rounded-tr-lg first:rtl:rounded-tr-lg last:rtl:rounded-tl-lg relative group py-2"
                        style={{
                          width:
                            cardWidth && cardWidth >= centerSize
                              ? `${(header.getSize() / centerSize) * 100}%`
                              : header.getSize(),
                        }}
                        aria-sort={
                          header.column.getIsSorted()
                            ? header.column.getIsSorted() === 'asc'
                              ? 'ascending'
                              : 'descending'
                            : 'none'
                        }
                      >
                        {header.column.getCanSort() ? (
                          <button
                            type="button"
                            className="flex w-full items-center gap-3 select-none cursor-pointer"
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            <span className="flex-1">
                              {header.isPlaceholder
                                ? null
                                : flexRender(header.column.columnDef.header, header.getContext())}
                            </span>
                            <TableSortIcon sorted={header.column.getIsSorted()} />
                          </button>
                        ) : header.isPlaceholder ? null : (
                          flexRender(header.column.columnDef.header, header.getContext())
                        )}

                        <div
                          role="separator"
                          aria-hidden="true"
                          onMouseDown={header.getResizeHandler()}
                          onTouchStart={header.getResizeHandler()}
                          className={clsx(
                            'absolute top-0 bottom-0 cursor-col-resize touch-none transition-all select-none group-hover:w-1.5 ltr:right-0 rtl:left-0 -mx-1 px-1',
                            header.column.getIsResizing()
                              ? 'bg-primary-500 w-1.5'
                              : 'dark:bg-dark-600 w-0.5 bg-gray-300/70',
                          )}
                          title="Drag to resize"
                        />
                      </Th>
                    ))}
                  </Tr>
                ))}
              </THead>
              <TBody>
                {table.getRowModel().rows.map((row) => {
                  return (
                    <Fragment key={row.id}>
                      <Tr
                        className={clsx(
                          'dark:border-b-dark-500 relative border-y border-transparent border-b-gray-200',
                          row.getIsExpanded() && 'border-dashed',
                          onRowClick && 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800',
                        )}
                        onClick={(e: { target: HTMLElement }) => {
                          if (!onRowClick) return;
                          const target = (e.target as HTMLElement).closest(
                            "button,input,a,[role='button']",
                          );
                          if (target) return; // don't trigger when interacting with controls inside
                          onRowClick?.(row.original);
                        }}
                      >
                        {row.getVisibleCells().map((cell) => (
                          <Td
                            key={cell.id}
                            className={clsx(
                              'relative bg-white',
                              cardSkin === 'shadow' ? 'dark:bg-dark-700' : 'dark:bg-dark-900',
                            )}
                            style={{
                              width:
                                cardWidth && cardWidth >= centerSize
                                  ? `${(cell.column.getSize() / centerSize) * 100}%`
                                  : cell.column.getSize(),
                            }}
                          >
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </Td>
                        ))}
                      </Tr>

                      {/* Expanded row - Only render on mobile & tablet and when enabled */}
                      {enableRowExpansion && lgAndDown && (
                        <Tr>
                          <Td colSpan={row.getVisibleCells().length} className="p-0">
                            <Collapse in={row.getIsExpanded()}>
                              {/* <SubRowComponent row={row} cardWidth={cardWidth} /> */}
                            </Collapse>
                          </Td>
                        </Tr>
                      )}
                    </Fragment>
                  );
                })}
              </TBody>
            </Table>
          </div>

          {/* Pagination */}
          {enablePagination && table.getPageCount() > 1 && (
            <div
              className={clsx(
                'px-4 pb-4 pt-4 sm:px-5 sm:pt-4',
                tableSettings.enableFullScreen && 'dark:bg-dark-800 bg-gray-50',
              )}
            >
              <PaginationSection table={table} />
            </div>
          )}
        </Card>
      </div>

      {/* Footer */}
      {footer && <div>{footer}</div>}
    </div>
  );
}
