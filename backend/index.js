const PORT = 9001
const URLDB = 'mongodb://127.0.0.1:27017/'

const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const jwt = require('jsonwebtoken')
const Bron = require('./models/Bron')


const app = express()
 
app.use(cors())
app.use(express.json())

app.post('/tablebron', async (req, res) => {
    console.log(req.body)
    const {man, date, name,number} = req.body
    const bron = new Bron({man, date, name,number})
    await bron.save()
    res.json({
        message:'Вы успешно забронировали столик'
    })
})

app.get('/products', (req, res) => {

    const products = [
        {id: 1, header: 'Кофе в зернах', price: 120},
        {id: 2, header: 'Книги', price: 1240},
        {id: 3, header: 'Мерч', price: 2120},
      ]

    res.json({
        data: products   
    })
})

const start = async () => {
    try{
        await mongoose.connect(URLDB, { authSource: "admin"})
       app.listen(PORT, () => console.log(`Сервер запущен на порте ${PORT}` ))
    } catch (e) {
        console.log(e)
    }
}

start()