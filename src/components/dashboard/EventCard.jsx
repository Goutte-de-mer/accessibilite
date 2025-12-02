import Image from "next/image";
import React from "react";

const EventCard = ({ image, title, date }) => {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md">
      <Image
        height={300}
        width={400}
        src={image}
        alt={title}
        className="h-48 w-full object-cover"
      />
      <div className="p-5">
        <p className="mb-2">{title}</p>

        <p className="text-anthracite mb-4">{date}</p>

        <button className="inline-block cursor-pointer rounded-lg bg-linear-to-r from-purple-500 to-pink-500 px-5 py-2 text-white transition-shadow hover:shadow-md">
          Voir
        </button>
      </div>
    </div>
  );
};

export default EventCard;
