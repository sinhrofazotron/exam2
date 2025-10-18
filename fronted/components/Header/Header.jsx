import React from 'react'
import {Link} from 'react-router-dom'
import './Header.css'
import Images from '../../src/assets/Images'

export default function Header() {
  return (
        <header>
        < div className='containerH'>
            <Link className="logo" to='/'>
            <img src={Images.logo} width='180px' height='130px' alt='Логотип' title=''/>
          </Link>
        </div>
    </header>
  )
}
