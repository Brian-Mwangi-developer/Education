import { client } from "@/lib/prisma";
import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server";

export async function PATCH(request:Request,
    {params}: {params: {courseId:string}}
){
    try {
        const {userId} =auth();
        if(!userId){
            return new NextResponse("Unauthorized", {status: 401});
        }
        const course = await client.course.findUnique({
            where:{
                id:params.courseId,
                userId
            },
            include:{
                chapters:{
                    include:{
                        muxData:true
                    }
                }
            }
        })
        if(!course){
            return new NextResponse("Course Not Found", {status: 404});
        }
        const hasPublishedChapters = course.chapters.some(chapter => chapter.isPublished);

        if(!course.title || !course.description || !course.imageUrl  || !course.categoryId || !hasPublishedChapters){
            return new NextResponse("Missing required fields", {status: 400});
        }
        const publishedCourse = await client.course.update({
            where:{
                id:params.courseId,
                userId
            },
            data:{
                isPublished:true
            }
        })
        return NextResponse.json(publishedCourse)
        
    } catch (error) {
        console.log("[Course_ID_PUBLISH]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }

}