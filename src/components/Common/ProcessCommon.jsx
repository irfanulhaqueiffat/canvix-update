import React from 'react'

const ProcessCommon = ({icon, head, p}) => {
  return (
    <>
    <div className='w-full lg:w-[227px]'>


    <div className='flex  gap-[28px] items-center mt-10 lg:mt-0'>
        <div className="icon w-[60px] lg:w-[82px] h-[60px] lg:h-[82px] bg-[#0c0c0c] rounded-full flex items-center justify-center">
            {icon}
            </div>
        <div className="head">
            <h2 className='text-black font-semibold text-2xl lg:text-[30px] font-roboto-sherif'>{head}</h2>
        </div>
    </div>
    <p className='w-[195px] mt-8 font-DM text-[14px] lg:text-[16px] font-[400px]'>{p}</p>

    </div>
    </>
  )
}

export default ProcessCommon