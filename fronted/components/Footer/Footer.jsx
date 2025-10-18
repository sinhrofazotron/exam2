import React from 'react'
import './Footer.css'
import {Link} from 'react-router-dom'

export default function Footer() {
  return (
        <footer className='footer'>
        <div className='container'>
           < div className='menuFooter'>
            <ul className='ulFooter'>
               <li ><Link className='link' to='/'>Главная </Link></li>
               <li ><Link className='link' to='anoce'>Блог/Мероприятия</Link></li>
               <li ><Link className='link' to='contact'>Контакты</Link></li>
             </ul>
        </div>
        </div>
    </footer>
  )
}
