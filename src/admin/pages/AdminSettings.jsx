import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSideBar'
import { Button, Card } from "flowbite-react";
import { getAdminAPI, updateAdminAPI } from '../../services/allAPIs';
import { serverURL } from '../../services/serverURL';


function AdminSettings() {

  //1 create a state to hold admin details
  const [adminDetails,setAdminDetails] = useState({
        username:"",
        password:"",
        bio:"",
        profile:""
        
  })
  const [preview,setPreview]=useState("")

  const handleFileUpload=(e)=>{
    //file format of uploaded Image
    console.log(e.target.files[0]);
     //image file to url
    const url = URL.createObjectURL(e.target.files[0])
    console.log(url);
    setPreview(url)
    setAdminDetails({...adminDetails,profile:e.target.files[0]})
  }
  
  const handleUpdate=async()=>{
       console.log(adminDetails);
      //  const {username,password,bio,profile} = adminDetails
    try{
       //req header
        const reqHeader ={
          Authorization:`Bearer ${token}`  
        }
        //req body
        const reqBody = new FormData()
        // reqBody.append("title",title)
        for (let key in adminDetails){
            reqBody.append(key,adminDetails[key])
        }
        //api call
                const result = await updateAdminAPI(reqBody,reqHeader)
                console.log(result);
                if(result.status==200){
                  alert(result.data.message)
                }
                else{
                  alert(result.response.data)
                }
      
    }
    catch(err){
      console.log("Error"+err);
    }
     
  }

  const getAdmin=async()=>{
      try{
       //req header
        const reqHeader ={
          Authorization:`Bearer ${token}`  
        }
       
        //api call
                const result = await getAdminAPI(reqHeader)
                console.log(result);
                setAdminDetails(result.data)
      
    }
    catch(err){
      console.log("Error"+err);
    }
  }
  
   //to get token
    const [token, setToken] = useState('')
    console.log(token);
    
    useEffect(() => {
      setToken(sessionStorage.getItem("token"))
  
     
    }, [])
    useEffect(()=>{
      if(token){
        getAdmin()
      }
    },[token])
  
  return (
   <div>
 <div>
<AdminHeader/>
    <section>
          <div class="flex  ...">
  <div class="w-64  ...">
    <AdminSideBar/>
  </div>
  <div class="w-2/3 ...">
   <div>
    <div className="w-full min-h-screen px-10 py-10 bg-white">
      <h1 className="mb-10 text-3xl font-semibold text-center">Settings</h1>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        {/* Left Side - Text */}
        <div className="font-light leading-relaxed text-justify text-gray-700">
          <p className="mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis
            id maxime quia asperiores in cupiditate voluptatum quisquam nemo
            vitae odio, facilis aperiam. Ipsum incidunt labore asperiores!
            Blanditiis soluta fuga aut? Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Sed neque, facilis?
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis
            id maxime quia asperiores in cupiditate voluptatum quisquam nemo
            vitae odio, facilis aperiam. Ipsum incidunt labore asperiores!
            Blanditiis soluta fuga aut? Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Sed neque, facilis, consequatur quos eveniet
            inventore ipsam beatae iure fugiat eligendi quae laborum incidunt eum
            quis, est blanditiis exercitationem velit excepturi?
          </p>
        </div>

        {/* Right Side - Profile Card */}
        <div className="flex flex-col items-center p-8 bg-blue-100 rounded-lg shadow-md">
          {/* Image Section */}
          <div className="relative mb-6 w-28 h-28">
           
           <label htmlFor="uploadImg">
            <input onChange={(e)=>handleFileUpload(e)} type="file" name="uploadImg" id="uploadImg" hidden />
             <img
              src={preview?preview:`${serverURL}/uploads/${adminDetails.profile}`}
              alt="Profile"
              className="object-cover w-full h-full border border-gray-300 rounded-full"
            />
            <div  id='uploadImg' className="absolute p-2 text-white transition bg-yellow-400 rounded-full bottom-2 right-2 hover:bg-yellow-500">
              ✏️
            </div>
           </label>
          </div>

          {/* Input Fields */}
          <div className="flex flex-col w-full gap-4 mb-6">
            <input
              value={adminDetails.username}
              onChange={e=>setAdminDetails({...adminDetails,username:e.target.value})}
              type="text"
              placeholder=""
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
                 value={adminDetails.password}
             onChange={e=>setAdminDetails({...adminDetails,password:e.target.value})}
              type="password"
              placeholder=""
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
                 value={adminDetails.bio}
             onChange={e=>setAdminDetails({...adminDetails,bio:e.target.value})}
              type="text"
              placeholder=""
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-center w-full gap-4">
            <button className="px-6 py-2 font-medium text-white transition bg-orange-500 rounded-md hover:bg-orange-600">
              Reset
            </button>
            <button onClick={handleUpdate} className="px-6 py-2 font-medium text-white transition bg-green-600 rounded-md hover:bg-green-700">
              Update 
            </button>
          </div>
        </div>
      </div>
    </div>
   </div>
  </div>
</div>
    </section>
    </div>
    </div>
  )
}

export default AdminSettings
