import React from 'react'
import"./Navbar.css"
import Image from '../componets/Image'
import Menu from '../componets/Menu'
import Button from '../componets/Button'



const Navbar = () => {
  return (
    <div className='navbar'>
      <Image />
      <Menu />
      <Button/>
    </div>
  )
}

export default Navbar
