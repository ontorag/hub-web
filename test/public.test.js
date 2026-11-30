import { describe as suite, it, expect } from "vitest";
import { describe, geocontextMap } from "../src/lib/public.js";

suite("geocontextMap", () => {
  it("is null when the manifest declares no geocontext block", () => {
    expect(geocontextMap("o/r", { ontorag: "0.1" })).toBeNull();
    expect(geocontextMap("o/r", null)).toBeNull();
  });
  it("uses an explicit https map URL", () => {
    const m = { geocontext: { descriptor: "gcx.json", map: "https://example.org/map" } };
    expect(geocontextMap("o/r", m)).toBe("https://example.org/map");
  });
  it("derives the geocontext-front URL from the repo when only a descriptor is given", () => {
    expect(geocontextMap("openhistorymap/valle_trebba", { geocontext: { descriptor: "gcx.json" } }))
      .toBe("https://www.openhistorymap.org/geocontext-front/openhistorymap/valle_trebba/map");
  });
  it("ignores non-https map URLs", () => {
    expect(geocontextMap("o/r", { geocontext: { map: "javascript:alert(1)" } })).toBeNull();
  });
  it("is carried by describe()", () => {
    const d = describe({ repo: "o/r" }, { ontorag: "0.1", geocontext: { descriptor: "gcx.json" } });
    expect(d.geocontext).toMatch(/geocontext-front\/o\/r\/map$/);
  });
});
