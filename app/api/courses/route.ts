import { client } from "@/lib/prisma";
import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server"

export async function POST(request: Request) { 
    try {
        const { userId } = auth()
        const { title } = await request.json()
        if (!userId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }
        const course = await client.course.create({
            data: {
                userId,
                title,
            }
        })
        return NextResponse.json(course)
    } catch (error) {
        console.log("[Courses] Something went wrong", error)
        return new NextResponse("Internal Error", { status: 500 });
    }
}