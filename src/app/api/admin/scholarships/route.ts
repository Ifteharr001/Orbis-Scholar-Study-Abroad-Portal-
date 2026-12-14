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
    const scholarshipMatch = query
      ? {
          $or: [
            { "scholarships.name": { $regex: escapeRegex(query), $options: "i" } },
            { "scholarships.type": { $regex: escapeRegex(query), $options: "i" } },
            { name: { $regex: escapeRegex(query), $options: "i" } },
          ],
        }
      : {};

    const [result] = await University.aggregate([
      { $unwind: "$scholarships" },
      { $match: scholarshipMatch },
      {
        $facet: {
          data: [
            { $sort: { name: 1, "scholarships.name": 1, "scholarships._id": 1 } },
            { $skip: skip },
            { $limit: pageSize },
            {
              $project: {
                _id: { $ifNull: ["$scholarships._id", "$scholarships.id"] },
                name: "$scholarships.name",
                type: "$scholarships.type",
                tuitionFee: "$scholarships.tuitionFee",
                accommodationFee: "$scholarships.accommodationFee",
                insuranceFee: "$scholarships.insuranceFee",
                monthlyStipend: "$scholarships.monthlyStipend",
                yearlyStipend: "$scholarships.yearlyStipend",
                dormCover: "$scholarships.dormCover",
                universityId: "$_id",
                universityName: "$name",
                universityLogo: "$logo",
                country: "$country",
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
    console.error("Fetch Scholarships Error:", error);
    return NextResponse.json({ error: "Failed to fetch scholarships" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const scholarshipId = searchParams.get("id");
    const universityId = searchParams.get("uniId");

    if (!scholarshipId || !universityId) {
      return NextResponse.json({ error: "IDs are required" }, { status: 400 });
    }

    await connect();

    await University.findByIdAndUpdate(universityId, {
      $pull: { scholarships: { _id: scholarshipId } }
    });

    return NextResponse.json({ success: true, message: "Scholarship deleted successfully" });

  } catch (error) {
    console.error("Delete Scholarship Error:", error);
    return NextResponse.json({ error: "Failed to delete scholarship" }, { status: 500 });
  }
}