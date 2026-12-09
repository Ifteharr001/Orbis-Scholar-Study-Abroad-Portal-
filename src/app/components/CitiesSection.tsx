"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CHINA_PROVINCES, type ChinaProvince } from "@/lib/china-provinces";

type ProvinceCounts = Partial<Record<ChinaProvince, number>>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

const provinceImages: Record<ChinaProvince, string> = {
  Beijing: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&q=80",
  Shanghai: "https://images.unsplash.com/photo-1506158669146-619067262a00?w=800&q=80",
  Jiangsu: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=80",
  Zhejiang: "https://images.unsplash.com/photo-1548232979-6c557ee14752?w=800&q=80",
  Hubei: "https://images.unsplash.com/photo-1675586871481-540acf011167?w=800&q=80",
  Guangdong: "https://images.unsplash.com/photo-1523281855495-b46cf55b1e7e?w=800&q=80",
  Shaanxi: "https://images.unsplash.com/photo-1500087326943-dcabb70c026f?w=800&q=80",
  Sichuan: "https://images.unsplash.com/photo-1552203274-e3c7bd771d26?w=800&q=80",
  Anhui: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&q=80",
  Heilongjiang: "https://images.unsplash.com/photo-1500087326943-dcabb70c026f?w=800&q=80",
  Hunan: "https://images.unsplash.com/photo-1552203274-e3c7bd771d26?w=800&q=80",
  Shandong: "https://images.unsplash.com/photo-1578495959700-a617c3600026?w=800&q=80",
  Tianjin: "https://images.unsplash.com/photo-1506158669146-619067262a00?w=800&q=80",
  Liaoning: "https://images.unsplash.com/photo-1523281855495-b46cf55b1e7e?w=800&q=80",
  Chongqing: "https://images.unsplash.com/photo-1552203274-e3c7bd771d26?w=800&q=80",
};

const provinces = CHINA_PROVINCES.map((name) => ({
  name,
  image: provinceImages[name],
}));

const CitiesSection = () => {
  const [universityCounts, setUniversityCounts] = useState<ProvinceCounts>({});
  const [countsError, setCountsError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProvinceCounts = async () => {
      try {
        const response = await fetch("/api/universities/province-counts", {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to load province counts (${response.status})`);
        }

        const result: unknown = await response.json();
        if (!isRecord(result) || !isRecord(result.counts)) {
          throw new Error("Province counts response has an invalid shape");
        }

        const counts: ProvinceCounts = {};
        for (const province of CHINA_PROVINCES) {
          const count = result.counts[province];
          if (typeof count !== "number" || !Number.isSafeInteger(count) || count < 0) {
            throw new Error(`Province count is invalid for ${province}`);
          }
          counts[province] = count;
        }
        setUniversityCounts(counts);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Failed to load province university counts:", error);
          setCountsError(true);
        }
      }
    };

    void fetchProvinceCounts();
    return () => controller.abort();
  }, []);

  return (
    <section className="bg-background py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center md:mb-12">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">
            Study in China
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-foreground md:text-4xl">
            China&apos;s Top 15 Provinces
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Explore universities across China&apos;s most popular study destinations.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {provinces.map((province) => (
            <Link
              key={province.name}
              href={`/universities?province=${encodeURIComponent(province.name)}`}
              className="group relative h-52 overflow-hidden rounded-2xl bg-muted"
            >
              <Image
                src={province.image}
                alt={`${province.name}, China`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {province.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/80">
                    {countsError
                      ? "Count unavailable"
                      : universityCounts[province.name] === undefined
                        ? "Loading universities..."
                        : `${universityCounts[province.name]} ${
                            universityCounts[province.name] === 1 ? "University" : "Universities"
                          }`}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur transition-colors group-hover:bg-primary">
                  <ArrowRight className="h-4 w-4 text-white" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CitiesSection;
