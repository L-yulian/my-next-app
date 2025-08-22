"use client";
import React from "react";
import { photos } from "@/app/data";
import Image from "next/image";
import { useRouter } from "next/navigation";
export default function PhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  console.log("[ id ] >", id);
  const photo = photos.find((item) => item.id === id)!;
  const router = useRouter();

  return (
    <div
      className="flex justify-center items-center fixed inset-0 bg-gray-500/80"
      onClick={router.back}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        width={300}
        height={300}
        className="rounded-lg"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}
