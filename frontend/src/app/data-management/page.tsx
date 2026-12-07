"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  UploadCloud,
  FileSpreadsheet,
  Table2,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Save,
  History,
  Download,
  Trash2,
  RefreshCw,
} from "lucide-react";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";

type RowRecord = Record<string, string | number | null>;

interface ValidationIssue {
  severity: "warning" | "error" | "info";
  column?: string;
  message: string;
}

interface UploadHistoryItem {
  id: string;
  fileName: string;
  format: string;
  uploadedAt: string;
  rows: number;
  columns: number;
  missingCount: number;
  duplicateCount: number;
  status: "Uploaded" | "Validated" | "Cleaned & Saved";
  cleanedRows?: RowRecord[];
  headers?: string[];
}

type PipelineStepStatus = "pending" | "active" | "done";

interface PipelineState {
  parsing: PipelineStepStatus;
  validation: PipelineStepStatus;
  audit: PipelineStepStatus;
  cleaning: PipelineStepStatus;
  saved: PipelineStepStatus;
}

const HISTORY_STORAGE_KEY = "diq_data_management_history_v1";

function parseCSVLine(line: string, delimiter = ","): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parseCSVText(text: string): { headers: string[]; rows: RowRecord[] } {
  const cleanedText = text.replace(/^\uFEFF/, "").trim();
  if (!cleanedText) return { headers: [], rows: [] };

  const lines = cleanedText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return { headers: [], rows: [] };

  const firstLine = lines[0];
  const delimiter =
    (firstLine.match(/\t/g) || []).length > (firstLine.match(/,/g) || []).length
      ? "\t"
      : ",";

  const rawHeaders = parseCSVLine(firstLine, delimiter);
  const headers = rawHeaders.map((h, i) => h || `Column_${i + 1}`);

  const rows: RowRecord[] = lines.slice(1).map((line) => {
    const cells = parseCSVLine(line, delimiter);
    const record: RowRecord = {};
    headers.forEach((col, idx) => {
      const val = cells[idx] ?? "";
      record[col] = val === "" ? null : val;
    });
    return record;
  });

  return { headers, rows };
}

function inferColumnType(values: (string | number | null)[]): string {
  const nonEmpty = values.filter((v) => v !== null && String(v).trim() !== "");
  if (nonEmpty.length === 0) return "Empty";

  const allNumeric = nonEmpty.every((v) => {
    const num = Number(String(v).replace(/[,$₹\s]/g, ""));
    return !Number.isNaN(num) && String(v).trim() !== "";
  });
  if (allNumeric) return "Numeric";

  const allDate = nonEmpty.every((v) => {
    const str = String(v).trim();
    if (!/[-/]/.test(str)) return false;
    return !Number.isNaN(Date.parse(str));
  });
  if (allDate) return "Date";

  return "Text";
}

