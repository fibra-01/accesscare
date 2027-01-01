import test from "node:test";
import assert from "node:assert/strict";
import { categorizeReport, validateReportText, createReportId, readReports, writeReports } from "./accesscare.js";

test("categorizes common accessibility barriers", () => {
  assert.equal(categorizeReport("The wheelchair ramp is blocked"), "Mobility access");
  assert.equal(categorizeReport("Can you provide sign language support?"), "Communication");
  assert.equal(categorizeReport("Is Kinyarwanda interpretation available?"), "Language information");
  assert.equal(categorizeReport("The clinic opening hours are missing"), "Service information");
  assert.equal(categorizeReport("Something else"), "Other accessibility barrier");
});

test("validates report length after trimming", () => {
  assert.equal(validateReportText("  too short  ").valid, false);
  assert.equal(validateReportText("There is no step-free entrance.").valid, true);
  assert.equal(validateReportText("x".repeat(1201)).valid, false);
});

test("creates an ID that does not collide with existing reports", () => {
  const id = createReportId([{ id: "AC-12345678-1000" }], 12345678);
  assert.match(id, /^AC-12345678-\d{4}$/);
  assert.notEqual(id, "AC-12345678-1000");
});

test("reads only array data and falls back for invalid storage", () => {
  const storage = { getItem: () => '{"unexpected":true}' };
  assert.deepEqual(readReports(storage, ["fallback"]), ["fallback"]);
  assert.deepEqual(readReports({ getItem: () => "not-json" }, []), []);
});

test("writes reports and safely handles unavailable storage", () => {
  const values = new Map();
  const storage = { setItem: (key, value) => values.set(key, value) };
  assert.equal(writeReports(storage, [{ id: "AC-1" }]), true);
  assert.equal(values.get("accesscare-reports"), '[{"id":"AC-1"}]');
  assert.equal(writeReports({ setItem: () => { throw new Error("quota"); } }, []), false);
});
