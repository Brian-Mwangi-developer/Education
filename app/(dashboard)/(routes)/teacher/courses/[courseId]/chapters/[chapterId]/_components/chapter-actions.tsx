"use client";
import ConfirmModal from "@/components/modals/confirm-modal";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import { useRouter } from "next/navigation";
interface ChapterActionsProps {
  disabled: boolean;
  courseId: string;
  chapterId: string;
  isPublished: boolean;
}
const ChapterActions = ({
  disabled,
  courseId,
  chapterId,
  isPublished,
}: ChapterActionsProps) => {
    const router = useRouter();
    const [isLoading, setisLoading] = useState(false);
    const onClick = async()=>{
      try{
        setisLoading(true);
        if(isPublished){
          await axios.patch(`/api/courses/${courseId}/chapters/${chapterId}/unpublish`);
          toast.success("Chapter unpublished");
        }else{
          await axios.patch(`/api/courses/${courseId}/chapters/${chapterId}/publish`);
          toast.success("Chapter published");
        }
        router.refresh();
      }catch(error){
        toast.error("Something went wrong");
      }finally{
        setisLoading(false);
      }
    }
    const onDelete = async() =>{
        try{
            setisLoading(true);
            await axios.delete(`/api/courses/${courseId}/chapters/${chapterId}`);
            toast.success("Chapter deleted");
            router.refresh();
            router.push(`/teacher/courses/${courseId}`);
        }
        catch(error){
            toast.error("Something went wrong");
        }finally{
            setisLoading(false);
        }
    }
  return (
    <div className="flex items-center gap-x-2">
      <Button
        onClick={onClick}
        disabled={disabled || isLoading}
        variant="outline"
        size="sm"
      >
        {isPublished ? "Unpublish" : "Publish"}
      </Button>
      <ConfirmModal onConfirm={onDelete}>
      <Button size="sm" disabled={isLoading}>
        <Trash className="w-4 h-4"/>
      </Button>
      </ConfirmModal>
    </div>
  );
};

export default ChapterActions;
