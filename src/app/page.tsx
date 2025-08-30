import Image from "next/image";
import { Search } from "./components/search";

export default function Home() {
  return (
    <>
    
     <div className="flex items-center justify-center flex-col   h-screen">
      <Search />
      <h1 className="text-center text-5xl mt-6">This is  <span className="text-green-600">Home</span> page</h1>
    </div>
  </>
  );
}
