export function categorizeReport(input) {
  const text = String(input ?? "").toLowerCase();
  if (/wheelchair|ramp|stairs|step-free|washroom|toilet|mobility/.test(text)) return "Mobility access";
  if (/deaf|sign language|caption|hearing|communication/.test(text)) return "Communication";
  if (/language|translation|kinyarwanda|french|english/.test(text)) return "Language information";
  if (/queue|wait|service|opening|hours|information/.test(text)) return "Service information";
  return "Other accessibility barrier";
}

export function validateReportText(input) {
  const text = String(input ?? "").trim();
  if (text.length < 12) return { valid: false, message: "Please provide at least 12 characters so the report is useful." };
  if (text.length > 1200) return { valid: false, message: "Please keep the report under 1,200 characters." };
  return { valid: true, message: "" };
}

export function createReportId(reports, now = Date.now()) {
  const existing = new Set((Array.isArray(reports) ? reports : []).map((r) => r?.id));
  let id;
  do {
    id = `AC-${String(now).slice(-8)}-${Math.floor(Math.random() * 9000 + 1000)}`;
  } while (existing.has(id));
  return id;
}

export function readReports(storage, fallback = []) {
  try {
    const value = storage?.getItem("accesscare-reports");
    const parsed = value ? JSON.parse(value) : fallback;
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function writeReports(storage, reports) {
  try {
    storage?.setItem("accesscare-reports", JSON.stringify(reports));
    return true;
  } catch {
    return false;
  }
}
