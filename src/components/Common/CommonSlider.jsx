import React from 'react'

const CommonSlider = ({img, h21, h22, h23}) => {
  return (
    <>
    <div className='flex flex-col items-center justify-center bg-[#F4F4F4] rounded-[20px] pt-11 pb-11'>
        <div className="slImg w-[150px]"><img src={img} alt="" /></div>
        <h2 className='w-full lg:w-[1313px] font-roboto-sherif font-bold text-[25px] text-black mt-[35px] text-center'>{h21}</h2>
        <h2 className='font-semibold font-roboto-sherif text-[20px] text-black mt-9 mb-1'>{h22}</h2>
        <h2 className='font-normal font-DM text-[16px] text-black'>{h23}</h2>
    </div>
    
    </>
  )
}

export default CommonSlider