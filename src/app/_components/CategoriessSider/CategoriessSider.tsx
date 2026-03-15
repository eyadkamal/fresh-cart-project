import CategoriesSwier from "../CategoriesSwiper/CategoriesSwier";

export default async function CategoriessSider() {
  let res = await fetch("https://ecommerce.routemisr.com/api/v1/categories");

  let { data } = await res.json();

  return (
    <div>
      <CategoriesSwier categories={data} />
    </div>
  );
}   
