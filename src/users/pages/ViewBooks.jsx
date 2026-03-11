import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import BookStoreFooter from '../../components/BookStoreFooter'
import { Button } from 'flowbite-react'
import { useParams } from 'react-router-dom'
import { paymentAPI, viewbookAPI } from '../../services/allAPIs'
import {loadStripe} from '@stripe/stripe-js';

function ViewBooks() {
 const [token,setToken]=useState('')
 const [bookdata,setBookData]=useState({})
 console.log(token);
 const params = useParams()
  const {id} = params
  console.log(id); 
  console.log(params);
 const activebook = async()=>{
    const reqHeader = {
       Authorization:`Bearer ${token}`  
    }

    const respose = await viewbookAPI(id,reqHeader)
    console.log(respose);
    if(respose.status==200){
      const data = respose.data
      setBookData(data)
    }
    
 } 
const makePayment=async()=>{
    // alert("payment")
    console.log(bookdata);
  const stripeKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
  const stripe = await loadStripe(stripeKey);
  
    console.log(stripe);
    //Make API CAll
     const reqHeader = {
       Authorization:`Bearer ${token}`  
    }
    const reqBody ={
      bookDetails:bookdata
    }
    try{
        const response = await paymentAPI(reqBody,reqHeader)
        console.log(response);
      //  const sessionID = response.data.sessionID
       const checkoutUrl = response.data.session.url;
      window.location.href = checkoutUrl;   // redirect directly

        const sessionId = response.data.sessionID;  // make sure backend returns session.id
          stripe.initCheckout({
        sessionId: sessionId
    });
    }
    catch(err){
      console.log(err);
      
    }

  }
 useEffect(()=>{
  activebook()
 },[token])
 useEffect(()=>{
  setToken(sessionStorage.getItem('token'))
 })
  return (
    <div>
        <Header/>
          <div className="flex flex-wrap p-20 justify-evenly">
  <div className="w-1/3  ...">
    <img src={bookdata.imageUrl}  alt=""  className='w-50 h-50'/>
  </div>
  <div className="w-2/3 flex flex-wrap flex-col gap-4 ...">
  <h1>{bookdata.title}</h1>
      <h3> {bookdata.author} </h3>
    <h4>{bookdata.price}  </h4>
      <p> {bookdata.abstract} </p>
     
        <div className='flex'>
          <Button>back</Button>
          <Button onClick={makePayment}>Buy</Button>
        </div>
  </div>
  
</div>
        <BookStoreFooter/>
    </div>
  )
}

export default ViewBooks
