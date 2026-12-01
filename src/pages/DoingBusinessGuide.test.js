import { test, expect } from "bun:test";
import { guideSchemaIdentity } from "./DoingBusinessGuide";

test("Croatian practical guide schema is self-referential and uses hr-HR", () => {
  expect(guideSchemaIdentity("hr")).toEqual({
    inLanguage: "hr-HR",
    url: "https://businessmatching.global/hr/guides/doing-business-in-brazil",
    mainEntityOfPage: "https://businessmatching.global/hr/guides/doing-business-in-brazil",
  });
});

test("English practical guide schema retains its original identity", () => {
  expect(guideSchemaIdentity()).toEqual({
    inLanguage: "en",
    url: "https://businessmatching.global/guides/doing-business-in-brazil",
    mainEntityOfPage: "https://businessmatching.global/guides/doing-business-in-brazil",
  });
});