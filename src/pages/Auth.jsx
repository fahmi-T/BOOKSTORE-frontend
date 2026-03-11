import React, { useState } from 'react'
import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import './Auth.css'
import { googleLoginUserAPI, loginUserAPI, registerUserAPI } from '../services/allAPIs';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
function Auth({ register }) {
  console.log(register);

  //1 create a state to hold user data
  const [userData, setUserData] = useState({ 'username': '', 'email': '', 'password': '' });



  const navigate = useNavigate()

  const handleRegister = async () => {
    console.log(userData);
    if (!userData.username || !userData.email || !userData.password) {
      alert("Please fill all the fields");
    }
    else {
      //call register user api
      try {
        const response = await registerUserAPI(userData);
        console.log(response);
        if (response.status === 200) {
          alert(response.data.message);
          navigate('/login');
        } else {
          // alert("Registration Failed! ");
          alert(response.response.data);
        }
      }
      catch (err) {
        console.log(err);
      }
    }

  }

  const handleLogin = async () => {
    console.log(userData);
    const { email, password } = userData
    if (!email || !password) {
      alert("Please fill the form")
    }
    else {
      try {
        const response = await loginUserAPI({ email, password })
        console.log(response);

        if (response.status == 200) {
          //token store
          sessionStorage.setItem("token", response.data.token)

          if (response.data.existingUser.role == "Admin") {
            setTimeout(() => {
              navigate("/admin-home")
            }, 5000)

          }
          else {

            setTimeout(() => {
              navigate("/")
            }, 5000)
          }
          // toast(r);
          // alert()
          toast.success(response.data.message, {
            position: "top-center",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "colored",
            transition: Bounce,
          });
        }
        else {
          alert(response.response.data)
        }
      } catch (err) {
        console.log(err);

      }
    }
  }

  const  handleGoogleLogin =async(credentialResponse)=>{
      // console.log("Google login");
      const decode = jwtDecode(credentialResponse.credential)
      console.log(decode);
  
      try{

        const response = await googleLoginUserAPI({username:decode.name,email:decode.email,password:'googlepswd',profile:decode.picture})
        console.log(response);
        if(response.status==200){
           //token store
          sessionStorage.setItem("token", response.data.token)
          //user details
          sessionStorage.setItem("userDetails",JSON.stringify(response.data.existingUser))
           navigate("/")
        }
        else{
            console.log(response.data.message);
            
        }
        

      }catch(err){
        console.log(err);
      }
      
  }

  return (
    <div className='bg'>
      <div class="flex flex-row">
        <div class="basis-1/2 p-30 mt-5" >
          <form className="flex max-w-md flex-col gap-4">
            <div>
              {
                register ? <h1 className='text-amber-100 text-3xl mb-5'>Register here...</h1>
                  : <h1 className='text-amber-100 text-3xl mb-5'>Login here...</h1>
              }
              {
                register &&
                <div >
                  <div className="mb-2 block">
                    <Label htmlFor="name" className='mb-2'>Your FullName</Label>
                  </div>
                  <TextInput onChange={(e) => setUserData({ ...userData, username: e.target.value })} className='' id="name" type="text" placeholder="John" required />
                </div>


              }
              <div className="my-2 block">
                <Label htmlFor="email1">Your email</Label>
              </div>
              <TextInput onChange={(e) => setUserData({ ...userData, email: e.target.value })} className='' id="email1" type="email" placeholder="name@flowbite.com" required />
            </div>
            <div>
              <div className="mb-2 block">
                <Label htmlFor="password1">Your password</Label>
              </div>
              <TextInput onChange={(e) => setUserData({ ...userData, password: e.target.value })} id="password1" type="password" required />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="remember" />
              <Label htmlFor="remember">Remember me</Label>
            </div>
            {
              register ? <Button onClick={handleRegister} className='text-amber-950 !bg-amber-100' type="button">SignUp</Button> :
                <div>
                  <Button className='text-amber-950 !bg-amber-100' style={{width:'100%' ,marginBottom:'10px' }} type="button" onClick={handleLogin}>SignIn</Button>
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      console.log(credentialResponse);
                      handleGoogleLogin(credentialResponse)
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />;
                </div>
            }
          </form>
        </div>
        <div class="basis-1/2">

        </div>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </div>
  )
}

export default Auth
