import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { useState, ElementType, ReactElement } from "react";

// Local Imports
import { Badge, Input } from "@/components/ui";
import { ResponsiveFilter } from "./ResponsiveFilter";
import { useBreakpointsContext } from "@/app/contexts/breakpoint/context";
import { Column } from "@tanstack/react-table";

// ----------------------------------------------------------------------

interface TextboxFilterProps {
  column: Column<any>;
  title: string;
  Icon?: ElementType;
  placeholder?: string;
  defaultValue?: string;
  selectedValue?: string;
  inputType?: string;
  onChange?: (value: string | undefined) => void;
}

export function TextboxFilter({
  column,
  title,
  Icon,
  placeholder,
  defaultValue,
  selectedValue,
  inputType = "text",
  onChange
}: TextboxFilterProps) {
  
  // Current filter state for this column
  const Value = column?.getFilterValue() as string;
  const [textValue, setTextValue] = useState<string>(selectedValue || Value || "");

  return (
    <ResponsiveFilter
      buttonContent={
        <>
          {Icon && <Icon className="size-4" />}
          <span>{title}</span>

          {textValue && textValue !== defaultValue && (
            <>
              <div className="h-full w-px bg-gray-300 dark:bg-dark-450" />
              <Badge className="gap-1">
                <span className="max-w-20 truncate">{textValue}</span>
                <XMarkIcon 
                  className="size-4 stroke-1 cursor-pointer text-gray-600 hover:text-gray-800 dark:hover:text-dark-200" 
                  onClick={(e) => {
                    e.stopPropagation();
                    setTextValue("");
                    onChange?.(undefined);
                  }}
                />
              </Badge>
            </>
          )}
        </>
      }
    >
      <TextInputFilter
        {...{
          column,
          title,
          placeholder,
          selectedValue: textValue,
          inputType,
          onChange: (value) => {
            setTextValue(value || "");
            onChange?.(value);
          }
        }}
      />
    </ResponsiveFilter>
  );
}

// ----------------------------------------------------------------------

function TextInputFilter({
  column,
  title,
  placeholder,
  selectedValue,
  inputType = "text",
  onChange
}: Omit<TextboxFilterProps, 'Icon' | 'defaultValue'>) {
  
  const { smAndUp } = useBreakpointsContext();
  const [inputValue, setInputValue] = useState<string>(selectedValue || "");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    onChange?.(value || undefined);
  };

  const handleClear = () => {
    setInputValue("");
    onChange?.(undefined);
  };

  return (
    <div className="relative flex flex-col h-[366px] sm:h-auto sm:max-h-80 sm:w-56">
      <div className="relative bg-gray-100 py-1 dark:bg-dark-900">
        <Input
          className="border-none"
          autoComplete="new"
          placeholder={placeholder || title}
          value={inputValue}
          type={inputType}
          onChange={handleInputChange}
          prefix={<MagnifyingGlassIcon className="size-4" />}
          suffix={
            inputValue && (
              <button
                type="button"
                onClick={handleClear}
                className="flex items-center justify-center size-6 rounded-full hover:bg-gray-200 dark:hover:bg-dark-600 transition-colors"
                title="Clear"
              >
                <XMarkIcon className="size-4 text-gray-400" />
              </button>
            )
          }
        />
      </div>

      {/* Clear button at bottom */}
      {false && (
        <div className="border-t border-gray-200 dark:border-dark-600 p-2">
          <button
            onClick={handleClear}
            className="w-full px-3 py-2 text-xs text-gray-600 dark:text-dark-300 hover:bg-gray-100 dark:hover:bg-dark-600 rounded transition-colors"
          >
            Clear Filter
          </button>
        </div>
      )}
    </div>
  );
}
