"use client"
import { createContext, useEffect, useState, ReactNode } from "react";
import getUserCart from "@/CartAction/getUserCartAction";

/* 1️⃣ نعمل Type للـ Context */
type CartContextType = {
  numberOfItem: number;
  setNumberOfItem: React.Dispatch<React.SetStateAction<number>>;
};

/* 2️⃣ ندي createContext تايب مبدئي */
export const CartContext = createContext<CartContextType | null>(null);

/* 3️⃣ نعمل Type للـ Props */
type CartContextProviderProps = {
  children: ReactNode;
};

export function CartContextProvider({ children }: CartContextProviderProps) {

  const [numberOfItem, setNumberOfItem] = useState<number>(0);

  async function getLoggedUserCart() {
     
      const res = await getUserCart();

      if (res.status === "success") {
        const sum = res.data.products.reduce(
          (acc: number, product: any) => acc + product.count,
          0
        );

        setNumberOfItem(sum);
      }else{
        console.log(res)
      }
     
  
  }

  useEffect(() => {
    getLoggedUserCart();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfItem, setNumberOfItem }}>
      {children}
    </CartContext.Provider>
  );
}