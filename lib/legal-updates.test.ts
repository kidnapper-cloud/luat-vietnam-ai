import { describe, expect, it } from "vitest";
import { isMonitoredDomain, monitorDomains } from "./legal-updates";

describe("legal update monitor", () => {
  it("covers every public legal domain", () => {
    expect(new Set(monitorDomains.map((item) => item.slug)).size).toBe(5);
    expect(["dat-dai-bat-dong-san", "giao-thong-duong-bo", "duong-sat", "xuat-nhap-khau", "thue"].every(isMonitoredDomain)).toBe(true);
  });

  it("uses focused queries for every domain", () => {
    expect(monitorDomains.every((item) => item.query.length > 20)).toBe(true);
  });
});
