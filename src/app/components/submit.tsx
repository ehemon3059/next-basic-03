"use client";
import {  useFormStatus }   from "react-dom";

export const Submit = () =>{

    const { pending} = useFormStatus();

    return  (
    
                <button

                    type="submit"
                    className="flex items-center justify-center gap-2 w-full p-2 text-white bg-blue-500 rounded disabled:bg-gray-500"
                    disabled={pending}
                    >
                    {pending && (
                        <svg
                        className="w-5 h-5 animate-spin text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        ></circle>
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        ></path>
                        </svg>
                    )}
                    {pending ? "Submitting…" : "Submit"}
                </button>
    )

}