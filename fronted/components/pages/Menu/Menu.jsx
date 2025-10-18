import React from 'react'
import './Menu.css'
import Images from '../../../src/assets/Images'


export default function Menu() {
  return (
    <div className='containerMenu'>
      <div className='menuCoff'>
        <h1 className='h1'>Кофе</h1>
       <div className='menuCoffee'>
        <div className='product'>
           <img className='cart' src={Images.espresso} width='200px' height='200px' b/>
           <h3 className='namecart'>Эспрессо</h3>
        </div>
        <div className='product'>
           <img className='cart' src={Images.latte} width='200px' height='200px' b/>
           <h3 className='namecart'>Латте</h3>
        </div>
        <div className='product'>   
          <img className='cart' src={Images.author} width='200px' height='200px' b/>
          <h3 className='namecart'>Авторские напитки</h3></div>
       </div>
      </div>

      <div className='menuCoff'>
        <h1 className='h1'>Десерты</h1>
       <div className='menuCoffee'>
        <div className='product'>
           <img className='cart' src={Images.tort} width='200px' height='200px' b/>
           <h3 className='namecart'>Торты</h3>
        </div>
        <div className='product'>
           <img className='cart' src={Images.pir} width='200px' height='200px' b/>
           <h3 className='namecart'>Пироженые</h3>
        </div>
        <div className='product'>   
          <img className='cart' src={Images.ace} width='200px' height='200px' b/>
          <h3 className='namecart'> Мороженое</h3></div>
       </div>
      </div>  

      <div className='menuCoff'>
        <h1 className='h1'>Книги</h1>
       <div className='menuCoffee'>
        <div className='product'>
           <img className='cart' src={Images.roman} width='200px' height='200px' b/>
           <h3 className='namecart'>Романы</h3>
        </div>
        <div className='product'>
           <img className='cart' src={Images.obr} width='200px' height='200px' b/>
           <h3 className='namecart'>Образовательные</h3>
        </div>
        <div className='product'>   
          <img className='cart' src={Images.press} width='200px' height='200px' b/>
          <h3 className='namecart'> Пресса</h3></div>
       </div>
      </div>    
    </div>
  )
}
