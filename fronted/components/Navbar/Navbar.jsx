import { NavLink } from 'react-router'
import Button from '../Button/Button'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className='menu'>
    <Button><NavLink className='linkN' to='/'>Главная </NavLink></Button>
    <Button><NavLink className='linkN' to='menu'>Меню кофейни</NavLink></Button>
    <Button><NavLink className='linkN' to='table'>Бронирование столиков </NavLink></Button>
    <Button><NavLink className='linkN' to='anonce'>Блог/Мероприятия </NavLink></Button>
    <Button><NavLink className='linkN' to='shop'>Интернет магазин </NavLink></Button>
    <Button><NavLink className='linkN' to='contact'>Контакт </NavLink></Button>

   </nav>
  )
}