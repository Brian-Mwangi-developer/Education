import { client } from "@/lib/prisma";
import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server";


export async function PUT(request:Request,
    {params}:{params:{courseId:string,chapterId:string}}
){
    try {
        const {userId} = auth();
        const {isCompleted} = await request.json();
        if(!userId){
            return new NextResponse("Unauthorized", {status: 401});
        }
        const userProgress = await client.userProgress.upsert({
            where:{
                userId_chapterId:{
                    userId,
                    chapterId:params.chapterId
                },
            },
            update:{
                isCompleted
            },
            create:{
                userId,
                chapterId:params.chapterId,
                isCompleted,
            }
        })
        
        return NextResponse.json(userProgress);
    } catch (error) {
        console.log("[CHAPTER_ID_PROGRESS]",error);
        return new NextResponse("Internal Error", { status: 500 });
    }

}