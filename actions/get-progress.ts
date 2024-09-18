import { client } from "@/lib/prisma"


export const getProgress = async(
    userId:string,
    courseId:string,
):Promise<number> => {
    try{
        const publishedChapters = await client.chapter.findMany({
            where:{
                courseId:courseId,
                isPublished:true
            },
            select:{
                id:true,
            }
        })
        const publishedChaptersIds = publishedChapters.map((chapter)=>chapter.id);
        const validCompletedChapters = await client.userProgress.count({
            where:{
                userId:userId,
                chapterId:{
                    in:publishedChaptersIds,
                },
                isCompleted:true
            }
        })
        const progressPercentage=(validCompletedChapters/publishedChapters.length)*100;

        return progressPercentage;

    }catch(error){
        console.log("[Get_Progress]", error)
        return 0
    }
}