"use server";
import { getMyToken }  from "../utilities/getMyToken";


export async function addToCart(id:string){
try{
   let token = await getMyToken()

 if(!token) throw new Error ("you must logged in first")

 let res = await fetch("https://ecommerce.routemisr.com/api/v1/cart" , {
    method : "POST" ,
     headers : {
      token : token as string,
      "Content-Type" : "application/json"
     },
     body : JSON.stringify({
       productId : id
     })
  })

  let paylod = await res.json()
  return paylod 
}catch(error){
  return error
}
}