/**
 * Unit tests for the Windows settings rule in src/region_guard.ts.
 * Only the pure rule is called, with made-up settings. Nothing here reads this machine's
 * settings, and nothing calls the enforcement gates.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { windowsIsRussian } from "../dist/region_guard.js";

// The same keys that the PowerShell probe returns.
const windows = (geoId, region, currency, locale, codePage, timeZone) => ({
  GEOID: geoId, REGION: region, CURRENCY: currency,
  SYSLOC: locale, UICULT: locale, CULTURE: locale,
  ACP: codePage, TZ: timeZone, LANGS: locale,
});
const american = windows("244", "US", "USD", "en-US", "1252", "Pacific Standard Time");
const ukrainian = windows("241", "UA", "UAH", "uk-UA", "1251", "FLE Standard Time");
const bulgarian = windows("35", "BG", "BGN", "bg-BG", "1251", "FLE Standard Time");
const russian = windows("203", "RU", "RUB", "ru-RU", "1251", "Russian Standard Time");

test("windowsIsRussian: Ukrainian and Bulgarian Windows pass", () => {
  assert.equal(windowsIsRussian(ukrainian), false);
  assert.equal(windowsIsRussian(bulgarian), false);
});
test("windowsIsRussian: the other languages on code page 1251 pass", () => {
  for (const locale of ["sr-Cyrl-RS", "be-BY", "mk-MK"]) {
    const kv = { ...american, SYSLOC: locale, UICULT: locale, CULTURE: locale, LANGS: locale, ACP: "1251" };
    assert.equal(windowsIsRussian(kv), false, locale);
  }
});
test("windowsIsRussian: English Windows with a Ukrainian system locale passes", () => {
  assert.equal(windowsIsRussian({ ...american, SYSLOC: "uk-UA", ACP: "1251" }), false);
});
test("windowsIsRussian: Russian Windows is blocked", () => {
  assert.equal(windowsIsRussian(russian), true);
});
test("windowsIsRussian: a Russian system locale alone is blocked, on either code page", () => {
  assert.equal(windowsIsRussian({ ...american, SYSLOC: "ru-RU", ACP: "1251" }), true);
  assert.equal(windowsIsRussian({ ...american, SYSLOC: "ru-RU", ACP: "65001" }), true); // UTF-8 option on
});
test("windowsIsRussian: every other Russian setting still blocks on its own", () => {
  assert.equal(windowsIsRussian(american), false);
  for (const one of [
    { GEOID: "203" }, { REGION: "RU" }, { CURRENCY: "RUB" }, { UICULT: "ru-RU" }, { CULTURE: "ru-RU" },
    { TZ: "Russian Standard Time" }, { LANGS: "en-US,ru" },
  ]) assert.equal(windowsIsRussian({ ...american, ...one }), true, JSON.stringify(one));
});
test("windowsIsRussian: Windows in Ukraine passes with Russian installed as an extra language", () => {
  assert.equal(windowsIsRussian({ ...ukrainian, LANGS: "uk,ru" }), false);
  assert.equal(windowsIsRussian({ ...ukrainian, LANGS: "ru,uk,en-US" }), false);
});
test("windowsIsRussian: with the home location set to Ukraine, every other Russian setting still blocks", () => {
  for (const one of [
    { REGION: "RU" }, { CURRENCY: "RUB" }, { SYSLOC: "ru-RU" }, { UICULT: "ru-RU" }, { CULTURE: "ru-RU" },
    { TZ: "Russian Standard Time" },
  ]) assert.equal(windowsIsRussian({ ...ukrainian, LANGS: "uk,ru", ...one }), true, JSON.stringify(one));
});
