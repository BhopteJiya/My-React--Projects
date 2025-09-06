import React from 'react'
import { useState } from 'react'


const Count = () => {
const [count, setCount] = useState(2);
  const [decreaseCount, setDecreaseCount] = useState(100);

  const increase = () => {
    setCount(count + 2);
  };

  const decrease = () => {
    setDecreaseCount(decreaseCount - 2);
  };

  return (
    <>
    <div className=' flex flex-row justify-center mt-40' >
<div className='border-4 m-8 h-10 w-40 rounded-2xl hover:bg-amber-300 scale(1.1) ' >

      <button onClick={increase}>Click to increase: {count}</button>
</div>
<div className='border-4 m-7 h-10 w-40  rounded-2xl hover:bg-amber-300 scale-3d' > 

      <button onClick={decrease}>Click to decrease: {decreaseCount}</button>
</div>
    </div>
        
    </>
  );
}

export default Count