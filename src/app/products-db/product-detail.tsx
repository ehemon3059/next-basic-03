"use client";

import { useOptimistic } from "react";
import { removeProduct } from "@/actions/product";
import { getProducts } from "@/prisma-db";
import Link from "next/link";
import Form from "next/form";

export type Product = {
    id: number;
    title: string;
    price: number;
    description: string | null;
};

export default  function ProductDetail({products}: {products: Product[]}) {
   

   const [optimisticProducts, setOptimasticProducts] =  useOptimistic(
    products,
     (currentProducts, productId) => {
       return currentProducts.filter((product) => product.id !== productId);
    });

    const removeProductById = async (productId: number) => {
        setOptimasticProducts(productId);
        await removeProduct(productId);
    }

    return (
        <ul className="space-y-4 p-4 mt-16">
            {optimisticProducts.map((product) => (
                <li key={product.id} className="p-4 bg-white rounded-lg shadow text-gray-700 ">
                    <h2 className="text-xl font-semibold">
                        <Link href={`/products-db/${product.id}`}>{product.title}</Link>
                    </h2>
                    <p className="text-lg font-medium">$ {product.price}</p>
                    <p className="text-lg font-medium"> {product.description}</p>
                    <Form action={removeProductById.bind(null, product.id)}>
`                       <button type="submit" className="px-4 
                            py-2 mt-4 text-white bg-red-500 rounded-md hover:bg-red-700 cursor-pointer">
                                Delete
                        </button>
                    </Form>
                    
                </li>
            ))}

        </ul>
    )
}