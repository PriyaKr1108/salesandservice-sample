import { describe, expect, it } from "vitest";
import { getImage, logoAsset, resolveAssetUrl } from "./assets";

describe("images on external hosting", () => {
  it("loads the shield from the public asset host instead of Render", () => {
    expect(logoAsset.url).toBe("https://salesandservice-sample.lovable.app/__l5e/assets-v1/546cba4a-8304-45ec-b729-68da754e9680/logo-shield.png");
  });

  it.each(["alignment", "tires", "truck", "brakes", "suspension", "tireRepair", "diagnostics", "fleet", "roadside", "about", "maintenance"])("resolves %s independently of the website host", (key) => {
    expect(new URL(getImage(key).url).origin).toBe("https://salesandservice-sample.lovable.app");
    expect(new URL(getImage(key).url).pathname).toMatch(/^\/__l5e\/assets-v1\//);
  });

  it("keeps normal local and external URLs unchanged", () => {
    expect(resolveAssetUrl("/favicon.png")).toBe("/favicon.png");
    expect(resolveAssetUrl("https://example.com/photo.webp")).toBe("https://example.com/photo.webp");
  });

  it("resolves the fallback image too", () => {
    expect(getImage("unknown")).toEqual(getImage("alignment"));
  });
});