function runFormatValidation(headers: string[], rows: RowRecord[]): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (headers.length === 0) {
    issues.push({
      severity: "error",
      message: "No column headers detected in the uploaded file.",
    });
    return issues;
  }

  if (rows.length === 0) {
    issues.push({
      severity: "error",
      message: "Dataset has column headers but contains 0 data rows.",
    });
    return issues;
  }

  const lowerHeaders = headers.map((h) => h.toLowerCase().trim());
  const uniqueLowerHeaders = new Set(lowerHeaders);
  if (uniqueLowerHeaders.size !== lowerHeaders.length) {
    issues.push({
      severity: "warning",
      message: "Duplicate column names found. Ensure each column header is unique.",
    });
  }

  const hasDate = lowerHeaders.some((h) => h.includes("date") || h.includes("time") || h.includes("day"));
  const hasProductOrStore = lowerHeaders.some(
    (h) =>
      h.includes("sku") ||
      h.includes("product") ||
      h.includes("item") ||
      h.includes("store") ||
      h.includes("warehouse")
  );
  const hasMetric = lowerHeaders.some(
    (h) =>
      h.includes("demand") ||
      h.includes("sales") ||
      h.includes("qty") ||
      h.includes("quantity") ||
      h.includes("stock") ||
      h.includes("price") ||
      h.includes("revenue")
  );

  if (!hasDate) {
    issues.push({
      severity: "info",
      message: "No date/timestamp column detected (e.g., date, order_date). Time-series forecasting may require a date field.",
    });
  }
  if (!hasProductOrStore) {
    issues.push({
      severity: "info",
      message: "No SKU/product or store identifier column detected.",
    });
  }
  if (!hasMetric) {
    issues.push({
      severity: "info",
      message: "No numeric sales/demand/inventory metric column detected.",
    });
  }

  headers.forEach((col) => {
    const colLower = col.toLowerCase();
    const isNumericExpected =
      colLower.includes("price") ||
      colLower.includes("qty") ||
      colLower.includes("quantity") ||
      colLower.includes("demand") ||
      colLower.includes("sales") ||
      colLower.includes("stock") ||
      colLower.includes("revenue") ||
      colLower.includes("cost");

    if (isNumericExpected) {
      let invalidCount = 0;
      let negativeCount = 0;

      rows.forEach((r) => {
        const raw = r[col];
        if (raw === null || raw === undefined || String(raw).trim() === "") return;
        const parsed = Number(String(raw).replace(/[,$₹\s]/g, ""));
        if (Number.isNaN(parsed)) {
          invalidCount++;
        } else if (parsed < 0) {
          negativeCount++;
        }
      });

      if (invalidCount > 0) {
        issues.push({
          severity: "error",
          column: col,
          message: `${invalidCount} row(s) in "${col}" contain non-numeric values.`,
        });
      }
      if (negativeCount > 0) {
        issues.push({
          severity: "warning",
          column: col,
          message: `${negativeCount} row(s) in "${col}" have negative values.`,
        });
      }
    }
  });

  if (issues.length === 0) {
    issues.push({
      severity: "info",
      message: "All detected columns and data formats passed validation checks.",
    });
  }

  return issues;
}

function countDuplicates(headers: string[], rows: RowRecord[]): number {
  const seen = new Set<string>();
  let dupes = 0;

  for (const row of rows) {
    const key = headers.map((h) => String(row[h] ?? "").trim().toLowerCase()).join("||");
    if (seen.has(key)) {
      dupes++;
    } else {
      seen.add(key);
    }
  }
  return dupes;
}

function countMissing(headers: string[], rows: RowRecord[]): {
  totalMissing: number;
  perColumn: Record<string, number>;
} {
  const perColumn: Record<string, number> = {};
  headers.forEach((h) => {
    perColumn[h] = 0;
  });

  let totalMissing = 0;
  for (const row of rows) {
    for (const h of headers) {
      const val = row[h];
      if (val === null || val === undefined || String(val).trim() === "") {
        totalMissing++;
        perColumn[h] = (perColumn[h] || 0) + 1;
      }
    }
  }

  return { totalMissing, perColumn };
}

