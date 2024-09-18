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

      const unpublishedChapter =  await client.chapter.update({
        where:{
            id:params.chapterId,
            courseId:params.courseId
        },
        data:{
            isPublished:false,
        }
      });
      const publishedChapterInCourse = await client.chapter.findMany({
        where:{
            courseId:params.courseId,
            isPublished:true
        }
      })
      if(!publishedChapterInCourse.length){
        await client.course.update({
            where:{
                id:params.courseId,
            },
            data:{
                isPublished:false
            }
        })
      }
        return NextResponse.json(unpublishedChapter);
    } catch (error) {
        console.log("[ChAPTER_UNPUBLISH]", error)
        return new NextResponse("Internal Error", { status: 500 });
    }
    
}