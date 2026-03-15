"use client";
import getUserCart from "../../CartAction/getUserCartAction";
import {updateCartItem} from "../../CartAction/updateCartAction";
import { toast } from "sonner";
import {removeCartItem} from "../../CartAction/removeCartItemAction";
import {removeCartItemm} from "../../CartAction/removeCartAction"
import { useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/context/CartContext";
import {ProductCartType} from "../../types/cart.type"
import Link from "next/link";

export default function cart() {


let [isLoading, setIsloading] = useState(true);
let [disAbleFlag, setDisAbleFlag] = useState(false)
let [updateLoding,setUpdateLoding ] = useState(false)
let [currentId, setCurrenId] = useState('')
let [products, setProducts] = useState([]);
let [disableupdateBtn, setDisableupdateBtn] = useState(false)
let [cartId, setCartId] = useState('')
let {numberOfItem,setNumberOfItem} = useContext(CartContext)!
let [totalPrice, setTotalPrice] = useState(0)

  async function getUserCartProduct() {
    let res = await getUserCart();
    setCartId(res.cartId);

    if (res.status == "success") {
      setProducts(res.data.products);
      setIsloading(false);
      setTotalPrice(res.data.totalCartPrice)
    } else {
      setIsloading(false);
    }
  }

async  function removeProductFromCart(id: string){
  setDisAbleFlag(true)
  setDisableupdateBtn(true)
   
 let res =  await removeCartItem(id)
 
 if(res.status == "success"){
  setProducts(res.data.products)
  setDisAbleFlag(false)
  getUserCartProduct()
  setDisableupdateBtn(false)
  let sum = 0 
  res.data.products.forEach((product : ProductCartType)=>{
    sum+= product.count
  })
  toast.success("Product is removed successfully" ,{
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
    setNumberOfItem(sum)
 }else{
   toast.error("Product Can't be removed",{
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
   setDisAbleFlag(false)
   setDisableupdateBtn(false)

 }
  }

 async function updateCartProduct(id:string , count:string , sign: string){
   
   setDisableupdateBtn(true)
   setDisAbleFlag(true)
   
   setCurrenId(id)

let res = await updateCartItem(id, count)
console.log(res)
 if(res.status == "success"){
  setProducts(res.data.products)
    setUpdateLoding(false)
    setDisableupdateBtn(false)
     getUserCartProduct()
  setDisAbleFlag(false)
  toast.success("Product Qtn Update" ,{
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
 }else{
   toast.error("Product Qtn can't be Update",{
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
     setUpdateLoding(false)
     setDisableupdateBtn(false)
   setDisAbleFlag(false)

   if(sign == "+"){
setNumberOfItem(numberOfItem + 1)
   }else if (sign == "-"){
    setNumberOfItem(numberOfItem - 1)
   }

 }
  }
  async function removeUserCart(){
    let res = await removeCartItemm()
    console.log(res)
    if(res.message == "success"){
      setProducts([])
    }
  }

  useEffect(() => {
    getUserCartProduct();
  }, []);
  return (
    <>
      {isLoading ? (
        <div className="flex justify-center items-center h-screen">
          <div className="spinner"></div>
        </div>
      ) : products.length > 0 ? (
        <div className="w-3/4 mx-auto mt-5">
          <Button onClick={()=>removeUserCart()} className="bg-violet-200 text-violet-800 font-bold block ms-auto my-6 cursor-pointer">Clear All Data</Button>
          <h2 className="my-6 ">total price : {totalPrice}</h2>
          <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
            <table className="w-full text-sm text-left rtl:text-right text-body">
              <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
                <tr>
                  <th scope="col" className="px-16 py-3">
                    <span className="sr-only">Image</span>
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Product
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Qty
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Price
                  </th>
                  <th scope="col" className="px-6 py-3 font-medium">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {products.map((prod : ProductCartType) => {
                  return (
                    <tr
                      key={prod.product.id.toString()}
                      className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium"
                    >
                      <td className="p-4">
                        <img
                          src={prod.product.imageCover}
                          className="w-16 md:w-24 max-w-full max-h-full"
                          alt="Apple Watch"
                        />
                      </td>
                      <td className="px-6 py-4 font-semibold text-heading">
                        {prod.product.title}
                      </td>
                      <td className="px-6 py-4">
                        <form className="max-w-xs mx-auto">
                          <label htmlFor="counter-input-1" className="sr-only">
                            Choose quantity:
                          </label>
                          <div className="relative flex items-center">
                            <button
                            disabled={disableupdateBtn}
                            onClick={()=>updateCartProduct(prod.product.id , `${prod.count - 1 }`, "-")}
                              type="button"
                              id="decrement-button-1"
                              data-input-counter-decrement="counter-input-1"
                              className="flex items-center disabled:bg-slate-800 disabled:text-white  justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6"
                            >
                              <svg
                                className="w-3 h-3 text-heading"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                width={24}
                                height={24}
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  stroke="currentColor"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 12h14"
                                />
                              </svg>
                            </button>
                           { currentId == prod.product.id ?  updateLoding ? <div className="m-2"><i className="fas fa-spinner fa-spin"></i></div> :  <span className="mx-3">{prod.count}</span>  
                : <span className="mx-3">{prod.count}</span> }
                            <button
                            disabled={disableupdateBtn}
                             onClick={()=>updateCartProduct(prod.product.id , `${prod.count + 1 }`, "+")}
                              type="button"
                              id="increment-button-1"
                              data-input-counter-increment="counter-input-1"
                              className="flex disabled:bg-slate-800 disabled:text-white  items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6"
                            >
                              <svg
                                className="w-3 h-3 text-heading"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                width={24}
                                height={24}
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  stroke="currentColor"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 12h14m-7 7V5"
                                />
                              </svg>
                            </button>
                          </div>
                        </form>
                      </td>
                      <td className="px-6 py-4 font-semibold text-heading">
                        {prod.price * prod.count} EGP
                      </td>
                      <td className="px-6 py-4">
                        <button disabled={disAbleFlag} onClick={()=>removeProductFromCart(prod.product.id)} className=" disabled:bg-slate-800 disabled:text-white p-3 rounded-lg font-medium cursor-pointer text-red-400 hover:underline">
                          Remove
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Button className="bg-emerald-800 text-white my-6 block ms-auto cursor-pointer">
<Link href={`/checkout/${cartId}`}>CheckOut</Link>
          </Button>
        </div>
      ) : (
        <div className="flex items-center justify-center min-h-screen">
  <div className="bg-white/70 backdrop-blur-md px-10 py-6 rounded-2xl shadow-xl">
    <h1 className="text-3xl md:text-4xl font-bold text-gray-700 text-center drop-shadow-md">
      No Products in your cart
    </h1>
  </div>
</div>
      )}
    </>
  );
}
