import { Suspense } from 'react'
import './App.css'
import Banner from './Components/Banner'
import Navbar from './Components/Navbar'
import OrderContainer from './Components/OrderContainer'
import States from './Components/States'

const loadOrders = ()=> fetch("/orders.json").then(res=>res.json())

function App() {
  const ordersPromise = loadOrders();
  

  return (
    <div className='space-y-5'>
      <header className='container mx-auto'>
           <Navbar></Navbar>
      </header>
      <section className='container mx-auto'>
        <Banner>
          Kitchen Room
        </Banner>
      </section>
      <section>
        <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
         <OrderContainer promise={ordersPromise}></OrderContainer>
        </Suspense>
      
      </section>

    </div>
  )
}

export default App
