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
        })
        if(!course){
            return new NextResponse("Course Not Found", {status: 404});
        }
       
        const unpublishedCourse = await client.course.update({
            where:{
                id:params.courseId,
                userId
            },
            data:{
                isPublished:false
            }
        })
        return NextResponse.json(unpublishedCourse)
        
    } catch (error) {
        console.log("[Course_ID_UNPUBLISH]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }

}