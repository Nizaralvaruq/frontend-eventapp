import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import React from 'react'

interface Props{
    page: number;
    totalPage: number;
    onPage: (page:number)=>void;
}

const Pagination = ({page, totalPage, onPage}: Props) => {
  return (
     <div className="mt-8 flex justify-center items-center gap-2">
            <button disabled={page === 1} onClick={() => onPage(page - 1)} type="button" aria-label="Previous" className="mr-4 disabled:cursor-not-allowed">
                <ArrowLeftIcon className="text-blue-300 size-4"/>
            </button>
        
            <div className="flex gap-2 text-gray-500 text-sm md:text-base">
                {Array.from({length: totalPage}, (_, i)=>(
                    <button key={i}
                        onClick={()=>onPage(i+1)}
                        type="button"
                        className={`flex items-center justify-center active:scale-95 w-9 md:w-12 h-9 md:h-12 aspect-square rounded-md transition-all ${page === i+1 ? "bg-blue-500 border border-blue-500 text-white" : "bg-white border border-gray-200 text-gray-500"}`}>{i+1}</button>
                ))}
            </div>
            <button disabled={page === totalPage} onClick={()=>onPage(page+1)} type="button" aria-label="Next" className="ml-4 disabled:cursor-not-allowed">
                <ArrowRightIcon className="text-blue-300 size-4"/>
            </button>
        </div>
  )
}

export default Pagination