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
    const programMatch = query
      ? {
          $or: [
            { "programs.name": { $regex: escapeRegex(query), $options: "i" } },
            { "programs.degree": { $regex: escapeRegex(query), $options: "i" } },
            { name: { $regex: escapeRegex(query), $options: "i" } },
          ],
        }
      : {};

    const [result] = await University.aggregate([
      { $unwind: "$programs" },
      { $match: programMatch },
      {
        $facet: {
          data: [
            { $sort: { name: 1, "programs.name": 1, "programs._id": 1 } },
            { $skip: skip },
            { $limit: pageSize },
            {
              $project: {
                _id: { $ifNull: ["$programs._id", "$programs.id"] },
                name: "$programs.name",
                degree: "$programs.degree",
                language: "$programs.language",
                duration: "$programs.duration",
                tuitionFee: "$programs.tuitionFee",
                hasScholarship: "$programs.hasScholarship",
                universityId: "$_id",
                universityName: "$name",
                universityLogo: "$logo",
                country: "$country",
                location: "$location",
              },
            },
          ],
          total: [{ $count: "count" }],
        },
      },
    ]);

    const total = result?.total[0]?.count || 0;
    return NextResponse.json({
      success: true,
      data: result?.data || [],
      pagination: getPageMetadata(page, total),
    });

  } catch (error) {
    console.error("Fetch Programs Error:", error);
    return NextResponse.json({ error: "Failed to fetch programs" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const programId = searchParams.get("id");
    const universityId = searchParams.get("uniId");

    if (!programId || !universityId) {
      return NextResponse.json({ error: "IDs are required" }, { status: 400 });
    }

    await connect();

    await University.findByIdAndUpdate(universityId, {
      $pull: { programs: { _id: programId } }
    });

    return NextResponse.json({ success: true, message: "Program deleted successfully" });

  } catch (error) {
    console.error("Delete Program Error:", error);
    return NextResponse.json({ error: "Failed to delete program" }, { status: 500 });
  }
}