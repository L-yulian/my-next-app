import React from "react";
import { photos } from "@/app/data";
import Image from "next/image";

export default async function Photos({ params }: { params: { id: string } }) {
  const { id } = await params;
  const photo = photos.find((item) => item.id === id)!;
  return (
    <div className="container mx-auto pt-8">
      <Image
        src={photo.src}
        alt={photo.alt}
        height={400}
        width={400}
        className="rounded-lg block mx-auto"
      />
      <div className="border-2 border-dashed border-gray-500 rounded-lg p-3 mt-6 leading-8">
        <p>
          <strong>Title: </strong>
          {photo.alt}
        </p>
        <p>
          <strong>Price:</strong>
          {photo.price}
        </p>
        <p>
          <strong>DESC:</strong> Product Lists Use these Tailwind CSS product
          list components to build storefront and category pages for your online
          store with images, prices, and links to more details or purchase
          options. These components are designed and built by the Tailwind CSS
          team, and include a variety of different styles and layouts.
        </p>
      </div>
    </div>
  );
}
