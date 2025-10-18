import {BrowserRouter, Route, Routes} from 'react-router-dom'
import './App.css'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import  Navbar from '../components/Navbar/Navbar'
import Home from '../components/pages/Home/Home'
import Menu from '../components/pages/Menu/Menu'
import Table from '../components/pages/Table/Table'
import Anonce from '../components/pages/Anonce/Anonce'
import Shop from '../components/pages/Shop/Shop'
import Contact from '../components/pages/Contact/Contact'

function App() {


  return (
    <>
    <BrowserRouter>
    <Header/>
    <Navbar/>
        <Routes>
            <Route path='/' element = {<Home/>} />
            <Route path='menu' element = {<Menu/>} />
            <Route path='table' element = {<Table/>} />
            <Route path='anonce' element = {<Anonce/>} />
            <Route path='shop' element = {<Shop/>} />
            <Route path='contact' element = {<Contact/>} />
        </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
