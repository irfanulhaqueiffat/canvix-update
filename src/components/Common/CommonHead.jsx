import React from 'react'

const CommonHead = ({common1, common2}) => {
  return (
    <>
    <h3 className='text-xl lg:text-[30px] font-roboto-sherif font-normal text-brand text-center'>{common1} </h3>
    <h2 className='lg:w-[695px] text-[29px] lg:text-[64px] font-roboto-sherif font-semibold text-[#0C0C0C] m-auto text-center'>{common2}</h2>
    
    </>
  )
}

export default CommonHead