import { getAllDetails } from '@/api/productDetails.api'
import { Button } from '@/components/ui/button'
import React from 'react'
import AddBtn from "../../_components/AddBtn/AddBtn";
import {getRelatedProducts} from "@/ProductCategoryAction/relatedProducts.action"
import { Product } from '@/types/product.type';
import SingleProduct from '@/app/_components/SingleProduct/singleProduct';




export default async function prodectDitals({ params } : {params : Promise<{id : string}>}) {

   let {id} = await params
   let data = await getAllDetails(id)
if(!data) return <h2>No Product Deails Her</h2>
  let res = await getRelatedProducts(data.category._id)

  return <>
    <div className="contair flex w-[85%] mx-auto my-[10%] bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl shadow-xl shadow-black/20">

             <div className="w-1/4">
             <div className="p-4">
              
             <img src={data.imageCover} className='w-full' alt="imageCover" />
             
             </div>
             </div>
              <div className="w-3/4">
              
              <div className="p-4">
                <h2 className='font-bold text-violet-100'>{data.title}</h2>
                <p className='my-3 text-sky-100'>{data.description}</p>
                <h1 className='font-semibold text-blue-100'>{data.category.name}</h1>
                <div className="flex justify-between w-full my-6">
      <span className='text-slate-200'>{data.price} EGP</span>
    <span><i className="fa-solid fa-star text-yellow-300"></i>{data.ratingsAverage}</span>
</div>
<AddBtn id={data.id}/>
              </div>
              
              
              </div>
    </div>

    <div className="container w-[80%] mx-auto my-20">
            <p className="text-center font-bold mb-4">Related Product : </p>
            <div className="flex flex-wrap">
              {res.data.map((prod: Product) => {
                return <SingleProduct product={prod} key={prod.id} />;
              })}
            </div>
          </div>

  </>
}
