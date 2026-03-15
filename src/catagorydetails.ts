"use server"
import { getMyToken } from "./utilities/getMyToken";



export async function Catgorydetails(id:string){
let token = await getMyToken()


if(!token) throw new Error ("you must loged first")
let res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories/${id}`)
let paylod = await res.json()

return paylod
}