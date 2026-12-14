import { NextResponse } from "next/server";
import { connect } from "@/lib/db";
import University from "@/models/University";
import { isChinaCountry, normalizeChinaProvince } from "@/lib/china-provinces";
import { escapeRegex, getPageMetadata, getPageParams } from "@/lib/admin-pagination";

export async function GET(req: Request) {
  try {
    await connect();
    const { searchParams } = new URL(req.url);
    const { page, pageSize, skip } = getPageParams(searchParams);
    const query = searchParams.get("query")?.trim();
    const filter = query
      ? {
          $or: [
            { name: { $regex: escapeRegex(query), $options: "i" } },
            { country: { $regex: escapeRegex(query), $options: "i" } },
          ],
        }
      : {};

    const [universities, total] = await Promise.all([
      University.aggregate([
        { $match: filter },
        { $sort: { createdAt: -1, _id: -1 } },
        { $skip: skip },
        { $limit: pageSize },
        {
          $project: {
            name: 1,
            country: 1,
            location: 1,
            ranking: 1,
            slug: 1,
            image: 1,
            logo: 1,
            tuitionFee: 1,
            "fees.bachelor.tuition": 1,
            "fees.master.tuition": 1,
            deadline: 1,
            intakes: 1,
            programCount: { $size: { $ifNull: ["$programs", []] } },
            scholarshipCount: { $size: { $ifNull: ["$scholarships", []] } },
          },
        },
      ]),
      University.countDocuments(filter),
    ]);

    return NextResponse.json({
      success: true,
      data: universities,
      pagination: getPageMetadata(page, total),
    });
  } catch (error) {
    console.error("Fetch universities error:", error);
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await connect();

    if (isChinaCountry(body.country)) {
      const province = normalizeChinaProvince(body.province);
      if (!province) {
        return NextResponse.json({ error: "Select a valid province for universities in China" }, { status: 400 });
      }
      body.province = province;
    }

    if (!body.slug) {
      body.slug = body.name.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "");
    }

    const existing = await University.findOne({ slug: body.slug });
    if (existing) {
      return NextResponse.json({ error: "University with this name already exists" }, { status: 400 });
    }

    const newUniversity = await University.create(body);
    return NextResponse.json({ success: true, data: newUniversity });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create" }, { status: 500 });
  }
}