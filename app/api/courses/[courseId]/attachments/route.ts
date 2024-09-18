import { client } from "@/lib/prisma";
import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server"

export async function POST(
    request: Request,
    { params }: { params: { courseId: string } }) {
        try {
            const { userId } = auth();
            const { url } = await request.json();
            if (!userId) { 
                return new NextResponse("Unauthorized", { status: 401 });
            }
            const courseOwner = await client.course.findUnique({
                where: {
                    id: params.courseId,
                    userId: userId
                },    
            })
            if (!courseOwner) {
                return new NextResponse("Unauthorized", { status: 401 });
            }
            const attachment = await client.attachment.create({
                data: {
                    url,
                    name:url.split('/').pop(),
                    courseId: params.courseId
                }
            })
            return NextResponse.json(attachment);

        } catch (error) {
            console.log("[Course_ID_ATTCHMENTS] Something went wrong", error)
            return new NextResponse("Internal Error", { status: 500 });
        }
    }