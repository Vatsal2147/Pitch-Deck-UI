import React from 'react'
import RIghtCard from './RIghtCard'

function RightText(props) {
  console.log(props.users);
  return (
    <div className='flex flex-nowrap justify-center items-center gap-10 h-full w-2/3 p-6 '>
     {props.users.map((element, index) => (
  <RIghtCard
    key={index}
    id={index}
    img={element.img}
    tag={element.tag}
  />
))}
    </div>
  )
}

export default RightText

