import { NextResponse } from "next/server";
import { connect } from "@/lib/db";
import Application from "@/models/Application";
import User from "@/models/User"; 
import { escapeRegex, getPageMetadata, getPageParams } from "@/lib/admin-pagination";

export async function GET(req: Request) {
  try {
    await connect();

    const { searchParams } = new URL(req.url);
    const query = searchParams.get("query")?.trim() || "";
    const stage = searchParams.get("stage") || "all";
    const { page, pageSize, skip } = getPageParams(searchParams);
    const filter: Record<string, unknown> = {};

    if (query) {
      filter.$or = [
        { universityName: { $regex: escapeRegex(query), $options: "i" } },
        { programName: { $regex: escapeRegex(query), $options: "i" } },
        { applicationId: { $regex: escapeRegex(query), $options: "i" } },
        { studentEmail: { $regex: escapeRegex(query), $options: "i" } },
      ];
    }

    const applicationFilter = stage === "all" ? filter : { ...filter, status: stage };
    const [applications, total, groupedStatuses] = await Promise.all([
      Application.find(applicationFilter)
        .select("applicationId studentEmail universityName programName intakePreference status priority createdAt updatedAt")
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(pageSize)
        .lean(),
      Application.countDocuments(applicationFilter),
      Application.aggregate([
        { $match: filter },
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),
    ]);

    const emails = applications.map((application) => application.studentEmail);
    const students = emails.length
      ? await User.find({ email: { $in: emails } }).select("email name image").lean()
      : [];
    const studentsByEmail = new Map(students.map((student) => [student.email, student]));
    const enrichedApplications = applications.map((application) => {
      const student = studentsByEmail.get(application.studentEmail);
      return {
        ...application,
        studentName: student?.name || "Unknown Student",
        studentImage: student?.image || null,
      };
    });
    const statusCounts = Object.fromEntries(
      groupedStatuses.map((status: { _id: string; count: number }) => [
        status._id,
        status.count,
      ])
    );

    return NextResponse.json({
      applications: enrichedApplications,
      statusCounts,
      pagination: getPageMetadata(page, total),
    });

  } catch (error) {
    console.error("Fetch Applications Error:", error);
    return NextResponse.json({ error: "Failed to fetch applications" }, { status: 500 });
  }
}