"use client";

// import { Submit } from "../components/submit";

import { useActionState } from "react";
import { createProduct, FormState } from "@/actions/product";




export default function AddProductPage(){

    const initialState: FormState = {
        errors:{
            name: "",
            message: ""
        },

    };
   const [state, formAction, isPending] =  useActionState(createProduct, initialState);

    

    return (

    <div className="min-h-screen flex items-center justify-center bg-gray-900">

    
        <form action={formAction} className="p-4 space-y-4 max-w-96 min-w-80 mt-12  mx-auto bg-gray-700 rounded  flex flex-col justify-center ">
            <h1>Product Data create using server action</h1>
            <div>
                <label className="text-white">
                    Title
                    <input
                    type="text"
                    className="block w-full p-2 text-black border rounded"
                    name="title" 
                    
                    />
                </label>

                {state.errors.title && (<p className="text-red-500">{state.errors.title}</p>) }

            </div>

            <div>
                <label className="text-white">
                    Price
                    <input
                    type="number"
                    className="block w-full p-2 text-black border rounded"
                    name="price"
                    
                    />
                </label>

                {state.errors.price && (<p className="text-red-500">{state.errors.price}</p>) }
            </div>
        
        
            <div>
                <label className="text-white">
                    Description
                    <textarea
                    className="block w-full p-2 text-black border rounded"
                    name="description"
                    
                    />
                </label>

                {state.errors.description && (<p className="text-red-500">{state.errors.description}</p>) }
            </div>
        
        <button
            type="submit"
            className="block w-full p-2 text-white bg-blue-500 rounded disabled:bg-gray-500"
           disabled={isPending}
        >
            Submit 
        </button>


        {/* <Submit /> */}


        </form>
    </div>
  );

}