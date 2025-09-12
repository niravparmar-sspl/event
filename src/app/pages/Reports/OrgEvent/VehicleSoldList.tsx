import { Badge } from "@/components/ui";
import { CellContext, ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";
import axiosInstance from "@/utils/axios";
import DataGrid from "@/components/ui/Table/DataGrid";
import { FilterConfig } from "@/components/ui/Table/Toolbar";
import { useSearchParams } from "react-router-dom";
import ExportDialog from "@/components/modal/ExportDialog";
import type { PageInfo } from "@/components/ui/Table/DataGrid";
import { useTableExport } from "@/components/ui/Table/hooks/useTableExport";
import type { ExportCol } from "@/utils/tableExport/types";
import { downloadFile } from "@/utils/tableExport/exporters"; // only for JSON export
// ─────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────
export interface VehicleSold {
  stockNumber: string;
  vinNumber: string;
  accountName: string;
  salesDate: string; // ISO string from API
  customerType: string; // 'Retail' | 'Wholesale' | ...
  contract: string;
  transferComplete: string; // 'Yes' | 'No'
  transferStatus: string; // 'Manual' | 'Auto' | ...
  transferMode: string; // 'Manual' | 'Auto' | ...
  transferRemark: string;
  make: string;
  model: string;
  year: string; // keep as string to match API
  salePerson: string;
  financeManager: string;
  dmsType: string;
  dealerVehicleInfoID: number;
}

const columns: ColumnDef<VehicleSold>[] = [
  {
    id: "stockNumber",
    accessorKey: "stockNumber",
    label: "Stock Number",
    header: "Stock Number",
    cell: StockCell,
    size: 140,
    minSize: 120,
    maxSize: 200,
    filterFn: "includesString",
  },
  {
    id: "vinNumber",
    accessorKey: "vinNumber",
    label: "VIN",
    header: "VIN",
    cell: BasicTextCell,
    size: 200,
    minSize: 160,
    maxSize: 260,
    filterFn: "includesString",
  },
  {
    id: "accountName",
    accessorKey: "accountName",
    label: "Account Name",
    header: "Account Name",
    cell: BasicTextCell,
    size: 180,
    minSize: 140,
    maxSize: 240,
    filterFn: "includesString",
  },
  {
    id: "salesDate",
    accessorKey: "salesDate",
    label: "Date Sold",
    header: "Date Sold",
    cell: DateSoldCell,
    size: 140,
    minSize: 120,
    maxSize: 180,
  },
  {
    id: "customerType",
    accessorKey: "customerType",
    label: "Sale Type",
    header: "Sale Type",
    cell: CustomerTypeCell,
    size: 120,
    minSize: 100,
    maxSize: 160,
    filterFn: "equalsString",
  },
  {
    id: "contract",
    accessorKey: "contract",
    label: "GPS Contract Plan",
    header: "GPS Contract Plan",
    cell: BasicTextCell,
    size: 180,
    minSize: 140,
    maxSize: 220,
    filterFn: "includesString",
  },
  {
    id: "transferComplete",
    accessorKey: "transferComplete",
    label: "Transfer Complete",
    header: "Transfer Complete",
    cell: (ctx) => <YesNoBadge value={ctx.row.original.transferComplete} />,
    size: 160,
    minSize: 130,
    maxSize: 200,
    filterFn: "equalsString",
  },
  {
    id: "transferMode",
    accessorKey: "transferMode",
    label: "Transfer Mode",
    header: "Transfer Mode",
    cell: BasicTextCell,
    size: 140,
    minSize: 120,
    maxSize: 180,
    filterFn: "equalsString",
  },
  {
    id: "transferStatus",
    accessorKey: "transferStatus",
    label: "Status",
    header: "Status",
    cell: BasicTextCell,
    size: 120,
    minSize: 100,
    maxSize: 160,
    filterFn: "equalsString",
  },
  {
    id: "make",
    accessorKey: "make",
    label: "Make",
    header: "Make",
    cell: BasicTextCell,
    size: 120,
    minSize: 100,
    maxSize: 160,
    filterFn: "includesString",
  },
  {
    id: "model",
    accessorKey: "model",
    label: "Model",
    header: "Model",
    cell: BasicTextCell,
    size: 120,
    minSize: 100,
    maxSize: 160,
    filterFn: "includesString",
  },
  {
    id: "year",
    accessorKey: "year",
    label: "Model Year",
    header: "Model Year",
    cell: BasicTextCell,
    size: 110,
    minSize: 90,
    maxSize: 150,
    filterFn: "equalsString",
  },
  {
    id: "salePerson",
    accessorKey: "salePerson",
    label: "Sold by",
    header: "Sold by",
    cell: BasicTextCell,
    size: 150,
    minSize: 120,
    maxSize: 200,
  },
  {
    id: "financeManager",
    accessorKey: "financeManager",
    label: "Finance Manager",
    header: "Finance Manager",
    cell: BasicTextCell,
    size: 160,
    minSize: 130,
    maxSize: 220,
  },
  {
    id: "deal",
    header: "Deal",
    enableSorting: false,
    size: 110,
    minSize: 100,
    maxSize: 140,
    cell: ({ row }) => {
      const id = row.original.dealerVehicleInfoID;
      return (
        <button
          className="rounded-full bg-blue-600 px-2 py-0.5 text-[11px] font-medium text-white hover:bg-blue-700"
          onClick={(e) => {
            e.stopPropagation();
            console.log("View Deal", id);
          }}
        >
          View Deal
        </button>
      );
    },
  },

  // hidden/supporting (still in table state)
  {
    id: "dmsType",
    accessorKey: "dmsType",
    header: "",
    cell: () => null,
    enableHiding: true,
    enableSorting: false,
  },
  {
    id: "dealerVehicleInfoID",
    accessorKey: "dealerVehicleInfoID",
    header: "",
    cell: () => null,
    enableHiding: true,
    enableSorting: false,
  },
];
const ALL_EXPORT_COLS: ExportCol[] = columns
  .filter((c) => c.id && (c as any).header)
  .map((c) => ({ id: String(c.id), header: String((c as any).header) }));

const columnTransforms = {
  salesDate: (row: VehicleSold) =>
    row.salesDate
      ? new Date(row.salesDate).toLocaleDateString(undefined, {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "",
} as const;
const NON_EXPORT_COL_IDS = ["deal"]; // add others here if needed

// ─────────────────────────────────────────────────────────────
// Cell components
// ─────────────────────────────────────────────────────────────

function BasicTextCell<T>({ row, column }: CellContext<T, unknown>) {
  const v = row.getValue<string>(column.id as any);
  return (
    <div className="dark:text-dark-50 truncate text-[11px] leading-tight font-normal text-gray-800">
      {v || "-"}
    </div>
  );
}

function StockCell(props: CellContext<VehicleSold, unknown>) {
  const item = props.row.original;
  return (
    <div className="dark:text-dark-50 truncate text-[11px] leading-tight font-medium text-gray-800">
      {item.stockNumber}
    </div>
  );
}

function DateSoldCell(props: CellContext<VehicleSold, unknown>) {
  const d = props.row.original.salesDate
    ? new Date(props.row.original.salesDate)
    : null;
  const text = d
    ? d.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "-";
  return (
    <div className="dark:text-dark-50 truncate text-[11px] leading-tight text-gray-800">
      {text}
    </div>
  );
}

function YesNoBadge({ value }: { value?: string }) {
  const yes = String(value || "").toLowerCase() === "yes";
  return (
    <Badge
      color={yes ? "success" : "warning"}
      variant="soft"
      className="px-1.5 py-0.5 text-[11px] whitespace-nowrap"
    >
      {yes ? "Yes" : "No"}
    </Badge>
  );
}

function CustomerTypeCell(props: CellContext<VehicleSold, unknown>) {
  const { customerType } = props.row.original;
  const color =
    customerType === "Retail"
      ? "success"
      : customerType === "Wholesale"
        ? "warning"
        : "primary";
  return (
    <Badge
      color={color as any}
      variant="soft"
      className="px-1.5 py-0.5 text-[11px] whitespace-nowrap"
    >
      {customerType || "-"}
    </Badge>
  );
}

// ─────────────────────────────────────────────────────────────
// Filters (toolbar)
// ─────────────────────────────────────────────────────────────
const filterConfig: FilterConfig[] = [
  {
    id: "customerType",
    title: "Customer Type",
    type: "select",
    columnId: "customerType",
    selectedValue: undefined,
    defaultValue: "",
    options: [
      { label: "All", value: "" },
      { label: "Retail", value: "Retail" },
      { label: "Wholesale", value: "Wholesale" },
    ],
  },
  {
    id: "transferComplete",
    title: "Transferred",
    type: "select",
    columnId: "transferComplete",
    selectedValue: undefined,
    defaultValue: "",
    options: [
      { label: "All", value: "" },
      { label: "Yes", value: "Yes" },
      { label: "No", value: "No" },
    ],
  },
  {
    id: "transferStatus",
    title: "Status",
    type: "select",
    columnId: "transferStatus",
    selectedValue: undefined,
    defaultValue: "",
    options: [
      { label: "All", value: "" },
      { label: "Manual", value: "Manual" },
      { label: "Auto", value: "Auto" },
    ],
  },
  {
    id: "make",
    title: "Make",
    type: "text",
    columnId: "make",
    selectedValue: undefined,
    defaultValue: "",
  },
  {
    id: "model",
    title: "Model",
    type: "text",
    columnId: "model",
    selectedValue: undefined,
    defaultValue: "",
  },
  {
    id: "year",
    title: "Year",
    type: "text",
    columnId: "year",
    selectedValue: undefined,
    defaultValue: "",
  },
];
// ─────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────
export default function VehicleSoldList() {
  const [data, setData] = useState<VehicleSold[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const [isExportOpen, setExportOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<string | null>(null);
  const hasActiveFilters = true; // or compute from table/URL/etc.
  const [pageRows, setPageRows] = useState<VehicleSold[]>([]);
  const [pageInfo, setPageInfo] = useState<PageInfo>({
    pageSize: 25,
    pageIndex: 0,
    visibleCols: [],
  });
  const { exportCSV, exportExcel, exportPDF, colsForPreview } =
    useTableExport<VehicleSold>({
      allRows: data,
      pageRows,
      pageInfo,
      allCols: ALL_EXPORT_COLS,
      excludeColIds: NON_EXPORT_COL_IDS,
      filenameBase: "vehicle-sold",
      transforms: columnTransforms,
    });
  const handleExportClick = (format: string) => {
    console.log("🚀 ~ handleExportClick ~ format:", format);
    setExportFormat(format); // 'csv' | 'excel' | 'pdf' | 'json'
    setExportOpen(true);
  };

  // Real API endpoint
  const API_URL =
    "https://efapi-test.azurewebsites.net/WebApi/Report/VehiclesSoldReportList";

  // Exact query params you gave (cURL)
  const DEFAULT_QUERY = {
    accountId: 0,
    orgId: 1185,
    startDate: "2024/01/01",
    endDate: "2025/09/01",
    transferComplete: "All",
    transferMode: "All",
  };

  const handleConfirmExport = (opts: {
    includeHeaders: boolean;
    onlyTransferred: boolean;
  }) => {
    setExportOpen(false);
    if (!exportFormat) return;

    const pageFiltered = opts.onlyTransferred
      ? pageRows.filter(
          (r) => String(r.transferComplete).toLowerCase() === "yes",
        )
      : pageRows;

    const allFiltered = opts.onlyTransferred
      ? data.filter((r) => String(r.transferComplete).toLowerCase() === "yes")
      : data;

    if (exportFormat === "csv")
      return exportCSV(opts.includeHeaders, pageFiltered);
    if (exportFormat === "excel")
      return exportExcel(opts.includeHeaders, pageFiltered);
    if (exportFormat === "pdf")
      return exportPDF(opts.includeHeaders, allFiltered);

    if (exportFormat === "json") {
      // export visible columns, excluding NON_EXPORT_COL_IDS
      const trimmed = pageFiltered.map((r) => {
        const o: Record<string, any> = {};
        colsForPreview.forEach((c) => (o[c.header] = (r as any)[c.id]));
        return o;
      });
      return downloadFile(
        JSON.stringify(trimmed, null, 2),
        "vehicle-sold.json",
        "application/json",
      );
    }
  };

  // Optional: preselect from URL (?customerType=Retail etc.)
  const preCustomerType = searchParams.get("customerType");
  const preTransferComplete = searchParams.get("transferComplete");
  const preTransferStatus = searchParams.get("transferStatus");
  if (preCustomerType)
    filterConfig.find((f) => f.id === "customerType")!.selectedValue =
      preCustomerType;
  if (preTransferComplete)
    filterConfig.find((f) => f.id === "transferComplete")!.selectedValue =
      preTransferComplete;
  if (preTransferStatus)
    filterConfig.find((f) => f.id === "transferStatus")!.selectedValue =
      preTransferStatus;

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await axiosInstance.get(API_URL, {
          params: { ...DEFAULT_QUERY },
          headers: { Accept: "application/json" },
        });

        // Accept both shapes: { data: [...] } or direct array
        const list: VehicleSold[] = Array.isArray(res.data?.data)
          ? res.data.data
          : Array.isArray(res.data)
            ? res.data
            : [];

        setData(list);
      } catch (e) {
        console.error("VehicleSoldList fetch failed:", e);
        setData([]); // no mock fallback
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="space-y-4">
      <DataGrid<VehicleSold>
        title="Vehicle Sold List"
        columns={columns}
        data={data}
        filterConfig={filterConfig}
        loading={loading}
        enableColumnResizing
        enableSorting
        enableFiltering
        enablePagination
        pageSize={25}
        onExport={handleExportClick}
        onPageRowsChange={setPageRows} // NEW
        onPageInfoChange={setPageInfo}
        emptyMessage="No vehicles found"
        initialColumnVisibility={{
          stockNumber: true,
          vinNumber: true,
          accountName: true,
          salesDate: true,
          customerType: true,
          contract: true,
          transferComplete: true,
          transferMode: true,
          transferStatus: true,
          make: true,
          model: true,
          year: true,
          salePerson: true,
          financeManager: true,
          deal: true,

          // hide these two
          dmsType: false,
          dealerVehicleInfoID: false,
        }}
      />

      <ExportDialog
        isOpen={isExportOpen}
        format={exportFormat}
        hasActiveFilters={hasActiveFilters}
        onClose={() => setExportOpen(false)}
        onConfirm={handleConfirmExport}
      />
    </div>
  );
}
