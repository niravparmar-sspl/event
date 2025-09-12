import { useMemo } from "react";
import type {
  ExportCol,
  ExportOptions,
  ColumnTransform,
} from "@/utils/tableExport/types";
import {
  exportCSV,
  exportExcel,
  exportPDF,
  resolveExportCols,
} from "@/utils/tableExport/exporters";

export type PageInfo = {
  pageSize: number;
  pageIndex: number;
  visibleCols: { id: string; header: string }[];
};

type UseTableExportArgs<T> = {
  allRows: T[];
  pageRows: T[];
  pageInfo: PageInfo;
  allCols: ExportCol[];
  excludeColIds?: string[];
  filenameBase?: string;
  transforms?: Record<string, ColumnTransform>;
};

export function useTableExport<T>({
  allRows,
  pageRows,
  pageInfo,
  allCols,
  excludeColIds = [],
  transforms,
  filenameBase = "report",
}: UseTableExportArgs<T>) {
  const exportableCols = useMemo(
    () => resolveExportCols(pageInfo.visibleCols, allCols, excludeColIds),
    [pageInfo.visibleCols, allCols, excludeColIds],
  );

  const buildOpts = (
    filename: string,
    includeHeaders: boolean,
  ): ExportOptions => ({
    filename,
    includeHeaders,
    excludeColIds,
    transforms,
  });

  return {
    exportCSV: (includeHeaders: boolean, rows: T[] = pageRows) =>
      exportCSV(
        rows as any[],
        exportableCols,
        buildOpts(`${filenameBase}.csv`, includeHeaders),
      ),
    exportExcel: (includeHeaders: boolean, rows: T[] = pageRows) =>
      exportExcel(
        rows as any[],
        exportableCols,
        buildOpts(`${filenameBase}.xlsx`, includeHeaders),
      ),
    exportPDF: (includeHeaders: boolean, rows: T[] = allRows) =>
      exportPDF(
        rows as any[],
        exportableCols,
        buildOpts(`${filenameBase}.pdf`, includeHeaders),
      ),
    colsForPreview: exportableCols,
  };
}
