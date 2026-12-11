import { describe, expect, it } from "vitest";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";
import { homeHeroSlides } from "@/data/home";
import { BUSINESS, isShopOpenNow } from "@/data/business";
import { specialPages } from "@/pages/SpecialPage";

describe("hero and keyword rules", () => {
  it.each(services.map((service) => [service.name, service.heroTitle] as const))("%s has a hero heading at or below 60 characters", (_name, heading) => {
    expect(heading.length).toBeLessThanOrEqual(60);
  });

  it.each(homeHeroSlides.map((slide) => [slide.eyebrow, slide.title] as const))("%s home hero is at or below 60 characters", (_name, heading) => {
    expect(heading.length).toBeLessThanOrEqual(60);
  });

  it.each(Object.values(specialPages).map((page) => [page.eyebrow, page.title] as const))("%s page hero is at or below 60 characters", (_name, heading) => {
    expect(heading.length).toBeLessThanOrEqual(60);
  });

  it.each(blogPosts.map((post) => [post.slug, post.heroTitle] as const))("%s article hero is at or below 60 characters", (_slug, heading) => {
    expect(heading.length).toBeLessThanOrEqual(60);
  });

  it("gives every service a unique URL and primary keyword", () => {
    expect(new Set(services.map((service) => service.path)).size).toBe(services.length);
    expect(new Set(services.map((service) => service.primaryKeyword)).size).toBe(services.length);
  });

  it("uses 120–160 character service descriptions", () => {
    for (const service of services) {
      expect(service.description.length, service.slug).toBeGreaterThanOrEqual(120);
      expect(service.description.length, service.slug).toBeLessThanOrEqual(160);
    }
  });
});

describe("blog citation and internal-link rules", () => {
  it("publishes the planned pillar and nine cluster guides", () => {
    expect(blogPosts).toHaveLength(10);
  });

  it.each(blogPosts.map((post) => [post.slug, post] as const))("%s has exactly three contextual internal links", (_slug, post) => {
    expect(post.sections.filter((section) => section.link)).toHaveLength(3);
  });

  it.each(blogPosts.map((post) => [post.slug, post] as const))("%s has three to five valid media sources", (_slug, post) => {
    expect(post.sources.length).toBeGreaterThanOrEqual(3);
    expect(post.sources.length).toBeLessThanOrEqual(5);
    for (const source of post.sources) {
      expect(source.url).toMatch(/^https:\/\//);
      expect(source.url).not.toMatch(/repairpal|caradvise|yourmechanic|openbay|mechanicadvisor|autmd/i);
    }
    for (const section of post.sections.filter((section) => section.source !== undefined)) {
      expect(post.sources[section.source!]).toBeDefined();
    }
  });
});

describe("published business details and hours", () => {
  it("uses the supplied Detroit address and verified public phone", () => {
    expect(BUSINESS.address).toBe("17711 Van Dyke Ave, Detroit, MI 48234");
    expect(BUSINESS.phoneDisplay).toBe("(313) 365-8560");
    expect(BUSINESS.email).toBe("salesnservice67@gmail.com");
  });

  it("opens at 9 AM and closes at 5 PM on weekdays", () => {
    expect(isShopOpenNow(new Date(2026, 11, 11, 8, 59))).toBe(false);
    expect(isShopOpenNow(new Date(2026, 11, 11, 9, 0))).toBe(true);
    expect(isShopOpenNow(new Date(2026, 11, 11, 16, 59))).toBe(true);
    expect(isShopOpenNow(new Date(2026, 11, 11, 17, 0))).toBe(false);
  });

  it("stays closed on weekends", () => {
    expect(isShopOpenNow(new Date(2026, 11, 12, 12, 0))).toBe(false);
    expect(isShopOpenNow(new Date(2026, 11, 13, 12, 0))).toBe(false);
  });
});
