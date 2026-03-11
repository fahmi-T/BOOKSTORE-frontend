import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

// Function to call API endpoints
//1 Register User 
export const registerUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,{})
}


//2 Login User 
export const loginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,{})
}

//2Google Login User 
export const googleLoginUserAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/google-login`,reqBody,{})
}

//3 ADD BOOK API
export const AddBookAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addBook`,reqBody,reqHeader)
}

//3 GET ALL BOOK API
export const getAllBooksAPI = async(searchKey,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getBooks?search=${searchKey}`,{},reqHeader)
}

//3 GET Home BOOK API
export const getHomeBooksAPI = async()=>{
    return await commonAPI('GET',`${serverURL}/api/getHomeBooks`,{},{})
}

export const viewbookAPI = async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewBook/${id}`,{},reqHeader)
}

//ADMIN _ get user
export const getUserAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getUsers`,{},reqHeader)
}
//ADMIN _ update user
export const updateAdminAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/update-admin`,reqBody,reqHeader)
}

export const getAdminAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getAdmin`,{},reqHeader)
}


export const paymentAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/makePayment`,reqBody,reqHeader)
}