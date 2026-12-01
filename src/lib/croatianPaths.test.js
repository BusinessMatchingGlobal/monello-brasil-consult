import { expect, test } from "bun:test";
import { croatianPreferredPath } from "./croatianPaths";
import { displayPathFor } from "./displayLang";

test("Croatian shared pages reached through the Brazil edition resolve to the common /hr page", () => {
  for (const tail of ["/About_us", "/Transfer_the_method", "/ethics", "/fly", "/privacy", "/sample-report", "/news"]) {
    // What the language switch builds from /pt<tail>.
    expect(croatianPreferredPath(displayPathFor("hr", "pt", tail))).toBe("/hr" + tail);
    expect(croatianPreferredPath("/hr/br" + tail + "/")).toBe("/hr" + tail);
    expect(croatianPreferredPath("/hr" + tail)).toBeNull();
  }
});

test("Croatian articles opened from the Portuguese edition use the common article address", () => {
  expect(croatianPreferredPath("/hr/br/bahia_br")).toBe("/hr/bahia");
  expect(croatianPreferredPath("/hr/bahia")).toBeNull();
});

test("genuine Brazil-to-Europe pages keep their /hr/br address", () => {
  for (const path of ["/hr/br", "/hr/br/Our_Services", "/hr/br/analysis", "/hr/br/servicos/verificar", "/hr/br/before-you-choose", "/hr/brasilexportacao", "/hr/cesto-postavljana-pitanja"]) {
    expect(croatianPreferredPath(path)).toBeNull();
  }
});

test("mislocalized Croatian service CTAs go to the service of the right market direction", () => {
  expect(croatianPreferredPath("/hr/services/is-brazil-worth-it")).toBe("/hr/servizi/il-brasile-conviene");
  expect(croatianPreferredPath("/hr/servicos/preparar-a-entrada")).toBe("/hr/br/servicos/preparar-a-entrada");
});

test("other display languages are never rewritten", () => {
  for (const lang of ["de", "es", "fr"]) expect(croatianPreferredPath(`/${lang}/br/About_us`)).toBeNull();
  expect(croatianPreferredPath("/pt/About_us")).toBeNull();
});
