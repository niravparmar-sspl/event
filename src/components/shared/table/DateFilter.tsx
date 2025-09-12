// Import Dependencies
import { useCallback, useEffect, useState } from "react";
import { CalendarIcon } from "@heroicons/react/20/solid";
import clsx from "clsx";
import dayjs from "dayjs";
import { Column } from "@tanstack/react-table";
import React from "react";

// Local Imports
import { Badge, Button } from "@/components/ui";
import { useLocaleContext } from "@/app/contexts/locale/context";
import { DatePicker } from "../form/Datepicker";
import { useBreakpointsContext } from "@/app/contexts/breakpoint/context";
import { ResponsiveFilter } from "./ResponsiveFilter";
import { BaseOptions, DateOption } from "../form/Flatpickr";
import { XMarkIcon } from "@heroicons/react/24/outline";
// ----------------------------------------------------------------------

export const DateFilter = React.memo(({
  column,
  title,
  config,
  selectedValue,
  onChange,
}: {
  column: Column<any>;
  title: string;
  config: Partial<BaseOptions>;
  selectedValue?: DateOption[];
  onChange?: (value: DateOption[]) => void;
}) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  
  useEffect(() => {
      if (selectedValue) {
        column?.setFilterValue(selectedValue);
      }
  }, [selectedValue, column]);

  const { smAndDown } = useBreakpointsContext();
  const selectedValues = column?.getFilterValue() as DateOption[] | undefined;
  const [dateValue, setdateValue] = useState<DateOption[]>(selectedValues || selectedValue || []);
  const { locale } = useLocaleContext();
  
  const handleDateChange = useCallback((date: Date[]) => {
    if (date.length === 0) {
      //column.setFilterValue([null, null]);
      setdateValue([]);
      onChange?.([]);
    }
    if (date.length === 2) {
      //column.setFilterValue([date[0].getTime(), date[1].getTime()]);
      setdateValue([date[0].getTime(), date[1].getTime()]);
      onChange?.([date[0].getTime(), date[1].getTime()]);
    }
  }, [column]);

  return (
    <ResponsiveFilter
      buttonContent={
        <>
          <CalendarIcon className="size-4" />
          <span> {title}</span>

          {dateValue && dateValue.length > 0 && (
            <>
              <div className="dark:bg-dark-450 h-full w-px bg-gray-300" />
              <Badge className="gap-1">
              <span>
                {dayjs(dateValue[0]).locale(locale).format("DD MMM YYYY")}{" "}
                -{" "}
                {dayjs(dateValue[1]).locale(locale).format("DD MMM YYYY")}
              </span>
              <XMarkIcon 
                  className="size-4 stroke-1 cursor-pointer text-gray-600 hover:text-gray-800 dark:hover:text-dark-200" 
                  onClick={(e) => {
                    e.stopPropagation();
                    column.setFilterValue(undefined);
                    setdateValue([]);
                    onChange?.([]);
                  }}
                />
              </Badge>
            </>
          )}
        </>
      }
    >
      <div
        className={clsx(
          "mx-auto flex w-full items-center justify-between",
          smAndDown
            ? "dark:border-dark-500 mt-1 mb-2 h-10 w-full max-w-xs border-b border-gray-200 py-3"
            : "bg-gray-150 dark:bg-dark-900 px-2.5 py-2",
        )}
      >
        <p className="dark:text-dark-50 truncate text-start text-base font-medium text-gray-800 sm:py-1 sm:text-sm">
          {title}
        </p>
        {selectedValues && (
          <Button
            onClick={() => column?.setFilterValue(undefined)}
            className="h-7 px-3 text-xs"
          >
            Clear
          </Button>
        )}
      </div>

      <div className="max-sm:mx-auto max-sm:[&_.is-calendar]:w-80 max-sm:[&_.is-calendar]:max-w-none">
        <DatePicker
          isCalendar
          value={selectedValues ?? ""}
          onChange={handleDateChange}
          options={config}
        />
      </div>
    </ResponsiveFilter>
  );
});
