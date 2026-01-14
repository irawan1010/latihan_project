import { Plus } from "lucide-react";

function Button() {
  return (
    <div className="flex items-center space-x-2 mb-4">
      <button
        className="flex items-center space-x-1 px-3 py-2 rounded-full 
         bg-black 
         hover:bg-gray-800 transition text-sm text-slate-100"
      >
        <Plus size={20} /> Add To Card
      </button>
    </div>
  );
}

export default Button;
