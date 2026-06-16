import { ArrowRight } from 'lucide-react'
import React from 'react'
import RightCardText from './RightCardText'

function RIghtCard(props) {
    console.log(props.img)
  return (
    <div className='h-full shrink-0 w-1/3 bg-red-300 relative overflow-hidden rounded-4xl'>
      <img className='h-full w-full object-cover' src={props.img}></img>
      <RightCardText id={props.id} tag={props.tag}/>
    </div>
  )
}

export default RIghtCard

