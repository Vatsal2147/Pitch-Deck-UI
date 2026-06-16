import React from 'react'
import { ArrowRight } from 'lucide-react'

function RightCardText(props) {
  return (
    <div className='p-4 absolute top-0 left-0 h-full w-full  flex flex-col justify-between'>
            <h2 className='bg-white rounded-full text-2xl font-bold h-10 w-10 flex justify-center items-center'>{props.id+1}</h2>
            <div>
                <p className='text-lg leading-5.5 mb-9 text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam ipsum nisi accusamus ex maiores esse!</p>
                <div className='flex justify-between'>
                    <button className='bg-blue-700 cursor-pointer text-white rounded-full font-bold px-5 py-3 '>{props.tag}</button>
                    <button className='bg-blue-700 cursor-pointer text-white rounded-full p-2 w-10 '><ArrowRight /></button>
                </div>
            </div>
      </div>
  )
}

export default RightCardText
