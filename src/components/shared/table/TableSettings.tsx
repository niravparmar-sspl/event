// Import Dependencies
import { Table } from "@tanstack/react-table";
import invariant from "tiny-invariant";

// Local Imports
import { Button, Checkbox } from "@/components/ui";
// ----------------------------------------------------------------------

export interface TableSettings {
  enableFullScreen?: boolean;
  enableRowDense?: boolean;
  enableColumnFilters?: boolean;
  enableSorting?: boolean;
}

export function TableSettings({ table }: { table: Table<any> }) {
  const tableSettings = table.getState().tableSettings;
  const setTableSettings = table.options.meta?.setTableSettings;

  invariant(tableSettings, "tableSettings is required");
  invariant(setTableSettings, "setTableSettings is required");

  return (
    <>

      <div className="dark:text-dark-100 mt-3 flex max-h-[50vh] flex-col space-y-2 overflow-y-auto overscroll-y-contain px-3 pb-3 text-gray-600">
        {table.getAllColumns().filter((column) => {
            return column.getCanHide();
          })
          //.getVisibleLeafColumns()
          .map((column) => (
            <div
              className="flex items-center justify-between ltr:-mr-2 rtl:-ml-2"
              key={column.id}
            >
              <Checkbox
                label={column?.columnDef?.label || column.id}
                checked={column.getIsVisible()}
                onChange={column.getToggleVisibilityHandler()}
                className="size-4.5"
              />
              
            </div>
          ))}
      </div>

      <Button
        variant="flat"
        className="text-xs-plus dark:border-dark-500 h-9 w-full shrink-0 rounded-t-none border-t border-gray-300 leading-none"
        onClick={() => 
          {
            //table.resetColumnVisibility()
            table.getAllColumns().filter((column) => { 
              if(column.getCanHide()){
                column.toggleVisibility(true);
              }
            })
          }
        }
      >
        Show All Columns
      </Button>
    </>
  );
}
