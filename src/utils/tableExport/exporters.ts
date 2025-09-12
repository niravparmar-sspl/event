import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { ExportRow, ExportCol, ExportOptions } from "./types";

const DEFAULT_PDF_COLORS = {
  headerFill: [237, 242, 247],
  zebraFill: [248, 250, 252],
  text: [55, 65, 81],
  greenFill: [220, 252, 231],
  greenText: [4, 120, 87],
  amberFill: [254, 243, 199],
  amberText: [120, 53, 15],
};

export function downloadFile(
  data: Blob | string,
  filename: string,
  mime = "text/plain;charset=utf-8",
) {
  const blob = data instanceof Blob ? data : new Blob([data], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function getCellValue(
  row: ExportRow,
  colId: string,
  transforms?: ExportOptions["transforms"],
) {
  const t = transforms?.[colId];
  if (t) return t(row, colId);
  const v = row[colId];
  return v == null ? "" : String(v);
}

export function resolveExportCols(
  visibleCols: { id: string; header: string }[] | undefined,
  allCols: ExportCol[],
  exclude: string[] = [],
): ExportCol[] {
  const base = (
    visibleCols && visibleCols.length ? visibleCols : allCols
  ) as ExportCol[];
  return base.filter((c) => !exclude.includes(c.id));
}

/* ---------- CSV ---------- */
export function exportCSV(
  rows: ExportRow[],
  cols: ExportCol[],
  opts: ExportOptions,
) {
  const { includeHeaders = true, filename, transforms } = opts;
  const esc = (s: any) => {
    const v = s == null ? "" : String(s);
    return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
  };
  const head = includeHeaders
    ? cols.map((c) => esc(c.header)).join(",") + "\n"
    : "";
  const body = rows
    .map((r) =>
      cols.map((c) => esc(getCellValue(r, c.id, transforms))).join(","),
    )
    .join("\n");
  downloadFile(head + body, filename, "text/csv;charset=utf-8");
}

/* ---------- Excel ---------- */
export function exportExcel(
  rows: ExportRow[],
  cols: ExportCol[],
  opts: ExportOptions,
) {
  const { includeHeaders = true, filename, transforms } = opts;
  const head = cols.map((c) => c.header);
  const body = rows.map((r) =>
    cols.map((c) => getCellValue(r, c.id, transforms)),
  );

  const ws = includeHeaders
    ? XLSX.utils.aoa_to_sheet([head, ...body])
    : XLSX.utils.aoa_to_sheet(body);
  (ws as any)["!cols"] = cols.map((_c, i) => {
    const maxLen = Math.max(
      includeHeaders ? String(head[i] ?? "").length : 0,
      ...body.map((row) => String(row[i] ?? "").length),
    );
    return { wch: Math.min(Math.max(maxLen + 2, 8), 50) };
  });

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Report");
  XLSX.writeFile(wb, filename);
}

/* ---------- PDF ---------- */
export function exportPDF(
  rows: ExportRow[],
  cols: ExportCol[],
  opts: ExportOptions,
) {
  const { filename, includeHeaders = true, transforms, pdfColors } = opts;
  const colors = { ...DEFAULT_PDF_COLORS, ...(pdfColors ?? {}) };

  const doc = new jsPDF({ unit: "pt", format: "a4", orientation: "landscape" });
  const head = includeHeaders ? [cols.map((c) => c.header)] : undefined;
  const body = rows.map((r) =>
    cols.map((c) => getCellValue(r, c.id, transforms).replace(/\n/g, " ")),
  );

  const idxByHeader = Object.fromEntries(
    cols.map((c, i) => [c.header.toLowerCase(), i]),
  );
  const idxSaleType = idxByHeader["sale type"];
  const idxTransfer = idxByHeader["transfer complete"];
  const idxYear = idxByHeader["model year"];
  const idxDateSold = idxByHeader["date sold"];

  autoTable(doc, {
    head,
    body,
    theme: "grid",
    styles: {
      fontSize: 8,
      cellPadding: 4,
      textColor: colors.text as any,
      overflow: "linebreak",
      valign: "middle",
    },
    headStyles: {
      fillColor: colors.headerFill as any,
      textColor: [40, 40, 40],
      fontStyle: "bold",
    },
    alternateRowStyles: { fillColor: colors.zebraFill as any },
    margin: { left: 28, right: 28, top: 50, bottom: 28 },
    showHead: includeHeaders ? "everyPage" : "never",
    didParseCell(h) {
      if (h.section !== "body") return;
      const { column, cell } = h;
      if (
        [idxYear, idxDateSold, idxTransfer, idxSaleType].includes(column.index)
      )
        cell.styles.halign = "center";

      const raw = String(cell.raw ?? "").trim();
      if (column.index === idxSaleType) {
        if (/retail/i.test(raw)) {
          cell.styles.fillColor = colors.greenFill as any;
          cell.styles.textColor = colors.greenText as any;
        }
        if (/wholesale/i.test(raw)) {
          cell.styles.fillColor = colors.amberFill as any;
          cell.styles.textColor = colors.amberText as any;
        }
      }
      if (column.index === idxTransfer) {
        if (/^yes$/i.test(raw)) {
          cell.styles.fillColor = colors.greenFill as any;
          cell.styles.textColor = colors.greenText as any;
          cell.text = ["Yes"];
        }
        if (/^no$/i.test(raw)) {
          cell.styles.fillColor = colors.amberFill as any;
          cell.styles.textColor = colors.amberText as any;
          cell.text = ["No"];
        }
      }
    },
    didDrawPage(data) {
      doc.setFontSize(12);
      doc.text("Vehicle Sold List", data.settings.margin.left, 28);
    },
  });

  doc.save(filename);
}
