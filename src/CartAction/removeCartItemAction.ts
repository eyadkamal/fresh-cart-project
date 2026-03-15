"use server"
import { getMyToken } from "../utilities/getMyToken";



export async function removeCartItem(id:string){
let token = await getMyToken()


if(!token) throw new Error ("you must loged first")
let res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}` , {

method : "DELETE",
headers : {
  token : token as string,
  "Content-Type" : "application/json",
}

})
let paylod = await res.json()

return paylod
}