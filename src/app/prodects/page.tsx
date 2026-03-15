import React from 'react'

import { getAllProducts } from '@/api/allprodect.ai'
import SingleProduct from '../_components/SingleProduct/singleProduct'
import { Product } from '@/types/product.type';


export default async function prodects() {
  
let data = await getAllProducts()
console.log(data);

  
  return (
<>
<div className="container w-[80%] mx-auto">
   <div className="flex flex-wrap">
{data?.map((prod : Product) => (
   <SingleProduct key={ prod.id } product = {prod}/>
))}
   </div>
</div>




</>
  )
}
