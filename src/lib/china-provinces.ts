export const CHINA_PROVINCES = [
  "Beijing",
  "Shanghai",
  "Jiangsu",
  "Zhejiang",
  "Hubei",
  "Guangdong",
  "Shaanxi",
  "Sichuan",
  "Anhui",
  "Heilongjiang",
  "Hunan",
  "Shandong",
  "Tianjin",
  "Liaoning",
  "Chongqing",
] as const;

export type ChinaProvince = (typeof CHINA_PROVINCES)[number];

export function isChinaCountry(country: unknown): boolean {
  return typeof country === "string" && country.trim().toLowerCase().includes("china");
}

export function normalizeChinaProvince(value: unknown): ChinaProvince | undefined {
  if (typeof value !== "string") return undefined;

  return CHINA_PROVINCES.find(
    (province) => province.toLowerCase() === value.trim().toLowerCase(),
  );
}
