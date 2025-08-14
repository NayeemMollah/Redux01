import { useState } from 'react'
import './App.css'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from '/src/features/counter/counterSlice'

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <>
      <div className=' p-[50px] bg-sky-800'>
        <div>
          <span className='block p-5 bg-fuchsia-500 text-center text-7xl text-white'>{count}</span>
          <div className='text-center mt-3'>
            <button className='p-5 bg-amber-500 text-white text-[20px] rounded '
              aria-label="Increment value"
              onClick={() => dispatch(increment())}
            >
              Increment
            </button>
            
            <button className='p-5 bg-teal-700 text-white text-[20px] rounded ml-3'
              aria-label="Decrement value"
              onClick={() => dispatch(decrement())}
            >
              Decrement
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
