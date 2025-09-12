import { Table } from "@tanstack/react-table";
import clsx from "clsx";
import { useRef, useState } from "react";
import { Button } from "../Button";
import { Input } from "../Form";
import {
  CheckCircleIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  ArrowDownTrayIcon,
  ChevronUpDownIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  Transition,
} from "@headlessui/react";
import { TableConfig } from "./TableConfig";
import { FacedtedFilter } from "@/components/shared/table/FacedtedFilter";
import { DropdownFilter } from "@/components/shared/table/DropdownFilter";
import { TextboxFilter } from "@/components/shared/table/TextboxFilter";
import { useBreakpointsContext } from "@/app/contexts/breakpoint/context";
import { DateFilter } from "@/components/shared/table/DateFilter";
import { DateOption } from "flatpickr/dist/types/options";

interface FilterOption {
  label: string;
  value: string | number;
}
export interface ExportOption {
  label: string;
  format: string;
  onClick: (format: string) => void;
}
export interface FilterConfig {
  id: string;
  title: string;
  type: "select" | "multiselect" | "daterange" | "text" | "number";
  options?: FilterOption[];
  columnId?: string;
  defaultValue?: string | number | string[];
  selectedValue?: string | number | string[] | number[];
}

export interface ToolbarProps<TData> {
  table: Table<TData>;
  title?: string;
  enableSearch?: boolean;
  enableFilters?: boolean;
  enableExport?: boolean;
  exportOptions?: ExportOption[];
  enableActions?: boolean;
  enableView?: boolean;
  filtersConfig?: FilterConfig[];
  enableServerSidePagination: boolean;
  filterData?: Record<string, any>;
  onExport?: (format: string) => void;
  setFilterData?: React.Dispatch<React.SetStateAction<Record<string, any>>>;
  loadData?: () => void;
}