export default function DataManagementPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string>("");
  const [fileFormat, setFileFormat] = useState<string>("");
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<RowRecord[]>([]);
  const [cleanedRows, setCleanedRows] = useState<RowRecord[] | null>(null);
  const [uploadError, setUploadError] = useState<string>("");
  const [savedNotice, setSavedNotice] = useState<string>("");
  const [isCleanedSaved, setIsCleanedSaved] = useState(false);

  const [pipeline, setPipeline] = useState<PipelineState>({
    parsing: "pending",
    validation: "pending",
    audit: "pending",
    cleaning: "pending",
    saved: "pending",
  });

  const [history, setHistory] = useState<UploadHistoryItem[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as UploadHistoryItem[];
        if (Array.isArray(parsed)) {
          setHistory(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistHistory = (items: UploadHistoryItem[]) => {
    setHistory(items);
    if (typeof window !== "undefined") {
      try {
        const lightweight = items.map(({ cleanedRows: _cr, headers: _h, ...rest }) => rest);
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(lightweight));
      } catch {
        // Ignore quota errors
      }
    }
  };

  const activeRows = cleanedRows ?? rows;

  const missingSummary = useMemo(
    () => countMissing(headers, activeRows),
    [headers, activeRows]
  );

  const duplicateCount = useMemo(
    () => countDuplicates(headers, activeRows),
    [headers, activeRows]
  );

  const validationIssues = useMemo(
    () => runFormatValidation(headers, activeRows),
    [headers, activeRows]
  );

  const columnMeta = useMemo(() => {
    return headers.map((col) => {
      const colVals = activeRows.map((r) => r[col]);
      return {
        name: col,
        type: inferColumnType(colVals),
        missing: missingSummary.perColumn[col] || 0,
      };
    });
  }, [headers, activeRows, missingSummary]);

  const processFile = async (file: File) => {
    setUploadError("");
    setSavedNotice("");
    setCleanedRows(null);
    setIsCleanedSaved(false);

    const ext = file.name.split(".").pop()?.toLowerCase() || "file";
    const allowed = ["csv", "tsv", "xlsx", "xls"];
    if (!allowed.includes(ext)) {
      setUploadError(
        `Unsupported format ".${ext}". Please upload a CSV, TSV, XLS, or XLSX file.`
      );
      return;
    }

    setFileName(file.name);
    setFileFormat(ext.toUpperCase());
    setPipeline({
      parsing: "active",
      validation: "pending",
      audit: "pending",
      cleaning: "pending",
      saved: "pending",
    });

    try {
      let parsedHeaders: string[] = [];
      let parsedRows: RowRecord[] = [];

      if (ext === "csv" || ext === "tsv") {
        const text = await file.text();
        const parsed = parseCSVText(text);
        parsedHeaders = parsed.headers;
        parsedRows = parsed.rows;
      } else {
        // Dynamic import of xlsx if installed in the project
        try {
          const XLSX = await import("xlsx");
          const buffer = await file.arrayBuffer();
          const workbook = XLSX.read(buffer, { type: "array" });
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          const jsonRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet, {
            defval: null,
          });

          if (jsonRows.length > 0) {
            parsedHeaders = Object.keys(jsonRows[0]);
            parsedRows = jsonRows.map((item) => {
              const rec: RowRecord = {};
              parsedHeaders.forEach((h) => {
                const v = item[h];
                rec[h] = v === undefined || v === "" ? null : (v as string | number | null);
              });
              return rec;
            });
          } else {
            const csvFallback = XLSX.utils.sheet_to_csv(worksheet);
            const parsed = parseCSVText(csvFallback);
            parsedHeaders = parsed.headers;
            parsedRows = parsed.rows;
          }
        } catch {
          setUploadError(
            "Excel (.xlsx/.xls) parsing requires the 'xlsx' package. Install it with `npm install xlsx` or upload a .csv file."
          );
          setPipeline({
            parsing: "pending",
            validation: "pending",
            audit: "pending",
            cleaning: "pending",
            saved: "pending",
          });
          return;
        }
      }

      if (parsedHeaders.length === 0) {
        setUploadError("Could not detect any columns in the uploaded dataset.");
        return;
      }

      setHeaders(parsedHeaders);
      setRows(parsedRows);

      const miss = countMissing(parsedHeaders, parsedRows);
      const dupes = countDuplicates(parsedHeaders, parsedRows);

      setPipeline({
        parsing: "done",
        validation: "done",
        audit: "done",
        cleaning: "pending",
        saved: "pending",
      });

      const entry: UploadHistoryItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        fileName: file.name,
        format: ext.toUpperCase(),
        uploadedAt: new Date().toLocaleString(),
        rows: parsedRows.length,
        columns: parsedHeaders.length,
        missingCount: miss.totalMissing,
        duplicateCount: dupes,
        status: "Validated",
        cleanedRows: parsedRows,
        headers: parsedHeaders,
      };

      persistHistory([entry, ...history]);
    } catch {
      setUploadError("Failed to read or parse the uploaded file. Please check the file structure.");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleCleanAndSave = () => {
    if (headers.length === 0 || rows.length === 0) return;

    setPipeline((prev) => ({
      ...prev,
      cleaning: "active",
      saved: "pending",
    }));

    // 1. Trim whitespace & replace empty/null with "N/A" or 0 for numeric columns
    const numericCols = new Set(
      columnMeta.filter((c) => c.type === "Numeric").map((c) => c.name)
    );

    const normalized = rows.map((r) => {
      const next: RowRecord = {};
      headers.forEach((h) => {
        const raw = r[h];
        if (raw === null || raw === undefined || String(raw).trim() === "") {
          next[h] = numericCols.has(h) ? 0 : "N/A";
        } else if (typeof raw === "string") {
          next[h] = raw.trim();
        } else {
          next[h] = raw;
        }
      });
      return next;
    });

    // 2. Remove exact duplicate rows
    const seen = new Set<string>();
    const deduped: RowRecord[] = [];
    for (const row of normalized) {
      const signature = headers
        .map((h) => String(row[h] ?? "").toLowerCase())
        .join("||");
      if (!seen.has(signature)) {
        seen.add(signature);
        deduped.push(row);
      }
    }

    setCleanedRows(deduped);
    setIsCleanedSaved(true);

    setPipeline({
      parsing: "done",
      validation: "done",
      audit: "done",
      cleaning: "done",
      saved: "done",
    });

    const cleanedName = fileName.replace(/\.[^/.]+$/, "") + "_cleaned.csv";
    const csvLines = [
      headers.map((h) => `"${String(h).replace(/"/g, '""')}"`).join(","),
      ...deduped.map((row) =>
        headers
          .map((h) => {
            const cell = row[h] ?? "";
            return `"${String(cell).replace(/"/g, '""')}"`;
          })
          .join(",")
      ),
    ];

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(
          "diq_latest_cleaned_dataset",
          JSON.stringify({
            fileName: cleanedName,
            savedAt: new Date().toISOString(),
            headers,
            rows: deduped.slice(0, 500),
          })
        );
      } catch {
        // Ignore storage quota errors
      }
    }

    const updatedHistory: UploadHistoryItem[] = [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        fileName: cleanedName,
        format: "CLEANED CSV",
        uploadedAt: new Date().toLocaleString(),
        rows: deduped.length,
        columns: headers.length,
        missingCount: 0,
        duplicateCount: 0,
        status: "Cleaned & Saved",
        cleanedRows: deduped,
        headers,
      },
      ...history,
    ];
    persistHistory(updatedHistory);

    // Trigger CSV download of cleaned dataset
    const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", cleanedName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setSavedNotice(
      `Saved cleaned dataset (${deduped.length} rows, 0 missing values, 0 duplicates) and downloaded ${cleanedName}.`
    );
  };

  const handleReset = () => {
    setFileName("");
    setFileFormat("");
    setHeaders([]);
    setRows([]);
    setCleanedRows(null);
    setUploadError("");
    setSavedNotice("");
    setIsCleanedSaved(false);
    setPipeline({
      parsing: "pending",
      validation: "pending",
      audit: "pending",
      cleaning: "pending",
      saved: "pending",
    });
  };

  const handleClearHistory = () => {
    persistHistory([]);
  };

  const previewRows = activeRows.slice(0, 15);
  const errorCount = validationIssues.filter((i) => i.severity === "error").length;
  const warningCount = validationIssues.filter((i) => i.severity === "warning").length;

  return (
    <div className="diq-shell flex min-h-screen">
      <DashboardSidebar />

      <main className="min-w-0 flex-1">
        <DashboardHeader
          section="Monitor"
          pageTitle="Data Management"
          datasetLabel={fileName ? fileName : "Upload Ready"}
          storeLabel="All Stores (4)"
          dateRangeLabel="Last 30 days"
        />

        <div className="px-7 pb-12 space-y-6 max-w-6xl">
          {/* 1. Upload Dataset Dropzone */}
          <section className="diq-card p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[17px] font-extrabold text-[#321b35]">
                  Upload Business Dataset
                </h2>
                <p className="text-[13px] text-[#77717b] mt-0.5">
                  Upload CSV, TSV, XLS, or XLSX files to preview columns, audit data quality, and save a cleaned dataset.
                </p>
              </div>

              {fileName && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-[#eee8ef] bg-white hover:bg-[#fff9e9] text-[12px] font-semibold text-[#321b35] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#b98200]" />
                  <span>Clear Dataset</span>
                </button>
              )}
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors cursor-pointer ${
                isDragging
                  ? "border-[#321b35] bg-[#fff4d6]"
                  : "border-[#e7c66d] bg-[#fffdf9] hover:bg-[#fff9e9]"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.tsv,.xlsx,.xls"
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="w-12 h-12 rounded-2xl bg-[#fff4d6] border border-[#f3d77f] text-[#b98200] flex items-center justify-center mx-auto mb-3">
                <UploadCloud className="w-6 h-6" />
              </div>

              <div className="text-[15px] font-bold text-[#321b35]">
                Drag and drop your dataset here, or{" "}
                <span className="text-[#b98200] underline underline-offset-2">
                  browse files
                </span>
              </div>

              <p className="text-[12.5px] text-[#77717b] mt-1">
                Supports <span className="font-semibold text-[#321b35]">CSV</span>,{" "}
                <span className="font-semibold text-[#321b35]">XLSX</span>,{" "}
                <span className="font-semibold text-[#321b35]">XLS</span>, and{" "}
                <span className="font-semibold text-[#321b35]">TSV</span>
              </p>

              {fileName && (
                <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#eee8ef] text-[12px] font-semibold text-[#321b35]">
                  <FileSpreadsheet className="w-4 h-4 text-[#b98200]" />
                  <span>{fileName}</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#fff4d6] text-[#b98200] text-[10.5px] font-extrabold">
                    {fileFormat}
                  </span>
                </div>
              )}
            </div>

            {uploadError && (
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-[13px] font-medium">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{uploadError}</span>
              </div>
            )}

            {savedNotice && (
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-[13px] font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{savedNotice}</span>
              </div>
            )}
          </section>

          {/* 2. Preprocessing Status Pipeline */}
          <section className="diq-card p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[16px] font-extrabold text-[#321b35]">
                  Preprocessing Status
                </h2>
                <p className="text-[12.5px] text-[#77717b] mt-0.5">
                  Real-time status of ingestion, format validation, quality checks, and cleaning
                </p>
              </div>

              {headers.length > 0 && (
                <button
                  type="button"
                  onClick={handleCleanAndSave}
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-[#f9bd20] hover:bg-[#e5aa12] text-[#321b35] text-[12.5px] font-extrabold transition-colors cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Clean &amp; Save Dataset</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                { key: "parsing", label: "1. File Parsing" },
                { key: "validation", label: "2. Format Check" },
                { key: "audit", label: "3. Missing & Dupes" },
                { key: "cleaning", label: "4. Data Cleaning" },
                { key: "saved", label: "5. Cleaned Saved" },
              ].map((step) => {
                const stateVal = pipeline[step.key as keyof PipelineState];
                const isDone = stateVal === "done";
                const isActive = stateVal === "active";

                return (
                  <div
                    key={step.key}
                    className={`p-3.5 rounded-xl border transition-colors ${
                      isDone
                        ? "bg-[#fff9e9] border-[#f3d77f]"
                        : isActive
                        ? "bg-[#fff4d6] border-[#f9bd20]"
                        : "bg-[#fffdf9] border-[#eee8ef]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-bold text-[#321b35]">
                        {step.label}
                      </span>
                      <span
                        className={`text-[10.5px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                          isDone
                            ? "bg-[#321b35] text-[#f9bd20]"
                            : isActive
                            ? "bg-[#f9bd20] text-[#321b35]"
                            : "bg-[#f3eff4] text-[#77717b]"
                        }`}
                      >
                        {isDone ? "Done" : isActive ? "Running" : "Pending"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3. Summary Cards: Missing Values, Duplicates, Format Validation & Cleaned State */}
          {headers.length > 0 && (
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="diq-card p-5">
                <div className="text-[11px] font-bold tracking-wider text-[#77717b] uppercase">
                  DATASET SHAPE
                </div>
                <div className="text-[24px] font-extrabold text-[#321b35] mt-1 tabular-nums">
                  {activeRows.length.toLocaleString()} <span className="text-[13px] font-semibold text-[#77717b]">rows</span>
                </div>
                <div className="text-[12px] text-[#77717b] mt-1">
                  {headers.length} columns detected
                </div>
              </div>

              <div className="diq-card p-5">
                <div className="text-[11px] font-bold tracking-wider text-[#77717b] uppercase">
                  MISSING VALUES
                </div>
                <div className="text-[24px] font-extrabold text-[#321b35] mt-1 tabular-nums">
                  {missingSummary.totalMissing.toLocaleString()}
                </div>
                <div className="text-[12px] text-[#77717b] mt-1">
                  {missingSummary.totalMissing === 0
                    ? "No empty cells found"
                    : "Empty / null cells across columns"}
                </div>
              </div>

              <div className="diq-card p-5">
                <div className="text-[11px] font-bold tracking-wider text-[#77717b] uppercase">
                  DUPLICATE ROWS
                </div>
                <div className="text-[24px] font-extrabold text-[#321b35] mt-1 tabular-nums">
                  {duplicateCount.toLocaleString()}
                </div>
                <div className="text-[12px] text-[#77717b] mt-1">
                  {duplicateCount === 0
                    ? "All rows are unique"
                    : "Exact duplicate records found"}
                </div>
              </div>

              <div className="diq-card p-5">
                <div className="text-[11px] font-bold tracking-wider text-[#77717b] uppercase">
                  FORMAT VALIDATION
                </div>
                <div className="text-[24px] font-extrabold text-[#321b35] mt-1 tabular-nums">
                  {errorCount === 0 ? "Valid" : `${errorCount} Errors`}
                </div>
                <div className="text-[12px] text-[#77717b] mt-1">
                  {warningCount > 0 ? `${warningCount} warning(s) noted` : "Schema & types checked"}
                </div>
              </div>
            </section>
          )}

          {/* 4. Data Format Validation & Column Summary */}
          {headers.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Format Validation Checks */}
              <section className="diq-card p-6 space-y-3.5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#b98200]" />
                  <h2 className="text-[16px] font-extrabold text-[#321b35]">
                    Data Format Validation
                  </h2>
                </div>

                <ul className="space-y-2.5">
                  {validationIssues.map((issue, i) => (
                    <li
                      key={i}
                      className={`p-3 rounded-xl border text-[12.5px] flex items-start gap-2.5 ${
                        issue.severity === "error"
                          ? "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
                          : issue.severity === "warning"
                          ? "bg-[#fff9e9] border-[#f3d77f] text-[#321b35]"
                          : "bg-[#fffdf9] border-[#eee8ef] text-[#4e3d52]"
                      }`}
                    >
                      {issue.severity === "error" ? (
                        <AlertTriangle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-[#b98200] shrink-0 mt-0.5" />
                      )}
                      <span>{issue.message}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Columns & Missing Value Breakdown */}
              <section className="diq-card p-6 space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Table2 className="w-4 h-4 text-[#b98200]" />
                    <h2 className="text-[16px] font-extrabold text-[#321b35]">
                      Detected Columns ({headers.length})
                    </h2>
                  </div>
                  {isCleanedSaved && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#321b35] text-[#f9bd20] text-[10.5px] font-extrabold uppercase">
                      Cleaned View
                    </span>
                  )}
                </div>

                <div className="max-h-[260px] overflow-y-auto divide-y divide-[#eee8ef] border border-[#eee8ef] rounded-xl bg-[#fffdf9]">
                  {columnMeta.map((col) => (
                    <div
                      key={col.name}
                      className="flex items-center justify-between px-3.5 py-2.5 text-[12.5px]"
                    >
                      <div className="min-w-0 pr-2">
                        <div className="font-bold text-[#321b35] truncate">{col.name}</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="px-2 py-0.5 rounded-md bg-[#fff4d6] text-[#b98200] text-[11px] font-bold">
                          {col.type}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[11px] font-semibold tabular-nums ${
                            col.missing > 0
                              ? "bg-[#FEF2F2] text-[#DC2626]"
                              : "bg-white border border-[#eee8ef] text-[#77717b]"
                          }`}
                        >
                          {col.missing} missing
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* 5. Dataset Preview Table */}
          {headers.length > 0 && (
            <section className="diq-card p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-[16px] font-extrabold text-[#321b35]">
                    Dataset Preview
                  </h2>
                  <p className="text-[12.5px] text-[#77717b] mt-0.5">
                    Showing first {previewRows.length} of {activeRows.length} rows
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCleanAndSave}
                  className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-[#321b35] hover:bg-[#f9bd20] text-white hover:text-[#321b35] text-[12.5px] font-bold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Save &amp; Export Cleaned CSV</span>
                </button>
              </div>

              <div className="overflow-x-auto border border-[#eee8ef] rounded-xl">
                <table className="w-full text-left border-collapse text-[12.5px]">
                  <thead>
                    <tr className="bg-[#fff9e9] border-b border-[#eee8ef] text-[#321b35]">
                      <th className="py-2.5 px-3 font-extrabold text-[11px] uppercase text-[#77717b] w-12">
                        #
                      </th>
                      {headers.map((col) => (
                        <th
                          key={col}
                          className="py-2.5 px-3.5 font-extrabold whitespace-nowrap"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eee8ef] bg-white">
                    {previewRows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#fffdf9]">
                        <td className="py-2 px-3 text-[#77717b] font-mono text-[11.5px]">
                          {rIdx + 1}
                        </td>
                        {headers.map((col) => {
                          const val = row[col];
                          const isEmpty =
                            val === null || val === undefined || String(val).trim() === "";
                          return (
                            <td
                              key={col}
                              className={`py-2 px-3.5 whitespace-nowrap ${
                                isEmpty
                                  ? "text-[#DC2626] italic bg-[#FEF2F2]/40"
                                  : "text-[#321b35]"
                              }`}
                            >
                              {isEmpty ? "Missing" : String(val)}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 6. Upload History */}
          <section className="diq-card p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-[#b98200]" />
                <h2 className="text-[16px] font-extrabold text-[#321b35]">
                  Upload History
                </h2>
              </div>

              {history.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearHistory}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-[#eee8ef] bg-white hover:bg-[#FEF2F2] text-[12px] font-semibold text-[#77717b] hover:text-[#DC2626] transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear History</span>
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="p-6 rounded-xl bg-[#fffdf9] border border-[#eee8ef] text-center text-[13px] text-[#77717b]">
                No datasets uploaded yet. Upload a CSV or Excel file above to record it in your upload history.
              </div>
            ) : (
              <div className="overflow-x-auto border border-[#eee8ef] rounded-xl">
                <table className="w-full text-left border-collapse text-[12.5px]">
                  <thead>
                    <tr className="bg-[#fff9e9] border-b border-[#eee8ef] text-[#321b35]">
                      <th className="py-2.5 px-4 font-extrabold">File Name</th>
                      <th className="py-2.5 px-3 font-extrabold">Format</th>
                      <th className="py-2.5 px-3 font-extrabold">Rows</th>
                      <th className="py-2.5 px-3 font-extrabold">Cols</th>
                      <th className="py-2.5 px-3 font-extrabold">Missing</th>
                      <th className="py-2.5 px-3 font-extrabold">Dupes</th>
                      <th className="py-2.5 px-3 font-extrabold">Uploaded At</th>
                      <th className="py-2.5 px-4 font-extrabold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eee8ef] bg-white">
                    {history.map((item) => (
                      <tr key={item.id} className="hover:bg-[#fffdf9]">
                        <td className="py-2.5 px-4 font-bold text-[#321b35]">
                          {item.fileName}
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="px-2 py-0.5 rounded-md bg-[#fff4d6] text-[#b98200] text-[11px] font-extrabold">
                            {item.format}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 tabular-nums text-[#321b35]">
                          {item.rows.toLocaleString()}
                        </td>
                        <td className="py-2.5 px-3 tabular-nums text-[#321b35]">
                          {item.columns}
                        </td>
                        <td className="py-2.5 px-3 tabular-nums text-[#321b35]">
                          {item.missingCount}
                        </td>
                        <td className="py-2.5 px-3 tabular-nums text-[#321b35]">
                          {item.duplicateCount}
                        </td>
                        <td className="py-2.5 px-3 text-[#77717b] whitespace-nowrap">
                          {item.uploadedAt}
                        </td>
                        <td className="py-2.5 px-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                              item.status === "Cleaned & Saved"
                                ? "bg-[#321b35] text-[#f9bd20]"
                                : "bg-[#fff9e9] border border-[#f3d77f] text-[#321b35]"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}