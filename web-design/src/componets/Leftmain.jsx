import React from 'react'
import './Leftmain.css'
import Heading from './Maincomponent/Heading.jsx';
import Text from './Maincomponent/Text.jsx';
import Shop from './Maincomponent/Shop.jsx';

const Leftmain = () => {
  return (
    <div className='left'>
      <Heading />
      <Text />
      <Shop/>
    </div>
  )
}

export default Leftmain
