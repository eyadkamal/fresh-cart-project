"use client";

import { useEffect, useState } from "react";
import { Catgorydetails } from "../../../catagorydetails";
import { useParams } from "next/navigation";

export default function CategoryDetailsPage() {
  const params = useParams();
  const id = params?.id as string;

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await Catgorydetails(id);
        console.log(" Category Details Response:", res); 
        setData(res);
      } catch (error) {
        console.log(" Error:", error);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchData();
    }
  }, [id]);

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  if (!data || !data.data)
    return <div className="p-10 text-center">Category Not Found</div>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        {data.data.name}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.data.products?.map((product: any) => (
          <div
            key={product._id}
            className="border rounded-xl p-4 shadow hover:shadow-lg transition"
          >
            <img
              src={product.imageCover}
              alt={product.title}
              className="w-full h-48 object-cover rounded-lg"
            />

            <h2 className="text-lg font-semibold mt-3">
              {product.title}
            </h2>

            <p className="text-gray-600 mt-1">
              {product.price} EGP
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}