"use client";

import Image from "next/image";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";
import MobileFrame from "@/components/MobileFrame";

export default function Home() {
  return (
    <PageTransition>
    <MobileFrame>
      <div className="relative w-[440px] h-[956px] overflow-hidden rounded-3xl shadow-2xl bg-white">
        {/* Background resize image */}
        <div className="absolute inset-0">
          <Image
            src="/images/bg-resize.png"
            alt=""
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Background vertical extended */}
        <div className="absolute inset-0">
          <Image
            src="/images/bg-vertical-extended.png"
            alt=""
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Glass overlay */}
        <div className="absolute top-[248px] left-0 right-0 h-[709px]">
          <Image
            src="/images/bg-glass.png"
            alt=""
            fill
            className="object-cover"
          />
        </div>

        {/* Decorative Bubbles */}
        <div className="absolute -left-[118px] top-[645px] w-[154px] h-[160px]">
          <Image src="/images/bubble-01.png" alt="" fill className="object-cover" />
        </div>
        <div className="absolute left-[26px] top-[286px] w-[78px] h-[80px]">
          <Image src="/images/bubble-02.png" alt="" fill className="object-cover" />
        </div>
        <div className="absolute right-[-30px] top-[757px] w-[141px] h-[146px]">
          <Image src="/images/bubble-03.png" alt="" fill className="object-cover" />
        </div>
        <div className="absolute right-[-20px] -top-[14px] w-[112px] h-[116px]">
          <Image src="/images/bubble-04.png" alt="" fill className="object-cover" />
        </div>

        {/* Drink Image */}
        <div className="absolute top-[30px] left-1/2 -translate-x-1/2 w-[313px] h-[194px]">
          <Image
            src="/images/image-1.png"
            alt="Drink"
            fill
            className="object-contain"
            priority
          />
        </div>

     

        {/* REGISTER Button */}
        <Link href="/privacy">
          <button className="absolute bottom-[94px] left-1/2 -translate-x-1/2 w-[269px] h-[64px] bg-[#333] border-2 border-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#444] transition-colors cursor-pointer">
            <span className="text-white text-lg font-bold tracking-widest uppercase">
              REGISTER
            </span>
          </button>
        </Link>
      </div>
    </MobileFrame>
    </PageTransition>
  );
}
