import React from "react";

function Card({ data }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        <img src={data.image} alt="" srcset="" className="rounded-lg" />
        {data.popular && (
          <span className="absolute top-2 left-2 text-xs bg-[#F6C768] p-1 px-2 rounded-2xl">
            Popular
          </span>
        )}
      </div>
      <div className="flex justify-between">
        <p className="text-white">{data.name}</p>
        <span className="bg-[#BEE3CC] rounded text-xs p-1">{data.price}</span>
      </div>

      <div className="flex justify-between">
        {data.rating ? (
          <div className="flex gap-1">
            <img src="Star_fill.svg" alt="" srcset="" />
            <span className="text-white">{data.rating}</span>
            <span className="text-gray-500">({data.votes} votes)</span>
          </div>
        ) : (
          <div className="flex gap-1">
            <img src="Star.svg" alt="" srcset="" />
            <span className="text-gray-500">No Rating</span>
          </div>
        )}
        {!data.available && <span className="text-red-500">Sold Out</span>}
      </div>
    </div>
  );
}

export default Card;
