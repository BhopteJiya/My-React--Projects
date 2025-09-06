import React, { useState } from 'react'
//i wanna change the color of bg by clicking on the buttons

const Backgroundchange = () => {

const[color,setColor]=useState('coral');
const change=(newcolor)=>{
setColor(newcolor);
}
    return (
      <>
    <div  className='w-full h-screen m-10 transition duration-1000' style={{background:color}} >Backgroundchange

    

    <div className='flex gap-2 flex-wrap justify-around h-9 w-fit m-7 p-5 ' >
        <button className='bg-red-600 ' onClick={()=>change('red') }>red</button>
        <button className='bg-yellow-300' onClick={()=>change('yellow') } >yellow</button>
        <button className='bg-blue-500' onClick={()=>change('blue') }>blue</button>
        <button className='bg-pink-500' onClick={()=>change('pink') } >pink</button>
        <button className='bg-green-600' onClick={()=>change('green') } >green</button>
        <button className='bg-orange-500' onClick={()=>change('orange') } >orange</button>
        <button className='bg-rose-800' onClick={()=>change('brown') } >brown</button>
    </div>
    </div>
    </>
  )
}

export default Backgroundchange