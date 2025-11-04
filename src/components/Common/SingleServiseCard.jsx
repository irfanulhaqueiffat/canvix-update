import React from 'react'

const SingleServiseCard = ({cardIcon, cardHeading, cardText}) => {
  return (
    <>
    <div className='w-full h-[368px] p-[45px] lg:w-[422px] rounded-[20px] bg-[#F4F4F4] hover:bg-[#0c0c0c] duration-[.4s] group'>
        <div className='w-14 h-14 lg:w-20 lg:h-20 rounded-full flex justify-center items-center bg-[#0c0c0c] group-hover:bg-[#F4F4F4] text-white group-hover:text-[#0c0c0c]'>{cardIcon}</div>
        <h2 className='text-[18px] lg:text-[25px] font-roboto-sherif font-medium text-[#0c0c0c] group-hover:text-[#F4F4F4] mt-10 lg:mt-[62px]'>{cardHeading}</h2>
        <p className='text-[14px] lg:text-lg font-DM font-normal text-[#0c0c0c] group-hover:text-[#F4F4F4] tracking-[3%] mt-[15px]'>{cardText}</p>

    </div>
    
    </>
  )
}

export default SingleServiseCard