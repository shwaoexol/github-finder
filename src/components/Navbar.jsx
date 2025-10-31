import React from 'react'
import '../scss/main.scss'
import { useDispatch, useSelector } from 'react-redux'



const Navbar = () => {

    const dispatch = useDispatch();

  return (
    <>
        <nav className="nav">
            <h2 className="nav__title">github finder</h2>
        </nav>
    </>
  )
}

export default Navbar