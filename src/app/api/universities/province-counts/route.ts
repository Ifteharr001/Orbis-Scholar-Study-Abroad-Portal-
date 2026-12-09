import { NextResponse } from "next/server";
import { connect } from "@/lib/db";
import { CHINA_PROVINCES, type ChinaProvince } from "@/lib/china-provinces";
import University from "@/models/University";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connect();

    const counts: Record<ChinaProvince, number> = Object.fromEntries(
      CHINA_PROVINCES.map((province) => [province, 0]),
    ) as Record<ChinaProvince, number>;

    const provinceCounts = await University.aggregate<{
      _id: ChinaProvince;
      count: number;
    }>([
      {
        $match: {
          country: { $regex: "china", $options: "i" },
          province: { $in: [...CHINA_PROVINCES] },
        },
      },
      {
        $group: {
          _id: "$province",
          count: { $sum: 1 },
        },
      },
    ]);

    for (const result of provinceCounts) {
      counts[result._id] = result.count;
    }

    return NextResponse.json({ counts });
  } catch (error) {
    console.error("Fetch province university counts error:", error);
    return NextResponse.json(
      { error: "Failed to fetch province university counts" },
      { status: 500 },
    );
  }
}
