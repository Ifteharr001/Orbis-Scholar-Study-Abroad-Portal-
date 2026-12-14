import { NextResponse } from "next/server";
import { connect } from "@/lib/db";
import University from "@/models/University";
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
      University.find(filter)
        .select("name logo country intakes")
        .sort({ name: 1 })
        .skip(skip)
        .limit(pageSize)
        .lean(),
      University.countDocuments(filter),
    ]);

    return NextResponse.json({
      success: true,
      data: universities,
      pagination: getPageMetadata(page, total),
    });

  } catch (error) {
    console.error("Fetch Intakes Error:", error);
    return NextResponse.json({ error: "Failed to fetch intakes" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { id, intakes } = body; 

    if (!id || !Array.isArray(intakes)) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    }

    await connect();

    await University.findByIdAndUpdate(id, {
      $set: { intakes: intakes }
    });

    return NextResponse.json({ success: true, message: "Intakes updated successfully" });

  } catch (error) {
    console.error("Update Intake Error:", error);
    return NextResponse.json({ error: "Failed to update intakes" }, { status: 500 });
  }
}