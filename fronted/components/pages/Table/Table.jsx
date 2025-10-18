import React from 'react'
import './Table.css'

export default function Table() {

     function Add(){
        const man = document.getElementById('man').value
        const date = document.getElementById('date').value
        const name = document.getElementById('name').value
        const number = document.getElementById('number').value
        const data = {
           man: man,
           date: date,
           name: name,
           number: number
        } 

        console.log(data)

    const api = 'http://localhost:9001/tablebron'
     fetch (api, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
        })
          .then(result => result.json())
          .then((result) => {
      console.log(result)
    })

    }
  return (
    <div className='contTabl'>
      <h1 className='bronTabl'>Здесь вы можете забронировать 
        столик в кофейне "Кофе и книги" </h1>
        <div className='form'>
          <p className='descform'>Заполните форму ниже для бронирования столика</p>
       <label className='label'>Введите количество гостей</label>
          <input id='man' className='input' type="number" />
       <label className='label'>Выберите дату</label>
          <input id='date'  className='input' type="date" />
        <label className='label'>Введите ваше имя</label>
          <input id='name'  className='input' type="text" />
       <label className='label'>Введите Ваш контактный телефон</label>
          <input id='number' className='input' type="number" />
          <button onClick={Add} className='buttonBron'>Забронировать</button>
        </div>
        
    </div>
  )
}
