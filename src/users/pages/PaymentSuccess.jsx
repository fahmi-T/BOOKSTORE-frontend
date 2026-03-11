import React from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import BookStoreFooter from '../../components/BookStoreFooter'

function PaymentSuccess() {
  return (
   
    <div>
       <Header/>
      <div class="flex flex-row text-center ms-100  m-20 ">
  <div class=" ">
    <img src="https://www.lappymaker.com/images/greentick-unscreen.gif" alt="" />

  <p className='text-4xl font-extrabold text-green-500'>Payment Successfull...🎉✨</p>
  <p className='my-5 text-2xl text-amber-950'>Contiue to Shop</p>
  <p>Thanks for trusting Us</p>
  <Link to={'/allBooks'}>
    <button className='p-5 my-4 rounded-full shadow-2xl bg-amber-950 text-amber-50 '>Keep Shopping</button>

  </Link>
  </div>

</div>
<BookStoreFooter/>
    </div>
  )
}

export default PaymentSuccess
