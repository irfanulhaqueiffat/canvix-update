import React from 'react'
import CommonHead from './Common/CommonHead'
import ProcessCommon from './Common/ProcessCommon'
import { IoBulbOutline } from "react-icons/io5";
import { CiMail } from "react-icons/ci";
import { VscSettings } from "react-icons/vsc";
import { SiSpeedtest } from "react-icons/si";

const Process = () => {
  return (
    <>
    <div id='process' className='mt-[107px] container'>

    <CommonHead common1={'Process'} common2={'Process that moves things forward'}/>
    <div className='flex flex-wrap justify-center lg:justify-between items-center mt-20 px-4 lg:px-0'>
        <ProcessCommon icon={<IoBulbOutline className='text-4xl text-primary'/>} head={'Ideate'} p={'The ideation process is a crucial phase in the design process where creative thinking and brainstorming'}/>
        <ProcessCommon icon={<CiMail className='text-4xl text-primary'/>} head={'Reserach'} p={'Research is a critical component of the design process, helping designers understand the problem'}/>
        <ProcessCommon icon={<VscSettings className='text-4xl text-primary'/>} head={'Create'} p={'Designing a process involves several key steps to ensure clarity, efficiency, successful implementation'}/>
        <ProcessCommon icon={<SiSpeedtest className='text-4xl text-primary'/>} head={'Testing'} p={'Testing is a crucial phase in the design process to ensure that the product or system meets the specified requirements'}/>
    </div>
    </div>
    
    
    </>
  )
}

export default Process