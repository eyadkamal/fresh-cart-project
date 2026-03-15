import { getAllProducts } from "@/api/allprodect.ai";
import React from "react";
import SingleProduct from "../SingleProduct/singleProduct";
import { Product } from "@/types/product.type";

export default async function AllProducts() {
  let data = await getAllProducts();

  return (
    <>
      <div className="container w-[80%] mx-auto my-20">
        <p className="text-center font-bold mb-4">
          <i className="fa-solid fa-arrow-down text-2xl text-violet-300"></i>
          PRODUCT
          <i className="fa-solid fa-arrow-down  text-2xl text-violet-300"></i>
        </p>
        <div className="flex flex-wrap">
          {data.map((prod: Product) => {
            return <SingleProduct product={prod} key={prod.id} />;
          })}
        </div>
      </div>
    </>
  );
}
