"use client";
import Image from "next/image";
import lines from "../public/header-wide.svg";
import lines2 from "../public/header.svg";

export default function Header() {
  return (
    <div className="relative bg-primary-green">
      <Image
        src={lines2}
        alt="Header Lines for Phone"
        layout="responsive"
        width={0}
        height={0}
        sizes="100vw"
        className="w-full h-auto md:hidden"
      />
      <Image
        src={lines}
        alt="Header Lines for Wider than Phone"
        layout="responsive"
        width={0}
        height={0}
        sizes="100vw"
        className="w-full h-auto hidden md:block"
      />
    </div>
  );
}
