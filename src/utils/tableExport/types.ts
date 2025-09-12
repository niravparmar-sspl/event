export type ExportRow = Record<string, any>;

export type ExportCol = {
  id: string; // data key
  header: string; // label in files
};

export type ColumnTransform = (row: any, colId: string) => string;

export type ExportOptions = {
  filename: string;
  includeHeaders?: boolean;
  excludeColIds?: string[];
  transforms?: Record<string, ColumnTransform>;
  pdfColors?: {
    headerFill?: number[];
    zebraFill?: number[];
    text?: number[];
    greenFill?: number[];
    greenText?: number[];
    amberFill?: number[];
    amberText?: number[];
  };
};
