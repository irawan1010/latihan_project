import { Star, StarIcon } from "lucide-react";
import React from "react";

function ProductRating() {
  return (
    <div className="flex items-center justify-between mb-3 ">
      <StarIcon color="#fce303" />
      <p className="text-sm text-slate-500 ">4.7 terjual</p>
    </div>
  );
}

export default ProductRating;
