import { describe, expect, it } from "vitest";
import { countLabel, money, percent } from "@/lib/format";

const plain = (s: string) => s.replace(/\u00a0/g, " ");

describe("money", () => {
  it("usa sempre il separatore delle migliaia", () => {
    // Regressione: alcune pagine mostravano "2650,81 €" e altre "2.398,40 €".
    expect(plain(money(265081))).toBe("2.650,81 €");
    expect(plain(money(-123456789))).toBe("-1.234.567,89 €");
  });
  it("non mostra uno zero negativo", () => {
    // Regressione: un debito nullo compariva come "-0,00 €".
    expect(plain(money(-0))).toBe("0,00 €");
  });
  it("rispetta la valuta", () => {
    expect(plain(money(1050, "USD"))).toBe("10,50 USD");
  });
});

describe("percent", () => {
  it("usa la virgola decimale", () => {
    expect(percent(55)).toBe("55,0%");
    expect(percent(-12.34)).toBe("-12,3%");
  });
});

describe("countLabel", () => {
  it("accorda il nome al numero", () => {
    expect(countLabel(1, "elemento", "elementi")).toBe("1 elemento");
    expect(countLabel(0, "elemento", "elementi")).toBe("0 elementi");
  });
});
