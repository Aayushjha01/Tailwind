import React from 'react'
import Button from './Button'
import  img1  from'../assets/fb.jpg'
const Footer = () => {
  return (
   <div className="bg-red-300  py-3">
      <header className=" max-w-[60rem] m-auto grid grid-cols-3 
      gap-5 text-2xl font-serif text-white/90 mb-[4.5rem] max-[420px]:grid-cols-1
">
        
        <div className="flex flex-col gap-7 items-center">
          <h1 className='text-4xl'>Features</h1>
          <a href="">About</a>
          <a href="">Contact Us</a>
        </div>
        <div className="flex flex-col gap-7 items-center">
          <h1 className='text-4xl'>Features</h1>
          <a href="">About</a>
          <a href="">Contact Us</a>
        </div>
        <div className="flex flex-col gap-7 items-center">
          <h1 className='text-4xl'>Home</h1>
          <a href="">About</a>
          <a href="">Contact Us</a>
          <a href="">Home</a>
          <a href="">About</a>
          <a href="">Contact Us</a>
        </div>
        
          
        
      </header>
      <div className='bg-[white] h-[1px] w-full '></div>
      <div className= " py-2 max-w-[60rem] m-auto flex justify-between max-[500px]:flex-col gap-3 ">
        {/* <div className="max-w-[60rem] m-auto flex flex-col md:flex-row 
justify-center md:justify-between 
items-center gap-4 pt-3"> */}

        <div className='flex  gap-5 max-[500px]:justify-center  '>
          <a href=""><img src={img1} alt="" className='w-6 h-6'/></a>
          <a href=""><img src={img1} alt=""  className='w-6 h-6'/></a>
        </div>
        <div className='flex max-[500px]:justify-center'><p>All Rights reserved to company</p></div>
         
       
    </div>
    </div>
  )
}
;
export default Footer