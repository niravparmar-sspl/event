import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";
import { MagnifyingGlassIcon } from "@heroicons/react/20/solid";
import clsx from "clsx";
import { useEffect, useRef, ElementType, ReactElement, useState } from "react";

// Local Imports
import { Badge, Button, Input } from "@/components/ui";
import { useFuse } from "@/hooks";
import { ResponsiveFilter } from "./ResponsiveFilter";
import { useBreakpointsContext } from "@/app/contexts/breakpoint/context";
import { Column } from "@tanstack/react-table";
import { XCircleIcon, XMarkIcon } from "@heroicons/react/24/outline";

// ----------------------------------------------------------------------

interface FilterOption {
  [key: string]: any;
  icon?: ElementType;
}

interface DropdownFilterProps {
  column: Column<any>;
  title: string;
  options: FilterOption[];
  labelField?: string;
  valueField?: string;
  Icon?: ElementType;
  renderPrefix?: (item: FilterOption, selected: boolean) => ReactElement;
  placeholder?: string;
  defaultValue?: string;
  selectedValue?: string;
  onChange?: (value: string | undefined) => void;
}

export function DropdownFilter({
  column,
  title,
  options,
  labelField = "label",
  valueField = "value",
  Icon,
  renderPrefix,
  placeholder,
  defaultValue,
  selectedValue,
  onChange
}: DropdownFilterProps) {

  
  // Current filter state for this column
  const Value = column?.getFilterValue() as string;
  const [ddlValue, setddlValue] = useState<string | undefined>(selectedValue || Value);

  const selectedItem = options?.find((o: FilterOption) =>
    o[valueField as string] === (ddlValue)
  );

  // Clear filter on unmount
  useEffect(() => {
      if (selectedValue) {
        column?.setFilterValue(selectedValue);
      }
  }, [selectedValue, column]);

  return (
    <ResponsiveFilter
      buttonContent={
        <>
          {Icon && <Icon className="size-4" />}
          <span>{title}</span>

          {selectedItem && selectedItem[valueField as string] !== defaultValue && (
            <>
              <div className="h-full w-px bg-gray-300 dark:bg-dark-450" />
              <Badge className="gap-1">
                {selectedItem.icon && <selectedItem.icon className="size-4 stroke-1" />}
                <span>{selectedItem[labelField as string]}</span>
                <XMarkIcon 
                  className="size-4 stroke-1 cursor-pointer text-gray-600 hover:text-gray-800 dark:hover:text-dark-200" 
                  onClick={(e) => {
                    e.stopPropagation();
                    setddlValue(undefined);
                    //column?.setFilterValue(undefined);
                    onChange?.(undefined);
                  }}
                />
              </Badge>
            </>
          )}
        </>
      }
    >
      <SelectFilter
        {...{
          column,
          title,
          options,
          labelField,
          valueField,
          renderPrefix,
          placeholder,
          selectedValue,
          onChange: (value) => {
            setddlValue(value);
            onChange?.(value);
          }
        }}
      />
    </ResponsiveFilter>
  );
}

// ----------------------------------------------------------------------

function SelectFilter({
  column,
  title,
  options,
  labelField = "label",
  valueField = "value",
  renderPrefix,
  placeholder,
  selectedValue,
  onChange
}: DropdownFilterProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Current filter state for this column
  const Value = column?.getFilterValue() as string;
  const selectedItem = options?.find((o: FilterOption) =>
    o[valueField as string] === (Value || selectedValue)
  );

  const { result: filteredItems, query, setQuery } = useFuse(options, {
    keys: [labelField as string],
    threshold: 0.2,
    matchAllOnEmptyQuery: true,
  });

  const { smAndUp } = useBreakpointsContext();

  useEffect(() => {
    if (smAndUp && inputRef.current) {
      inputRef.current.focus();
    }
  }, [smAndUp]);

  return (
    <Combobox
      value={selectedItem || null}
      onChange={
        (item) => {onChange?.(item?.value ?? undefined);}
      }
    >
      <div className="relative flex flex-col h-[366px] sm:h-auto sm:max-h-80 sm:w-56">
        <div className="relative bg-gray-100 py-1 dark:bg-dark-900">
          <ComboboxInput
            as={Input}
            className="border-none"
            ref={inputRef}
            autoComplete="new"
            placeholder={placeholder || title}
            displayValue={(item: FilterOption) => item ? item[labelField as string] : ""}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setQuery(e.target.value)
            }
            prefix={<MagnifyingGlassIcon className="size-4" />}
          />
        </div>

        <ComboboxOptions
          static
          className="h-auto w-full overflow-y-auto py-1 outline-hidden"
        >
          {filteredItems.length === 0 && query !== "" ? (
            <div className="px-2.5 py-2 text-gray-800 dark:text-dark-100">
              Nothing found for {query}
            </div>
          ) : (
            filteredItems.map(({ item, refIndex }: any) => (
              <ComboboxOption
                key={refIndex}
                className={({ focus }: { focus: boolean }) =>
                  clsx(
                    "cursor-pointer select-none px-2.5 py-2 text-gray-800 transition-colors dark:text-dark-100",
                    focus && "bg-gray-100 dark:bg-dark-600"
                  )
                }
                value={item}
              >
                {({ selected }: { selected: boolean }) => (
                  <div className="flex min-w-0 items-center gap-2">
                    {item.icon && <item.icon className="size-4.5 stroke-1" />}
                    {renderPrefix && renderPrefix(item, selected)}
                    <span className={clsx(
                      "block truncate text-xs-plus",
                      selected ? "font-medium" : "font-normal"
                    )}>
                      {item[labelField as string]}
                    </span>
                  </div>
                )}
              </ComboboxOption>
            ))
          )}
        </ComboboxOptions>

        {false && (
          <Button
            onClick={() => {
              column?.setFilterValue(undefined);
            }}
            className="w-full shrink-0 rounded-none"
          >
            Clear Filter
          </Button>
        )}
      </div>
    </Combobox>
  );
}
