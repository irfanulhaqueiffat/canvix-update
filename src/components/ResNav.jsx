import React, { useState } from 'react'
import logo from '../assets/Images/logo.png'
import { Link } from 'react-router'
import { FaBarsStaggered } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";

const ResNav = () => {


        const navItems = [
        {
            navContent: 'Home',
            navLinks: '/'
        },
        {
            navContent: 'About',
            navLinks: '/'
        },
        {
            navContent: 'Contact Us',
            navLinks: '/',
        },
    ]

    const [shownav , setShowNav] = useState(false)



  return (
    <>
    <nav className='lg:hidden px-2 py-3 absolute top-0 left-0 w-full z-100'>
        <div className="container">
            <div className="main-row flex items-center justify-between">
                <Link to={'/'} className='logo inline-block w-[128px]'><img src={logo} alt="logo" /></Link>
                <button onClick={()=>setShowNav(!shownav)} className='text-2xl text-white'><FaBarsStaggered/></button>
            </div>
        </div>

            <div>

        {



            
            shownav&&
        <div className='w-[100%] h-screen bg-black absolute top-0 right-0 pt-30 flex flex-col items-center gap-6'>
        

        {
            navItems.map((item , i)=>{
                return(
                    <ul className=''>
                        <button onClick={()=>setShowNav(!shownav)} className='text-2xl absolute top-5 right-10 text-primary '><RxCross2/></button>
                        <li className=''><Link key={i} className='text-xl hover:text-brand font-normal text-primary font-DM' to={item.navLinks}>{item.navContent}</Link></li>
                    </ul>
                )
            }
                
                
            )
        }
        <button className='w-[140px] h-[47px] bg-primary hover:bg-brand rounded-[23px] text-lg font-DM font-normal align-center'>Get in touch</button>

        </div>
        }
            </div>




    </nav>
    
    
    </>
  )
}

export default ResNav