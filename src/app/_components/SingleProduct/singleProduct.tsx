import React from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types/product.type';
import AddBtn from "../AddBtn/AddBtn";


export default function SingleProduct({product} : {product : Product}) {
  // console.log(product);
  
  return <>
  <div className="w-full md:w-1/3 lg:w-1/4 xl:w-1/5 2xl:w-1/6">
   <div className="p-2">
     <Card className='bg-white/20 p-2 backdrop-blur-lg border border-white/30 rounded-2xl shadow-xl'>
 <Link href ={`/prodects/${product.id}`}>
  <CardHeader>
    <CardTitle><Image src={product.imageCover} width={500} height={500} alt="img-cart" /></CardTitle>
    <CardDescription className='text-purple-200 text-center font-semibold'>{product.category.name}</CardDescription>
   
  </CardHeader>
  <CardContent>
    <p className='text-white font-bold text-xl line-clamp-1'>{product.title}</p>
  </CardContent>
  <CardFooter>
<div className="flex justify-between w-full">
      <span>{product.price} EGP</span>
    <span><i className="fa-solid fa-star text-yellow-300"></i>{product.ratingsAverage}</span>
</div>
  </CardFooter>
 </Link>
 <AddBtn id={product.id}/>
</Card>  
   </div>
  </div> 

  </>
}
