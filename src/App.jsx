import { useState } from 'react'; // This imports the "Memory" tool

export default function App() {
  // 1. Create the state: [current value, function to change it] = start at 0
  const [count, setCount] = useState(0);

  return (
    <div className="p-12.5 text-center bg-[#ec3750] rounded-[70px] w-[650px] mx-auto mt-20">
      
      <h1 className="text-7xl font-extrabold text-white border-b-8 border-yellow-400 pb-2 inline-block">
        Ferris HackClub
      </h1>
      
      <div className="mt-10">
        <p className="text-2xl text-white-300/80 mb-4">
          Total Members: <span className="font-bold text-yellow-300">{count}</span>
        </p>

        <button 
          onClick={() => setCount(count + 1)} // 2. This updates the memory
          className="bg-black text-white px-10 py-5 rounded-full text-2xl font-bold hover:scale-110 transition-transform active:bg-gray-900"
        >
          Join Club 🚀
        </button>
      </div>

    </div>
  );
}