"use client"

import React, { useContext } from 'react'
import {addToCart} from '../../../CartAction/addToCart.Action'
import { Button } from "../../../components/ui/button"
import { toast } from "sonner";
import { CartContext } from '@/context/CartContext';

export default function AddBtn({id} : {id : string}) {
  
  let {numberOfItem,setNumberOfItem} = useContext(CartContext)!

  
 async function addProductToCart(id:string){
let res = await addToCart(id)

if(res.status == "success") {
  toast.success("Product is added successfully ",{
    duration : 2000 ,
    position : "top-center",
     className: "bg-violet-100 text-white border-none",
            style: {
              background: "#f5f3ff",
              color: "#5b21b6",
              border: "1px solid #ddd6fe",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(124, 58, 237, 0.15)",
              padding: "14px 18px",
            },
  })
  setNumberOfItem(numberOfItem + 1)
}else{
  toast.error(res.message,{
    duration : 2000 ,
    position : "top-center",
     className: "bg-violet-100 text-white border-none",
            style: {
              background: "#f5f3ff",
              color: "#5b21b6",
              border: "1px solid #ddd6fe",
              borderRadius: "10px",
              boxShadow: "0 4px 12px rgba(124, 58, 237, 0.15)",
              padding: "14px 18px",
            },
  })

}
  }
  return (
    <div>
      
        <Button onClick={()=>addProductToCart(id)} className='bg-orange-950 w-full cursor-pointer'>Button</Button>

    </div>
  )
}
