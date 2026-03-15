import Image from "next/image";
import Minslider from "./_components/Minslider/Minslider";
import CategoriessSider from "./_components/CategoriessSider/CategoriessSider";
import AllProducts from "./_components/AllProducts/AllProducts";



export default function Home() {
  return (
  <>
  <Minslider/>
  <CategoriessSider/>
  <AllProducts/>
  </>
  );
}
