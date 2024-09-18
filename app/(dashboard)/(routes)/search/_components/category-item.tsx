"use client";
import { cn } from '@/lib/utils';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React from 'react'
import qs from "query-string";
import { IconType } from "react-icons/lib";

interface CategoryItemsProps{
  label:string
  icon:IconType
  value:string
}
const CategoryItem = ({label, icon:Icon, value}:CategoryItemsProps) => {
  const pathName = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentCategoryId = searchParams.get("categoryId");
  const currentTitle = searchParams.get("title");
  const isActive = currentCategoryId === value;
  const onClick =()=>{
    const url = qs.stringifyUrl({
      url:pathName,
      query:{
        title:currentTitle,
        categoryId: isActive ? null : value,
      }
    }, {skipNull: true, skipEmptyString:true});
    router.push(url);
  }
  return (
   <button
   className={cn(
    "py-2 px-3 text-sm border border-slate-200 rounded-full flex items-center gap-x-1 hover:border-sky-700 transition",
    isActive && "border-sky-700 bg-sky-200/20 text-sky-800"
    )}
    type='button'
    onClick={onClick}>
    {Icon && <Icon size={20} />}
    <div className='truncate'>
      {label}
      </div>
   </button>
  )
}

export default CategoryItem