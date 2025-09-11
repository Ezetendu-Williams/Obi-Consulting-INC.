import connectDatabase from "@/configs/connectDatabase";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    await connectDatabase();
    const {email} = await request.json();
    if (!email) {
        return NextResponse.json({
            success: false,
            message: "Email cannot be empty."
        })
    }

    if (typeof email !== "string") {
        return NextResponse.json({
            success: false,
            message: "Invalid email type"
        })
    }

    
  } catch (error: any) {
    const message = error?.response?.data?.message || error?.message;
    return NextResponse.json({
      success: false,
      message,
    });
  }
}
