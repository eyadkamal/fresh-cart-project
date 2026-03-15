"use server"
import { getMyToken } from "../utilities/getMyToken";


export default async function getUserCart() {
 try{
  let token = await getMyToken()
  if(!token) throw new Error("you must logged first")
   let res = await fetch("https://ecommerce.routemisr.com/api/v1/cart" , {
  method : "GET",
  headers : {
    token : token as string,
    "Content-Type" : "application/json",
     
  }
    })

    let paylod = await res.json();

return paylod
 }catch(error){
  return error
 }
}
