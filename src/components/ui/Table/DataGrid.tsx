// Import Dependencies
import {
  flexRender,
  getCoreRowModel,
  getFacetedMinMaxValues,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getExpandedRowModel,
  SortingState,
  useReactTable,
  ColumnSizingState,
  getFacetedRowModel,
  getGroupedRowModel,
  ColumnDef,
  ColumnFiltersState,
  VisibilityState,
  ExpandedState,
  TableState,
  TableMeta,
} from "@tanstack/react-table";
import type { ExportOption } from "./Toolbar";
import clsx from "clsx";
import { useState, Fragment, ReactNode, useRef, useEffect } from "react";
import {
  Card,
  Table,
  THead,
  TBody,
  Th,
  Td,
  Tr,
  Circlebar,
  Checkbox,
} from "../../ui";
import { Collapse } from "../Collapse";
import { useThemeContext } from "@/app/contexts/theme/context";
import { useBreakpointsContext } from "@/app/contexts/breakpoint/context";
import { useBoxSize } from "@/hooks/useBoxSize";
import { PaginationSection } from "./PaginationSection";
import { TableSortIcon } from "./TableSortIcon";
import { FilterConfig, Toolbar } from "./Toolbar";
import { TableSettings } from "@/components/shared/table/TableSettings";
import { useDisclosure, useLocalStorage } from "@/hooks";
import { DocumentMagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { DialogBox } from "../Dialog/DialogBox";

// ----------------------------------------------------------------------

// Type extensions for React Table
interface ExtendedTableState extends TableState {
  tableSettings: TableSettings;
}

interface ExtendedTableMeta extends TableMeta<any> {
  setTableSettings: React.Dispatch<React.SetStateAction<TableSettings>>;
}

export type ColumnConfig<TData, TValue = unknown> = ColumnDef<TData, TValue> & {
  columnGroup?: string[];
};
export type PageInfo = {
  pageSize: number;
  pageIndex: number;
  visibleCols: { id: string; header: string }[];
};

// ----------------------------------------------------------------------

export interface TableProps<TData> {
  title: string;
  data: TData[];
  columns: ColumnDef<TData>[];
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
  onExport?: (format: string) => void; // ⬅ add
  exportOptions?: ExportOption[];
  pageSize?: number;
  onPageRowsChange?: (rows: TData[]) => void;
  onPageInfoChange?: (info: PageInfo) => void; // NEW
  className?: string;
  emptyMessage?: string;
  footer?: ReactNode;

  tablekey: string;

  enableExport: boolean;

  enableDeepSearch?: boolean;
  deepSearchColumns?: string[];
  initialPagination: { pageIndex: number; pageSize: number };
  enableServerSidePagination?: boolean;

  filterData?: Record<string, any>;
  setFilterData?: React.Dispatch<React.SetStateAction<Record<string, any>>>;
  loadData: (tableViewState?: TableViewState) => void;
  rowCount?: number;
}
export interface TableViewState {
  pageSize: number;
  startRow: number;
  searchBy: string;
  sortCol: string;
  sortDir: boolean;
  totalCount: number;
  filteredTotalCount: number;
}
// ----------------------------------------------------------------------

export default function DataGrid<TData>({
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
  enableRowDense = false,
  initialColumnVisibility = {},
  onExport, // ⬅ add
  exportOptions,
  onPageRowsChange, // ← add this line
  onPageInfoChange, // NEW
  className = "",
  emptyMessage = "No data available",
  footer,
  tablekey,
  enableExport = true,
  enableDeepSearch = false,
  deepSearchColumns = [],
  initialPagination = { pageIndex: 0, pageSize: 25 },
  enableServerSidePagination = false,
  filterData,
  setFilterData,
  loadData,
  rowCount,
}: TableProps<TData>) {
  // Context hooks
  const { cardSkin } = useThemeContext();
  const { lgAndDown } = useBreakpointsContext();

  // Refs
  const cardRef = useRef<HTMLDivElement>(null);
  const { width: cardWidth } = useBoxSize({ ref: cardRef });

  // Table settings state
  const [tableSettings, setTableSettings] = useState<TableSettings>({
    enableRowDense: enableRowDense || false,
  });
  const [hiddenColumns, setHiddenColumns] = useLocalStorage(tablekey, {});

  // Table state
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnSizing, setColumnSizing] = useState<ColumnSizingState>({});
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(
    () => {
      // Merge saved visibility with initial visibility
      return { ...initialColumnVisibility, ...hiddenColumns };
    },
  );
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const [rowSelection, setRowSelection] = useState({});
  const [pagination, setPagination] = useState({
    pageIndex: initialPagination.pageIndex,
    pageSize: initialPagination.pageSize,
  });
  const [isDialog1Open, dialog1] = useDisclosure(false);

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
      pagination,
    } as ExtendedTableState,
    meta: {
      setTableSettings,
    } as ExtendedTableMeta,
    initialState: {
      pagination: {},
      columnVisibility: {},
    },
    onSortingChange: setSorting,
    onColumnSizingChange: setColumnSizing,
    onColumnVisibilityChange: (updater) => {
      setColumnVisibility((old) => {
        const newState = typeof updater === "function" ? updater(old) : updater;
        setHiddenColumns(newState);
        return newState;
      });
    },
    onColumnFiltersChange: setColumnFilters,
    onExpandedChange: setExpanded,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: enableRowExpansion ? getExpandedRowModel() : undefined,
    getFacetedMinMaxValues: enableFiltering
      ? getFacetedMinMaxValues()
      : undefined,
    getFacetedRowModel: enableFiltering ? getFacetedRowModel() : undefined,
    getFacetedUniqueValues: enableFiltering
      ? getFacetedUniqueValues()
      : undefined,
    getFilteredRowModel: enableFiltering ? getFilteredRowModel() : undefined,
    getGroupedRowModel: getGroupedRowModel(),
    getPaginationRowModel: enablePagination
      ? getPaginationRowModel()
      : undefined,
    getSortedRowModel: enableSorting ? getSortedRowModel() : undefined,
    enableColumnResizing,
    enableRowSelection,
    columnResizeMode: "onChange",
    onPaginationChange: setPagination,
    manualSorting: enableServerSidePagination,
    manualPagination: enableServerSidePagination,
    manualFiltering: enableServerSidePagination,
    autoResetPageIndex: false,
    rowCount: enableServerSidePagination ? rowCount : undefined,
  });
  const showEmptyState =
    !loading &&
    (!data ||
      data.length === 0 ||
      table.getFilteredRowModel().rows.length === 0);
  useEffect(() => {
    if (enableServerSidePagination) {
      console.log("useEffect - sorting or pagination changed", {
        sorting,
        pagination,
      });
      handleLoadData();
    }
  }, [sorting, pagination]);

  const handleLoadData = () => {
    loadData({
      pageSize: pagination.pageSize,
      startRow: pagination.pageIndex,
      searchBy: table.getState().globalFilter ?? "",
      sortCol: sorting.length > 0 ? (sorting[0] as any).id : "",
      sortDir: sorting.length > 0 ? (sorting[0] as any).desc : true,
      totalCount: rowCount || 0,
      filteredTotalCount: rowCount || 0,
    });
  };
  useEffect(() => {
    // 1) current page rows (or full if pagination disabled)
    const rows = (
      enablePagination
        ? table.getPaginationRowModel().rows
        : table.getRowModel().rows
    ).map((r) => r.original as TData);

    onPageRowsChange?.(rows);

    // 2) page info + visible column headers (in order)
    const pageSize = table.getState().pagination?.pageSize ?? rows.length;
    const pageIndex = table.getState().pagination?.pageIndex ?? 0;

    const visibleCols = table.getVisibleLeafColumns().map((c) => ({
      id: c.id,
      header:
        typeof c.columnDef.header === "string"
          ? c.columnDef.header
          : ((c.columnDef as any).label ?? c.id),
    }));

    onPageInfoChange?.({ pageSize, pageIndex, visibleCols });
  }, [
    data,
    enablePagination,
    table,
    table.getState().pagination?.pageIndex,
    table.getState().pagination?.pageSize,
    table.getState().columnVisibility,
    onPageRowsChange,
    onPageInfoChange,
  ]);

  return (
    <div className={clsx("flex h-full w-full flex-col space-y-1", className)}>
      {" "}
      {/* Toolbar section */}
      <Toolbar
        table={table}
        title={title}
        enableView={true}
        filtersConfig={filterConfig}
        onExport={onExport} // ⬅ pass to Toolbar
        exportOptions={exportOptions}
        enableExport={enableExport}
        filterData={filterData}
        setFilterData={setFilterData}
        loadData={handleLoadData}
        enableServerSidePagination={enableServerSidePagination}
      />
      {/* Table */}
      <div
        className={clsx(
          "transition-content flex grow flex-col pt-2",
          tableSettings.enableFullScreen
            ? "overflow-hidden"
            : "px-(--margin-x)",
        )}
      >
        <Card ref={cardRef} className="relative flex grow flex-col">
          <div
            className="table-wrapper h-[calc(100vh-270px)] grow overflow-y-auto"
            style={{
              overflowX:
                cardWidth && cardWidth < table.getCenterTotalSize()
                  ? "auto"
                  : "hidden",
            }}
          >
            <Table
              hoverable
              dense={tableSettings.enableRowDense}
              sticky={tableSettings.enableFullScreen}
              className="text-left rtl:text-right"
              style={{
                width: "100%",
                tableLayout:
                  cardWidth && cardWidth >= table.getCenterTotalSize()
                    ? "fixed"
                    : "auto",
              }}
            >
              <THead className="sticky top-0 z-10">
                {table.getHeaderGroups().map((headerGroup) => (
                  <Tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <Th
                        key={header.id}
                        className="dark:bg-dark-800 dark:text-dark-100 group relative bg-gray-200 py-2 text-[11px] font-semibold text-gray-800 uppercase first:ltr:rounded-tl-lg last:ltr:rounded-tr-lg first:rtl:rounded-tr-lg last:rtl:rounded-tl-lg"
                        style={{
                          width:
                            cardWidth && cardWidth >= table.getCenterTotalSize()
                              ? `${
                                  (header.getSize() /
                                    table.getCenterTotalSize()) *
                                  100
                                }%`
                              : header.getSize(),
                        }}
                      >
                        {header.column.getCanSort() ? (
                          <div
                            className="flex cursor-pointer items-center space-x-3 select-none"
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            <span className="flex-1">
                              {header.isPlaceholder
                                ? null
                                : flexRender(
                                    header.column.columnDef.header,
                                    header.getContext(),
                                  )}
                            </span>
                            <TableSortIcon
                              sorted={header.column.getIsSorted()}
                            />
                          </div>
                        ) : header.isPlaceholder ? null : (
                          flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )
                        )}

                        <div
                          onMouseDown={header.getResizeHandler()}
                          onTouchStart={header.getResizeHandler()}
                          className={clsx(
                            "absolute top-0 bottom-0 cursor-col-resize touch-none transition-all select-none group-hover:w-1.5 group-hover:bg-gray-300 ltr:right-0 rtl:left-0",
                            header.column.getIsResizing()
                              ? "bg-primary-500 w-1.5"
                              : "dark:bg-dark-600 w-0.5 bg-gray-300/40",
                          )}
                        />
                      </Th>
                    ))}
                  </Tr>
                ))}
              </THead>
              <TBody>
                {loading ? (
                  // Show loading state with Circlebar
                  <Tr>
                    <Td
                      colSpan={table.getHeaderGroups()[0]?.headers.length || 1}
                      className="h-[calc(100vh-275px)] py-6 text-center hover:bg-white"
                    >
                      <div className="flex flex-col items-center justify-center space-y-3">
                        <Circlebar
                          size={8}
                          strokeWidth={8}
                          color="primary"
                          isIndeterminate
                        />
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Loading...
                        </span>
                      </div>
                    </Td>
                  </Tr>
                ) : showEmptyState ? (
                  // Show empty state when no data and not loading
                  <Tr>
                    <Td
                      colSpan={table.getHeaderGroups()[0]?.headers.length || 1}
                      className="h-[calc(100vh-275px)] py-6 text-center hover:bg-white"
                    >
                      <div className="flex flex-col items-center">
                        <DocumentMagnifyingGlassIcon className="size-10 text-gray-400" />
                        <h3 className="mt-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                          {emptyMessage}
                        </h3>

                        {enableDeepSearch && deepSearchColumns.length > 0 && (
                          <>
                            <div onClick={dialog1.open} className="py-3">
                              <span className="text-primary-500 dark:text-primary-400 cursor-pointer text-xs font-normal hover:underline">
                                Click here to perform Deep Search?
                              </span>
                            </div>
                            <DialogBox
                              title="Deep Search"
                              isOpen={isDialog1Open}
                              onClose={dialog1.close}
                              size="sm"
                              onSave={dialog1.close}
                              saveButtonLabel="Search"
                            >
                              <>
                                <div className="mb-3 text-sm text-gray-500 dark:text-gray-400">
                                  Select which columns to do a keyword search in
                                  across all the past data.
                                </div>
                                <div>
                                  {deepSearchColumns.map((columnId) => {
                                    const column = columns.find(
                                      (col) => col.id === columnId,
                                    );
                                    const label =
                                      (column as any)?.label ||
                                      column?.header ||
                                      columnId;

                                    return (
                                      <div
                                        key={columnId}
                                        className="flex items-center space-x-2 py-1"
                                      >
                                        <Checkbox id={`column-${columnId}`} />
                                        <label
                                          htmlFor={`column-${columnId}`}
                                          className="cursor-pointer text-sm text-gray-600 dark:text-gray-400"
                                        >
                                          {typeof label === "string"
                                            ? label
                                            : columnId}
                                        </label>
                                      </div>
                                    );
                                  })}
                                </div>
                              </>
                            </DialogBox>
                          </>
                        )}
                      </div>
                    </Td>
                  </Tr>
                ) : (
                  // Show actual data rows
                  table.getRowModel().rows.map((row) => {
                    return (
                      <Fragment key={row.id}>
                        <Tr
                          className={clsx(
                            "dark:border-b-dark-500 relative border-y border-transparent border-b-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800",
                            row.getIsExpanded() && "border-dashed",
                          )}
                        >
                          {row.getVisibleCells().map((cell) => (
                            <Td
                              key={cell.id}
                              className={clsx(
                                "dark:text-dark-50 relative truncate bg-white text-[11px] leading-tight font-normal text-gray-800",
                                cardSkin === "shadow"
                                  ? "dark:bg-dark-700"
                                  : "dark:bg-dark-900",
                              )}
                              style={{
                                width:
                                  cardWidth &&
                                  cardWidth >= table.getCenterTotalSize()
                                    ? `${
                                        (cell.column.getSize() /
                                          table.getCenterTotalSize()) *
                                        100
                                      }%`
                                    : cell.column.getSize(),
                              }}
                            >
                              {flexRender(
                                cell.column.columnDef.cell,
                                cell.getContext(),
                              )}
                            </Td>
                          ))}
                        </Tr>
                        {/* Expanded row - Only render on mobile & tablet */}
                        {lgAndDown && (
                          <tr>
                            <td
                              colSpan={row.getVisibleCells().length}
                              className="p-0"
                            >
                              <Collapse in={row.getIsExpanded()}>
                                {/* <SubRowComponent row={row} cardWidth={cardWidth} /> */}
                              </Collapse>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })
                )}
              </TBody>
            </Table>
          </div>
          {
            <div
              className={clsx(
                "px-4 pt-4 pb-4 sm:px-5 sm:pt-4",
                tableSettings.enableFullScreen && "dark:bg-dark-800 bg-gray-50",
              )}
            >
              <PaginationSection
                table={table}
                enableServerSidePagination={enableServerSidePagination}
                rowCount={rowCount || 0}
              />
            </div>
          }
        </Card>
      </div>
      {/* Footer */}
      {footer && <div>{footer}</div>}
    </div>
  );
}
