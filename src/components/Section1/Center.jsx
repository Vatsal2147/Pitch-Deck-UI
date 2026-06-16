import React from 'react'
import LeftText from './LeftText'
import RightText from './RightText'

function Center(props) {
  return (
    <div className=' flex gap-10 items-center px-12  h-[90vh]'>
        <LeftText/> 
        <RightText users={props.users}/>
    </div>
  )
}

export default Center
