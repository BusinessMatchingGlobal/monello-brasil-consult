import { test, expect } from "bun:test";
import { defaultPhonePrefix, prefixAfterLocaleChange } from "../lib/flightPrefixes";

test("Croatian flight requests default to +385 without changing source defaults", () => {
  expect(defaultPhonePrefix("it", "hr")).toBe("+385");
  expect(defaultPhonePrefix("it")).toBe("+39");
  expect(defaultPhonePrefix("pt")).toBe("+55");
  expect(defaultPhonePrefix("it", "de")).toBe("+39");
  expect(defaultPhonePrefix("es")).toBe("+54");
});

test("Croatian phone and WhatsApp defaults never replace an edited dialing code", () => {
  expect(prefixAfterLocaleChange("+39", "+385", false)).toBe("+385");
  expect(prefixAfterLocaleChange("+55", "+385", true)).toBe("+55");
});