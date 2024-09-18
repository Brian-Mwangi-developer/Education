import { client } from "@/lib/prisma";
import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server";


export async function PATCH(request:Request,
    {params}:{params:{courseId:string,chapterId:string}}
){
    try {
        const {userId} = auth();
        if(!userId){
            return new NextResponse("Unauthorized", {status: 401});
        }
      const ownCourse = await client.course.findUnique({
        where:{
            id:params.courseId,
            userId
        }
      })
      if(!ownCourse){ 
        return new NextResponse("Unauthorized", {status: 401});
      }
      const chapter = await client.chapter.findUnique({
        where:{
            id:params.chapterId,
            courseId:params.courseId
        }
      });
      const muxData = await client.muxData.findUnique({
          where:{
            chapterId:params.chapterId,
          }
      })

      if(!chapter || !muxData || !chapter.title || !chapter.description || !chapter.videoUrl){
        return new NextResponse("Missing Required Fields", {status: 400});
      }
      const publishedChapter =  await client.chapter.update({
        where:{
            id:params.chapterId,
            courseId:params.courseId
        },
        data:{
            isPublished:true,
        }
      })
        return NextResponse.json(publishedChapter);
    } catch (error) {
        console.log("[PUBLISH_CHAPTER]", error)
        return new NextResponse("Internal Error", { status: 500 });
    }
    
}