export function Toolbar<TData>({
  table,
  title = "Report",
  enableSearch = true,
  enableFilters = true,
  enableExport = true,
  exportOptions = [],
  enableActions = false,
  enableView = false,
  filtersConfig = [],
  onExport,
  enableServerSidePagination = false,
  filterData = {},
  setFilterData,
  loadData,
}: ToolbarProps<TData>) {
  // Default export options if none provided
  const { lgAndDown } = useBreakpointsContext();

  const defaultExportOptions: ExportOption[] = [
    {
      label: "Export to CSV",
      format: "csv",
      onClick: (format) =>
        onExport?.(format) || console.log(`Export to ${format}`),
    },
    {
      label: "Export to Excel",
      format: "excel",
      onClick: (format) =>
        onExport?.(format) || console.log(`Export to ${format}`),
    },
    {
      label: "Export to PDF",
      format: "pdf",
      onClick: (format) =>
        onExport?.(format) || console.log(`Export to ${format}`),
    },
  ];

  const finalExportOptions =
    exportOptions.length > 0 ? exportOptions : defaultExportOptions;

  const isFullScreenEnabled =
    table.getState().tableSettings?.enableFullScreen || false;
  const [showFilters, setShowFilters] = useState(() => {
    return (
      enableFilters &&
      filtersConfig.some(
        (f) => f.selectedValue !== undefined && f.selectedValue !== "",
      )
    );
  });
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [buttonStyle, setButtonStyle] = useState(false);
  const handleFilterChange = (columnId: string, value: any) => {
    if (setFilterData) {
      setFilterData((prev) => {
        const newFilters = { ...prev };
        if (
          value === undefined ||
          value === null ||
          value === "" ||
          (Array.isArray(value) && value.length === 0)
        ) {
          newFilters[columnId] = undefined;
        } else {
          newFilters[columnId] = value;
        }
        return newFilters;
      });
    }
    setButtonStyle(true);
  };

  const applyFilters = () => {
    setButtonStyle(false);
    if (loadData) {
      loadData();
    }
    console.log("Applied Filters:", filterData);
  };

  return (
    <div className="table-toolbar">
      <div
        className={clsx(
          "transition-content flex items-center justify-between gap-4",
          isFullScreenEnabled ? "px-4 sm:px-5" : "px-(--margin-x) pt-5",
        )}
      >
        {/* Report Title */}
        <div className="min-w-0">
          <h3 className="dark:text-dark-50 truncate text-xl font-medium tracking-wide text-gray-800">
            {title}
          </h3>
        </div>

        {/* Search box & action buttons */}

        <div className="flex flex-wrap items-center gap-2">
          {/* Search */}
          {enableSearch && (
            <div className="max-w-xs flex-1">
              <Input
                placeholder="Search here..."
                value={(table.getState().globalFilter as string) ?? ""}
                onChange={(e) => {
                  table.setGlobalFilter(e.target.value);
                  if (enableServerSidePagination) {
                    if (typingTimeoutRef.current) {
                      clearTimeout(typingTimeoutRef.current);
                    }
                    typingTimeoutRef.current = setTimeout(() => {
                      if (loadData) {
                        table.setPageIndex(0);
                        loadData();
                      }
                    }, 500);
                  }
                }}
                prefix={
                  <MagnifyingGlassIcon className="size-4 text-gray-400" />
                }
                suffix={
                  <Button
                    variant="flat"
                    isIcon
                    className={`size-6 rounded-full p-0 transition-opacity ${
                      (table.getState().globalFilter as string)
                        ? "cursor-pointer opacity-100"
                        : "pointer-events-none cursor-default opacity-0"
                    }`}
                    onClick={() => table.setGlobalFilter("")}
                    title="Clear search"
                    aria-label="Clear search"
                  >
                    <XMarkIcon className="size-4 text-gray-400" />
                  </Button>
                }
                classNames={{
                  input: "text-xs",
                }}
              />
            </div>
          )}

          {/* Filter Toggle Button */}
          {enableFilters && filtersConfig.length > 0 && (
            <Button
              variant="outlined"
              className={clsx(
                "gap-2 px-3 text-xs transition-all duration-200 ease-in-out",
                showFilters &&
                  "border-primary-600 ring-primary-500/50 dark:border-primary-500 ring-3",
              )}
              onClick={() => setShowFilters(!showFilters)}
              title={showFilters ? "Hide Filters" : "Show Filters"}
              aria-label={showFilters ? "Hide Filters" : "Show Filters"}
              aria-expanded={showFilters}
            >
              <FunnelIcon className="size-4" />
              <span>Filter</span>
            </Button>
          )}

          {/* Export Button */}
          {enableExport && (
            <Menu as="div" className="relative">
              <MenuButton
                as={Button}
                variant="outlined"
                className={clsx(
                  "h-8 rounded-md text-xs",
                  lgAndDown ? "px-2" : "gap-2 px-3",
                )}
                title="Export"
                aria-label="Export"
              >
                <ArrowDownTrayIcon className="size-4" />
                {!lgAndDown && <span>Export</span>}
                {!lgAndDown && <ChevronUpDownIcon className="size-4" />}
              </MenuButton>

              <Transition
                as={MenuItems}
                enter="transition ease-out"
                enterFrom="opacity-0 translate-y-2"
                enterTo="opacity-100 translate-y-0"
                leave="transition ease-in"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-2"
                className="dark:border-dark-500 dark:bg-dark-700 absolute z-100 mt-1.5 min-w-[10rem] rounded-lg border border-gray-300 bg-white py-1 whitespace-nowrap shadow-lg shadow-gray-200/50 outline-hidden focus-visible:outline-hidden ltr:right-0 rtl:left-0 dark:shadow-none"
              >
                {finalExportOptions.map((option, index) => (
                  <MenuItem key={index}>
                    {({ focus }) => (
                      <button
                        onClick={() => option.onClick(option.format)}
                        className={clsx(
                          "flex h-9 w-full cursor-pointer items-center px-3 tracking-wide outline-hidden transition-colors",
                          focus &&
                            "dark:bg-dark-600 dark:text-dark-100 bg-gray-100 text-gray-800",
                        )}
                      >
                        <span>{option.label}</span>
                      </button>
                    )}
                  </MenuItem>
                ))}
              </Transition>
            </Menu>
          )}

          {/* View Button */}
          {enableView && <TableConfig<TData> table={table} />}
        </div>
      </div>

      {/* Filter Controls */}
      {enableFilters && filtersConfig.length > 0 && (
        <div
          className={clsx(
            "overflow-hidden transition-all duration-300 ease-in-out",
            showFilters ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
          )}
        >
          <div
            className={clsx(
              "flex min-h-[40px] transform flex-wrap items-center gap-2 pt-2 pb-1 transition-all duration-300 ease-in-out",
              isFullScreenEnabled ? "px-4 sm:px-5" : "px-(--margin-x)",
              showFilters
                ? "translate-y-0 scale-100"
                : "-translate-y-2 scale-95",
            )}
          >
            {filtersConfig.map((filter, index) => {
              const column = table.getColumn(filter.columnId!);

              if (!column) {
                console.warn(
                  `Column "${filter.columnId}" not found for filter "${filter.title}"`,
                );
                return null;
              }

              const filterElement = (() => {
                if (filter.type === "select") {
                  return (
                    <DropdownFilter
                      key={filter.id}
                      title={filter.title}
                      column={column}
                      options={filter.options || []}
                      placeholder={filter.title}
                      defaultValue={filter.defaultValue as string | undefined}
                      selectedValue={filter.selectedValue as string | undefined}
                      onChange={(val) =>
                        handleFilterChange(filter.columnId!, val)
                      }
                    />
                  );
                }

                if (filter.type === "multiselect") {
                  return (
                    <FacedtedFilter
                      key={filter.id}
                      title={filter.title}
                      column={column}
                      options={filter.options || []}
                      defaultValue={filter.defaultValue as string[]}
                      selectedValue={filter.selectedValue as string[]}
                      onChange={(val) =>
                        handleFilterChange(filter.columnId!, val)
                      }
                    />
                  );
                }

                if (filter.type === "text" || filter.type === "number") {
                  return (
                    <TextboxFilter
                      key={filter.id}
                      title={filter.title}
                      column={column}
                      placeholder={filter.title}
                      defaultValue={filter.defaultValue as string | undefined}
                      selectedValue={filter.selectedValue as string | undefined}
                      inputType={filter.type}
                      onChange={(val) =>
                        handleFilterChange(filter.columnId!, val)
                      }
                    />
                  );
                }

                if (filter.type === "daterange") {
                  return (
                    <DateFilter
                      key={filter.id}
                      title={filter.title}
                      column={column}
                      selectedValue={filter.selectedValue as DateOption[]}
                      onChange={(val) =>
                        handleFilterChange(filter.columnId!, val)
                      }
                      config={{
                        maxDate: new Date(
                          new Date().setDate(new Date().getDate() + 1),
                        ),
                        mode: "range",
                      }}
                    />
                  );
                }

                return null;
              })();

              return (
                <div
                  key={filter.id}
                  className={clsx(
                    "transform transition-all duration-300 ease-in-out",
                    showFilters
                      ? "translate-y-0 scale-100 opacity-100"
                      : "translate-y-4 scale-95 opacity-0",
                  )}
                  style={{
                    transitionDelay: showFilters ? `${index * 50}ms` : "0ms",
                  }}
                >
                  {filterElement}
                </div>
              );
            })}

            <Button
              variant="outlined"
              className={clsx(
                "h-8 gap-2 px-3 text-xs transition-all duration-500 ease-in-out",
                showFilters
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-4 scale-95 opacity-0",
                buttonStyle &&
                  "text-primary-600 dark:text-primary-400 border-primary-600 dark:border-primary-500",
              )}
              style={{ transitionDelay: showFilters ? "200ms" : "0ms" }}
              onClick={applyFilters}
              title={"Apply"}
            >
              <CheckCircleIcon className="size-4" />
              <span>Apply</span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
