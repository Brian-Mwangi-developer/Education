import { client } from "@/lib/prisma";
import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server";
import Mux from "@mux/mux-node";

const mux = new Mux({
    tokenId: process.env["MUX_TOKEN_ID"],
    tokenSecret: process.env["MUX_TOKEN_SECRET"],
  });
  
  const { video } = mux;

export async function DELETE(
    request: Request,
    {params}:{params: {courseId:string}}){
        try{
            const { userId } = auth();
            const { courseId } = params
            if (!userId) {
                return new NextResponse("Unauthorized", { status: 401 });
            }
            const course = await client.course.findUnique({
                where:{
                    id:params.courseId,
                    userId
                },
                include:{
                    chapters:{
                        include:{
                            muxData:true,
                        }
                    }
                }
            });
            if(!course){
                return new NextResponse("Course Not Found", { status: 404 });
            }
            for (const chapter of course.chapters){
                if(chapter.muxData){
                    await video.assets.delete(chapter.muxData.assetId);
                }
            }
            const deletedCourse = await client.course.delete({
                where:{
                    id:params.courseId
                }
            });
            return NextResponse.json(deletedCourse);
            
        }catch(error){
            console.log("[Course_ID] Something went wrong", error);
            return new NextResponse("Internal Error", { status: 500 });
        }
    }  

export async function PATCH(
    request: Request,
    {params}:{params: {courseId:string}}
) {
    try {
        const { userId } = auth();
        const { courseId } = params
        const values = await request.json();

        if (!userId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }
        const course = await client.course.update({
            where: {
                id: courseId,
                userId
            },
            data: {
                ...values
            }
        })
        return NextResponse.json(course);
    } catch (error) {
        console.log("[Course_ID] Something went wrong", error)
        return new NextResponse("Internal Error", { status: 500 });
    }
}