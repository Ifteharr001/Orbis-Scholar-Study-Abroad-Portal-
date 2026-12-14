import { NextResponse } from "next/server";
import { connect } from "@/lib/db";
import User from "@/models/User";
import Application from "@/models/Application";
import Segment from "@/models/Segment"; 
import bcrypt from "bcryptjs";
import { escapeRegex, getPageMetadata, getPageParams } from "@/lib/admin-pagination";

export async function GET(req: Request) {
  try {
    await connect();

    const { searchParams } = new URL(req.url);
    const query = searchParams.get("query")?.trim() || "";
    const segmentId = searchParams.get("segment");
    const status = searchParams.get("status");
    const { page, pageSize, skip } = getPageParams(searchParams);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const andConditions: any[] = [
      { role: "student" }
    ];

    if (query) {
      andConditions.push({
        $or: [
          { name: { $regex: escapeRegex(query), $options: "i" } },
          { email: { $regex: escapeRegex(query), $options: "i" } },
        ]
      });
    }

    if (status && status !== "all") {
      andConditions.push({ status });
    }

    if (segmentId) {
      const segment = await Segment.findById(segmentId);
      
      if (segment && segment.conditions && segment.conditions.length > 0) {
        
        console.log("Applying Conditions:", segment.conditions);

        segment.conditions.forEach((condition: string) => {
          const lowerCond = condition.toLowerCase(); 
          const parts = condition.split("="); 
          
          if (parts.length > 1) {
            const val = parts[1].trim(); 

            if (lowerCond.includes("status")) {
              andConditions.push({ status: val.toLowerCase() });
            }

            if (lowerCond.includes("country")) {
              andConditions.push({ country: { $regex: escapeRegex(val), $options: "i" } });
            }

            if (lowerCond.includes("program")) {
              andConditions.push({
                $or: [
                  { programPreference: { $regex: escapeRegex(val), $options: "i" } },
                  { "programPreference.degree": { $regex: escapeRegex(val), $options: "i" } }
                ]
              });
            }

            if (lowerCond.includes("intake")) {
               andConditions.push({
                 $or: [
                   { intakePreference: { $regex: escapeRegex(val), $options: "i" } },
                   { notes: { $regex: escapeRegex(val), $options: "i" } }
                 ]
               });
            }

            if (lowerCond.includes("counselor")) {
               andConditions.push({
                 $or: [
                   { counselor: { $regex: escapeRegex(val), $options: "i" } },
                   { notes: { $regex: escapeRegex(val), $options: "i" } }
                 ]
               });
            }
            
            if (lowerCond.includes("gender")) {
               andConditions.push({ gender: { $regex: `^${escapeRegex(val)}$`, $options: "i" } });
            }
          }
        });
      }
    }

    const filter = { $and: andConditions };
    const [students, total] = await Promise.all([
      User.find(filter)
        .select("name email phone country status createdAt image programPreference")
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(pageSize)
        .lean(),
      User.countDocuments(filter),
    ]);

    const studentEmails = students.map((student) => student.email);
    const applications = studentEmails.length
      ? await Application.find({ studentEmail: { $in: studentEmails } })
          .select("studentEmail programName universityName")
          .lean()
      : [];
    const applicationsByEmail = new Map<string, Array<{
      _id: string;
      programName: string;
      universityName: string;
    }>>();

    applications.forEach((application) => {
      const studentApplications = applicationsByEmail.get(application.studentEmail) || [];
      studentApplications.push({
        _id: application._id.toString(),
        programName: application.programName,
        universityName: application.universityName,
      });
      applicationsByEmail.set(application.studentEmail, studentApplications);
    });

    const studentsWithApps = students.map((student) => ({
      ...student,
      applications: applicationsByEmail.get(student.email) || [],
    }));

    return NextResponse.json({
      students: studentsWithApps,
      pagination: getPageMetadata(page, total),
    });

  } catch (error) {
    console.error("Fetch Students Error:", error);
    return NextResponse.json({ error: "Failed to fetch students" }, { status: 500 });
  }
}
export async function POST(req: Request) {
  try {
    await connect();
    const body = await req.json();

    const { 
      firstName, lastName, email, phone, country, gender, 
      dateOfBirth, programPreference, intakePreference, 
      counselor, address, notes 
    } = body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: "Email already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash("123456", 10);
    const combinedNotes = `Intake: ${intakePreference || "N/A"}, Counselor: ${counselor || "N/A"}. ${notes || ""}`;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const studentData: any = {
      name: `${firstName} ${lastName}`,
      email,
      password: hashedPassword,
      role: "student",
      phone,
      country,
      gender,
      dob: dateOfBirth,
      address,
      status: "active",
      programPreference: programPreference, 
      notes: combinedNotes 
    };

    const newStudent = await User.create(studentData);

    return NextResponse.json({ 
      message: "Student created successfully", 
      student: newStudent 
    }, { status: 201 });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("Create Student Error:", error);
    return NextResponse.json({ message: error.message || "Internal Server Error" }, { status: 500 });
  }
}