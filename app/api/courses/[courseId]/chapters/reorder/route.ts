import { client } from "@/lib/prisma";
import { auth } from "@clerk/nextjs";
import { NextResponse } from "next/server";

export async function PUT(
  request: Request,
  { params }: { params: { courseId: string } }
) {
  try {
    const { userId } = auth();
    if (!userId) {
      return new NextResponse("Unauthorized", { status: 401 });
    }
    const {list} = await request.json()
    const OwnCourse = await client.course.findUnique({
      where: {
        id: params.courseId,
        userId: userId,
      },
    });
    if(!OwnCourse){
      return new NextResponse("Unauthorized", { status: 401 });
    }

    for (let item of list){
        await client.chapter.update({
        where:{id:item.id},
        data:{position:item.position}
        })
    }

    return new NextResponse("Success", { status: 200 });

  } catch (error) {
    console.log("[REORDER]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
