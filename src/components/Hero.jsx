import React from 'react'
import Button from './Button'
const Hero = () => {
  return (
    <div className=" max-w-[75rem] m-auto text-center py-[9rem] ">
    <h1 className="max-[770px]:text-5xl text-7xl font-serif font-bold ">The Best Way To Review 
      <span className="bg-red-300 rounded-lg text-white font-mono px-0.5">Creative</span>  Assets.</h1>
   <p className="py-5">Lorem ipsum dolor sit amet consectetur adipisicing elit.
     Illo, consequuntur cupiditate, quia mollitia nobis voluptas ea sit ut iusto itaque nam.
     Consectetur dignissimos similique sit exercitationem, ratione natus voluptas repellat.</p>
     <div className="text-5xl">
    
      <Button title="Explore"/>
    
    
   </div>
   </div>
  )
}

export default Hero