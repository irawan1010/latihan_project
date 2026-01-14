import { MapPin } from "lucide-react";
import React from "react";

function Location() {
  return (
    <div className="flex items-center justify-between mb-3 ">
      <MapPin />
      <p className="text-sm text-slate-500 ">Jakarta</p>
    </div>
  );
}

export default Location;
