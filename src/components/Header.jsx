import React from 'react'
import Button from './Button'
const Header = () => {
  return (
   <div className="bg-red-300  py-3">
      <header className=" max-[770px]:px-4 max-w-[60rem] m-auto flex justify-between items-center text-2xl font-serif text-white/90">
        <h1><span className="text-4xl text-[tomato]">B</span>rand</h1>
        <div className="flex items-center gap-7 max-[770px]:hidden">
          <a href="">Home</a>
          <a href="">About</a>
          <a href="">Contact Us</a>
        </div>
        
          <Button title={"Join Us"}/>
        
      </header>
    </div>
  )
}

export default Header