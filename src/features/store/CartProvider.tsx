import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import type {Product} from './catalog.functions';
export type CartItem={product:Product;qty:number};
const CartContext=createContext<{items:CartItem[];add:(p:Product)=>void;quantity:(id:string,n:number)=>void;clear:()=>void}>({items:[],add:()=>{},quantity:()=>{},clear:()=>{}});
export function CartProvider({children}:{children:ReactNode}){const [items,setItems]=useState<CartItem[]>([]);return <CartContext.Provider value={{items,add:p=>setItems(old=>old.some(i=>i.product.id===p.id)?old.map(i=>i.product.id===p.id?{...i,qty:Math.min(99,i.qty+1)}:i):[...old,{product:p,qty:1}]),quantity:(id,n)=>setItems(old=>n<=0?old.filter(i=>i.product.id!==id):old.map(i=>i.product.id===id?{...i,qty:Math.min(99,n)}:i)),clear:()=>setItems([])}}>{children}</CartContext.Provider>;}
export const useCart=()=>useContext(CartContext);
