"use client";

import Image from "next/image";
import Link from "next/link";

export default function Star() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="relative w-full max-w-[440px] h-[956px] overflow-hidden rounded-3xl shadow-2xl bg-white">
        {/* Background */}
        <div className="absolute inset-0">
          <Image
            src="/images/bg-page3.png"
            alt=""
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Top Image - exact from Figma: left-[75px] top-[30px] w-[290px] h-[249px] */}
        <div className="absolute top-[30px] left-[75px] w-[290px] h-[249px]">
          <Image
            src="/images/image-top.png"
            alt=""
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Decorative Bubbles - exact from Figma */}
        <div className="absolute left-[55px] top-[495px] w-[104px] h-[108px]">
          <Image src="/images/bubble-bg2.png" alt="" fill className="object-cover" />
        </div>
        <div className="absolute left-[372px] top-[133px] w-[68px] h-[70px]">
          <Image src="/images/bubble-bg2.png" alt="" fill className="object-cover" />
        </div>

        {/* Star Profile Images - Clickable - exact positions from Figma */}
        <div className="absolute top-[270px] left-[32px] w-[170px] h-[231px]">
          <Link href="/form?star=WINNY-SATANG" className="cursor-pointer hover:scale-105 transition-transform block w-full h-full">
            <Image
              src="/images/star-winny.png"
              alt="Winny"
              fill
              className="object-cover"
            />
          </Link>
        </div>

        <div className="absolute top-[270px] left-[210px] w-[199px] h-[231px]">
          <Link href="/form?star=ALMOND-PROGRESS" className="cursor-pointer hover:scale-105 transition-transform block w-full h-full">
            <Image
              src="/images/star-almond.png"
              alt="Almond"
              fill
              className="object-cover"
            />
          </Link>
        </div>

        <div className="absolute top-[511px] left-[125px] w-[170px] h-[231px]">
          <Link href="/form?star=DAOU" className="cursor-pointer hover:scale-105 transition-transform block w-full h-full">
            <Image
              src="/images/star-daou.png"
              alt="Daou"
              fill
              className="object-cover"
            />
          </Link>
        </div>

        {/* Red Bottom Bar - exact from Figma: bottom-0 h-[37px] w-[440px] */}
        <div className="absolute bottom-0 left-0 right-0 h-[37px] bg-[#df5761]" />
      </div>
    </div>
  );
}
