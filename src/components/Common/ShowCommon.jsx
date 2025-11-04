import React from 'react'
import { GoArrowUpRight } from "react-icons/go";

const ShowCommon = ({img, head , ptext}) => {
  return (
    <>
    <div className="card relative w-full lg:w-[664px] group">
        <div className="img w-full lg:w-[663px] relative ">
            <div className='absolute bg-black inset-0 opacity-0 group-hover:opacity-30 rounded-2xl'></div>
            <img src={img} alt="" />
            </div>
        <h2 className='text-2xl lg:text-[30px] text-black font-roboto-sherif font-semibold mt-6'>{head}</h2>
        <p className='text-[12px] lg:text-[18px] text-black font-DM font-normal mt-[10px]'>{ptext}</p>


            <div className='absolute top-[40%] left-[50%] translate-[-50%] w-8 h-8 lg:w-[50px] lg:h-[50px] rounded-full flex justify-center items-center bg-[#0c0c0c] text-white invisible group-hover:visible'>
                <a href="#" className=''>
                    <GoArrowUpRight className='text-2xl lg:text-4xl'/>
                </a>
            </div>

    </div>
    
    
    </>
  )
}

export default ShowCommon