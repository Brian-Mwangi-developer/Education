import { client } from "@/lib/prisma";
import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server"

export async function POST(
    request: Request,
    {params} :{params: {courseId:string}}
) {
    try {
        const { userId } = auth();
        const { title } = await request.json(); 
        if (!userId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }
        const courseOwner = await client.course.findUnique({
            where: {
                id: params.courseId,
                userId
            }
        })
        if (!courseOwner) {
            return new NextResponse("Unauthorized", { status: 401 });
        }
        const lastChapter = await client.chapter.findFirst({
            where: {
                courseId: params.courseId
            },
            orderBy: {
                position: "desc",
            }
        });
        const newPosition = lastChapter ? lastChapter.position + 1 : 1;
        const chapter = await client.chapter.create({
            data: {
                title,
                courseId: params.courseId,
                position:newPosition
            }
        })
        return NextResponse.json(chapter);
    } catch (error) {
        console.log("[CHAPTERS] Something went wrong", error)
        return new NextResponse("Internal Error", { status: 500 });
    }
}