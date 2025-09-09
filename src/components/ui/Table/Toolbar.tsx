import { Table } from '@tanstack/react-table';
import clsx from 'clsx';
import { useState } from 'react';
import { Button } from '../Button';
import { Input } from '../Form';
import {
  CheckCircleIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { TableConfig } from './TableConfig';
import { FacedtedFilter } from '@/components/shared/table/FacedtedFilter';
import { DropdownFilter } from '@/components/shared/table/DropdownFilter';
import { TextboxFilter } from '@/components/shared/table/TextboxFilter';

interface FilterOption {
  label: string;
  value: string | number;
}

export interface FilterConfig {
  id: string;
  title: string;
  type: 'select' | 'multiselect' | 'daterange' | 'text' | 'number';
  options?: FilterOption[];
  columnId?: string;
  defaultValue?: string | number | string[];
  selectedValue?: string | number | string[];
}

export interface ToolbarProps<TData> {
  table: Table<TData>;
  title?: string;
  enableSearch?: boolean;
  enableFilters?: boolean;
  enableExport?: boolean;
  enableActions?: boolean;
  enableView?: boolean;
  filtersConfig?: FilterConfig[];
}

export function Toolbar<TData>({
  table,
  title = 'Report',
  enableSearch = true,
  enableFilters = true,
  enableExport = true,
  enableActions = false,
  enableView = false,
  filtersConfig = [],
}: ToolbarProps<TData>) {
  const isFullScreenEnabled = table.getState().tableSettings?.enableFullScreen || false;
  const [showFilters, setShowFilters] = useState(() => {
    return (
      enableFilters &&
      filtersConfig.some((f) => f.selectedValue !== undefined && f.selectedValue !== '')
    );
  });

  const [pendingFilters, setPendingFilters] = useState<Record<string, any>>({});
  const [buttonStyle, setButtonStyle] = useState(false);
  const handleFilterChange = (columnId: string, value: any) => {
    setPendingFilters((prev) => {
      const newFilters = { ...prev };
      if (value === undefined || value === null || value === '') {
        newFilters[columnId] = undefined;
      } else {
        newFilters[columnId] = value;
      }
      return newFilters;
    });
    setButtonStyle(true);
  };
  const applyFilters = () => {
    Object.entries(pendingFilters).forEach(([colId, val]) => {
      table.getColumn(colId)?.setFilterValue(val ?? undefined);
    });
    setButtonStyle(false);
    console.log('Applied Filters:', pendingFilters);
  };

  // Check if there are any active filters
  const hasActiveFilters = filtersConfig.some((filter) => {
    const column = table.getColumn(filter.columnId!);
    return column?.getFilterValue() !== undefined;
  });

  return (
    <div className="table-toolbar">
      <div
        className={clsx(
          'transition-content flex items-center justify-between gap-4',
          isFullScreenEnabled ? 'px-4 sm:px-5' : 'px-(--margin-x) pt-5',
        )}
      >
        {/* Report Title */}
        <div className="min-w-0">
          <h3 className="text-xl font-medium tracking-wide truncate text-gray-800 dark:text-dark-50 ">
            {title}
          </h3>
        </div>

        {/* Search box & action buttons */}

        <div className="flex flex-wrap items-center gap-2">
          {/* Search */}
          {enableSearch && (
            <div className="flex-1 max-w-xs">
              <Input
                placeholder="Search here..."
                value={(table.getState().globalFilter as string) ?? ''}
                onChange={(e) => table.setGlobalFilter(e.target.value)}
                prefix={<MagnifyingGlassIcon className="size-4 text-gray-400" />}
                suffix={
                  <Button
                    variant="flat"
                    isIcon
                    className={`size-6 rounded-full p-0 transition-opacity ${
                      (table.getState().globalFilter as string)
                        ? 'opacity-100 cursor-pointer'
                        : 'opacity-0 cursor-default pointer-events-none'
                    }`}
                    onClick={() => table.setGlobalFilter('')}
                    title="Clear search"
                    aria-label="Clear search"
                  >
                    <XMarkIcon className="size-4 text-gray-400" />
                  </Button>
                }
                classNames={{
                  input: 'text-xs',
                }}
              />
            </div>
          )}

          {/* Filter Toggle Button */}
          {enableFilters && filtersConfig.length > 0 && (
            <Button
              variant="outlined"
              className={clsx(
                'text-xs gap-2 px-3 transition-all duration-200 ease-in-out',
                hasActiveFilters &&
                  showFilters &&
                  'border-primary-600 ring-primary-500/50 dark:border-primary-500 ring-3',
              )}
              onClick={() => setShowFilters(!showFilters)}
              title={showFilters ? 'Hide Filters' : 'Show Filters'}
              aria-label={showFilters ? 'Hide Filters' : 'Show Filters'}
              aria-expanded={showFilters}
            >
              <FunnelIcon className="size-4" />
              <span>Filter</span>
            </Button>
          )}

          {/* View Button */}
          {enableView && <TableConfig<TData> table={table} />}
        </div>
      </div>

      {/* Filter Controls */}
      {enableFilters && filtersConfig.length > 0 && (
        <div
          className={clsx(
            'overflow-hidden transition-all duration-300 ease-in-out',
            showFilters ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
          )}
        >
          <div
            className={clsx(
              'flex flex-wrap items-center gap-2 pt-2 pb-1 min-h-[40px] transform transition-all duration-300 ease-in-out',
              isFullScreenEnabled ? 'px-4 sm:px-5' : 'px-(--margin-x)',
              showFilters ? 'translate-y-0 scale-100' : '-translate-y-2 scale-95',
            )}
          >
            {filtersConfig.map((filter, index) => {
              const column = table.getColumn(filter.columnId!);

              if (!column) {
                console.warn(`Column "${filter.columnId}" not found for filter "${filter.title}"`);
                return null;
              }

              const filterElement = (() => {
                if (filter.type === 'select') {
                  return (
                    <DropdownFilter
                      key={filter.id}
                      title={filter.title}
                      column={column}
                      options={filter.options || []}
                      placeholder={filter.title}
                      defaultValue={filter.defaultValue as string | undefined}
                      selectedValue={filter.selectedValue as string | undefined}
                      onChange={(val) => handleFilterChange(filter.columnId!, val)}
                    />
                  );
                }

                if (filter.type === 'multiselect') {
                  return (
                    <FacedtedFilter
                      key={filter.id}
                      title={filter.title}
                      column={column}
                      options={filter.options || []}
                      defaultValue={filter.defaultValue as string[]}
                      selectedValue={filter.selectedValue as string[]}
                      onChange={(val) => handleFilterChange(filter.columnId!, val)}
                    />
                  );
                }

                if (filter.type === 'text' || filter.type === 'number') {
                  return (
                    <TextboxFilter
                      key={filter.id}
                      title={filter.title}
                      column={column}
                      placeholder={filter.title}
                      defaultValue={filter.defaultValue as string | undefined}
                      selectedValue={filter.selectedValue as string | undefined}
                      inputType={filter.type}
                      onChange={(val) => handleFilterChange(filter.columnId!, val)}
                    />
                  );
                }

                return null;
              })();

              return (
                <div
                  key={filter.id}
                  className={clsx(
                    'transform transition-all duration-300 ease-in-out',
                    showFilters
                      ? 'translate-y-0 opacity-100 scale-100'
                      : 'translate-y-4 opacity-0 scale-95',
                  )}
                  style={{
                    transitionDelay: showFilters ? `${index * 50}ms` : '0ms',
                  }}
                >
                  {filterElement}
                </div>
              );
            })}

            <Button
              variant="outlined"
              className={clsx(
                'text-xs gap-2 h-8 px-3 transition-all duration-500 ease-in-out',
                showFilters
                  ? 'translate-y-0 opacity-100 scale-100'
                  : 'translate-y-4 opacity-0 scale-95',
                buttonStyle &&
                  'text-primary-600 dark:text-primary-400 border-primary-600 dark:border-primary-500',
              )}
              style={{ transitionDelay: showFilters ? '200ms' : '0ms' }}
              onClick={applyFilters}
              title={'Apply'}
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
