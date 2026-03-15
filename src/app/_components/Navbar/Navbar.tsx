"use client"
import { CartContext } from "@/context/CartContext";
import { signOut, useSession } from "next-auth/react"
import Link from "next/link";
import { useContext } from "react";
export default function Navbar() {


 let {numberOfItem,setNumberOfItem} = useContext(CartContext)!
  const { data: session, status } = useSession()
  
function logOut(){
  signOut({
    callbackUrl : "/login"
  })
}

  return (
    <>
      <nav className="shadow-lg  shadow-black/5 sticky top-0 bg-white/20 backdrop-blur-xl z-50">
        <div className="container mx-auto flex p-3 flex-col lg:flex-row justify-between items-center">
          <div className="left mr-2">
            <ul className="flex gap-2 lg:gap-6 items-center">
              <li className="text-lg lg:text-2xl">
                <Link href="/">
                  {" "}
                  <i className="fa-solid fa-cart-arrow-down"></i> FreshCart
                </Link>
              </li>
              <li>
                <Link href="/">Home</Link>
              </li>
             {session &&  <li>
             
               <Link className="relative" href="/cart">Cart

               {numberOfItem > 0 && <span className="absolute top-[-12px] end-[-12px] p-1 flex justify-center items-center text-xs bg-white text-black rounded-2xl size-4">{numberOfItem}</span>}
                </Link> 
            
              </li>}
              <li>
                <Link href="/prodects">Prodects</Link>
              </li>
              <li>
                <Link href="/categories">Categories</Link>
              </li>
              <li>
                <Link href="/brands">Brands</Link>
              </li>
            </ul>
          </div>
          <div className="right flex">
            <ul className="flex gap-2">
           {!session ? <>
              <li>
                <i className="fa-brands fa-facebook"></i>
              </li>
              <li>
                <i className="fa-brands fa-twitter"></i>
              </li>
              <li>
                <i className="fa-brands fa-youtube"></i>
              </li>
              <li>
                <i className="fa-brands fa-instagram"></i>
              </li>
              <li>
                <i className="fa-brands fa-linkedin"></i>
              </li>
              <li>
                <Link href="/login">Login</Link>
              </li>
              <li>
                <Link href="/register">Register</Link>
              </li>
              
           </>:<>
            <li>
               
              </li>
            <li onClick={logOut} className="cursor-pointer">Signout</li>
              <li className="text-purple-200">hello {session?.user?.name}</li>
           <Link href="/wishlist"><i className="fa-solid fa-heart"></i></Link>
           </>}

              
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
