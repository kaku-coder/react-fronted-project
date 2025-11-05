import React from 'react'
import './Maincontenor.css'

import Leftmain from './Leftmain'
import Rightmain from './Rightmain'

const Maincontenor = () => {
  return (
    <div className='main-contenor'>
      <Leftmain />
      <Rightmain/>
    </div>
  )
}

export default Maincontenor
