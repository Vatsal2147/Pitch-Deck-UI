import { ArrowUpRight } from 'lucide-react';
import React from 'react'
import HeroText from './HeroText';
import Arrow from './Arrow';


function LeftText() {
  return (
    <div className='h-full w-1/3 flex flex-col justify-between '>
      <HeroText/>
        <Arrow/>     
    </div>
  )
}

export default LeftText;
