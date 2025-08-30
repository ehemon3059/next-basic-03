"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreateProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("/react-form/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, price, description }),
      });
      if (response.ok) {
        router.push("/products-db");
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-900">

    
        <form onSubmit={handleSubmit} className="p-4 space-y-4 max-w-96 min-w-80 mt-12  mx-auto bg-gray-700 rounded  flex flex-col justify-center ">
        <label className="text-white">
            Title
            <input
            type="text"
            className="block w-full p-2 text-black border rounded"
            name="title"
            onChange={(e) => setTitle(e.target.value)}
            />
        </label>
        <label className="text-white">
            Price
            <input
            type="number"
            className="block w-full p-2 text-black border rounded"
            name="price"
            onChange={(e) => setPrice(e.target.value)}
            />
        </label>
        <label className="text-white">
            Description
            <textarea
            className="block w-full p-2 text-black border rounded"
            name="description"
            onChange={(e) => setDescription(e.target.value)}
            />
        </label>
        <button
            type="submit"
            className="block w-full p-2 text-white bg-blue-500 rounded disabled:bg-gray-500"
            disabled={loading}
        >
            {loading ? "Submitting..." : "Submit"}
        </button>
        </form>

        <div className="min-h-screen flex items-center justify-center bg-gray-900 p-6">
  <div className="max-w-xl w-full bg-gray-800 text-gray-100 rounded-2xl shadow-lg p-6 space-y-4">
    <h2 className="text-2xl font-bold text-blue-400">Project Explanation</h2>
    <ul className="list-disc list-inside space-y-2 text-gray-300">
      <li>This is a <span className="font-semibold text-white">controlled React form</span> built in a <span className="text-blue-300">Next.js Client Component</span>.</li>
      <li>It uses <code className="bg-gray-700  text-white  px-1  rounded text-sm">useState</code> to manage form fields (<code>title</code>, <code>price</code>, <code>description</code>).</li>
      <li>On submit, it sends data with <code className="bg-gray-700 px-1 rounded text-sm">fetch</code> to a <span className="text-blue-300">Next.js API Route</span> (<code>route.tsx</code>).</li>
      <li>The API saves the product using <span className="font-semibold text-green-400">Prisma</span> and returns JSON.</li>
      <li>After success, the client redirects to <code className="bg-gray-700 px-1 rounded text-sm">/products-db</code>.</li>
    </ul>
    <p className="text-lg font-semibold text-yellow-300 mt-4">
      👉 In short: <span className="text-white">Client-side form submission with Fetch → API Route → Prisma DB</span>.
    </p>
  </div>
</div>

    </div>
  );
}