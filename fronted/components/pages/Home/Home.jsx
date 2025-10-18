import React from 'react'
import './Home.css'
import Images from '../../../src/assets/Images'

export default function Home() {
  return (
    <div className='home'>
      <div className='ourCoffee'>
          <h3 className='descOurCoffee'>Наша кофейня — это гармоничное пространство, 
            где каждый гость может погрузиться в мир любимых книг 
            за чашечкой ароматного кофе, наслаждаясь атмосферой спокойствия и умиротворения.</h3>  
        <div className='imgOurCoffee'>
           <img src = {Images.ourCoffee} width='400px' height='400px' alt='Наша кофейня' title='Наша кофейня'/>
        </div>

      </div>
      
       <div className='ourCoffee'>
         <div className='imgOurCoffee'>
         <img src = {Images.ourPlace} width='400px' height='400px' alt='Наша кофейня' title='Наша кофейня'/>
        </div>
        <h3 className='descOurCoffee'>Уютные кресла, тщательно подобранная коллекция
          литературы и безупречный кофе создают особую атмосферу, где время словно 
          замедляется, позволяя отвлечься от суеты и погрузиться в чтение.
        </h3>  
      </div>

       <div className='ourCoffee'>
        <h3 className='descOurCoffee'>Мы создали идеальное место для тех, кто ценит
           интеллектуальный досуг: здесь можно не только насладиться великолепным кофе, 
           но и провести время с пользой, листая страницы любимых книг в комфортной обстановке.
        </h3>  
         <div className='imgOurCoffee'>
         <img src = {Images.Place} width='400px' height='400px' alt='Наша кофейня' title='Наша кофейня'/>
        </div>
      </div>

      
    </div>
  )
}
