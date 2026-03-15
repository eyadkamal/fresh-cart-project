import Link from "next/link";
import Image from "next/image";
import { GetAllCategory } from "@/getallcatagory";

export default async function CategoryPage() {
  const categories = await GetAllCategory();

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8 text-center">
        All Categories
      </h1>

      <div className="grid md:grid-cols-4 gap-6">
        {categories.map((cat: any) => (
          <Link
            key={cat._id}
            href={`/categories/${cat._id}`}
            className="border rounded-lg p-4 shadow hover:shadow-lg transition"
          >
            <Image
              src={cat.image}
              alt={cat.name}
              width={300}
              height={200}
              className="w-full h-48 object-cover rounded"
            />
            <h2 className="text-center mt-4 font-semibold">
              {cat.name}
            </h2>
          </Link>
        ))}
      </div>
    </div>
  );
}