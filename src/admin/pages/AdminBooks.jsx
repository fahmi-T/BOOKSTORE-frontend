import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import { Button, Card } from "flowbite-react";
import { TabItem, Tabs } from "flowbite-react";
import { HiAdjustments, HiClipboardList, HiUserCircle } from "react-icons/hi";
import { MdDashboard } from "react-icons/md";
import { getAllBooksAPI, getUserAPI } from '../../services/allAPIs';

function AdminBooks() {

  const [token, setToken] = useState('')
   const [userData, setUserData] = useState([])
    const [bookData,setBookdata]=useState([])
  const getUsers=async()=>{
    //req header
        const reqHeader ={
          Authorization:`Bearer ${token}`  
        }
    try{
        const response = await getUserAPI(reqHeader)
        console.log(response);
        setUserData(response.data)
    }
    catch(err){
      console.log("User error",err);
      
    }
  }

    const getBooks=async()=>{
    //req header
        const reqHeader ={
          Authorization:`Bearer ${token}`  
        }
    try{
        const response = await getAllBooksAPI(reqHeader)
        console.log(response);
        setBookdata(response.data)
    }
    catch(err){
      console.log("User error",err);
      
    }
  }


  useEffect(()=>{
    if(token){
        getUsers()
        getBooks()
    }
  
  },[token])
   useEffect(() => {
      setToken(sessionStorage.getItem("token"))
    }, [])

  return (
    <div>
      <div>
        <AdminHeader />
        <section>
          <div class="flex  ...">
            <div class="w-64  ...">
              <AdminSideBar />
            </div>
            <div class="w-2/3 ...">
              <div>
                <h1 className='text-center text-2xl my-5'> All books</h1>
                <div className="ps-10">
                  <Tabs aria-label="Full width tabs" variant="fullWidth">
                    <TabItem active title="BookList" icon={HiUserCircle}>

                      <div class="flex flex-wrap ">
                       {
                        bookData?
                        bookData.map(item=>(
                           <div class="basis-2xs">
                          <Card
                            className="w-50 m-5 !bg-amber-50"     >
                            <img src={item.imageUrl} width={'150px'} alt="" />
                            <h5 className=" font-bold tracking-tight text-gray-900">
                              {item.title}
                              <p className='text-green-500'> {item.dprice}</p>
                            <del className='text-red-700'>   MRP : {item.price}</del> 
                            </h5>

                          </Card>
                        </div>
                        ))
                        :""
                       }
                       
                      </div>

                    </TabItem>
                    <TabItem title="Users" icon={MdDashboard}>
                      <div class="flex flex-wrap ">
                       {
                        userData?userData.map(item=>(
                           <div class="basis-2xs">
                          <Card
                            className="flex justify-evenly w-50 m-5 text-center text-wrap !bg-amber-50"     >
                            <div className='basis-4xs'>
                              <p className='text-xs'>ID : {item._id}</p>
                              {item.profile?
                                                            <img src={item.profile} className='rounded-full ms-15 my-2' width={'50px'} alt="" />

                              :
                                                            <img src="https://static.vecteezy.com/system/resources/previews/016/774/583/original/3d-user-icon-on-transparent-background-free-png.png" className='rounded-full ms-15 my-2' width={'50px'} alt="" />

                              }

                            </div>
                            <div className='basis-4xs'>
                              <h5 className=" font-bold tracking-tight text-gray-900">
                                {item.username}
                              </h5>
                              <h6>{item.email}</h6>
                            </div>

                          </Card>

                        </div>
                        )):""
                       }
                       
                      </div>
                    </TabItem>
                  </Tabs>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AdminBooks
