"use client";

import Image from "next/image";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";
import MobileFrame from "@/components/MobileFrame";

export default function ThankYouPage() {
  return (
    <PageTransition>
    <MobileFrame>
      <div className="relative w-[440px] h-[956px] overflow-hidden rounded-3xl shadow-2xl bg-white">
        {/* Background */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[956px] h-[956px] -ml-[2px]">
          <Image
            src="/images/bg-thanks.png"
            alt=""
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Decorative Bubble - Top Left */}
        <div className="absolute -left-[41px] -top-[29px] w-[104px] h-[108px]">
          <Image
            src="/images/bubble-small.png"
            alt=""
            fill
            className="object-cover"
          />
        </div>

        {/* Logo */}
        <div className="absolute top-[43px] left-1/2 -translate-x-1/2 w-[211px] h-[31px] -ml-[0.5px]">
          <Image
            src="/images/logo-small.png"
            alt="Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Thanks Box */}
        <div className="absolute top-[124px] left-[23px] w-[392.588px] h-[256px]">
          <Image
            src="/images/thanks-box.png"
            alt="Thank you message"
            fill
            className="object-contain"
          />
        </div>

        {/* Glass Bottom Overlay */}
        <div className="absolute left-[-26px] top-[473px] w-[494px] h-[483px]">
          <Image
            src="/images/glass-bottom.png"
            alt=""
            fill
            className="object-cover"
          />
        </div>

        {/* Decorative Bubble - Right Side */}
        <div className="absolute left-[359px] top-[549px] w-[50px] h-[52px]">
          <Image
            src="/images/bubble-small.png"
            alt=""
            fill
            className="object-cover"
          />
        </div>

        {/* HOME Button */}
        <Link href="/">
          <button className="absolute top-[771px] left-[104.16px] w-[232.685px] h-[63.678px] bg-black border-2 border-white rounded-[62px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] flex items-center justify-center px-[30px] py-[8px] transition-all duration-200 hover:bg-[#333]">
            <span
              className="text-white text-[18px] font-bold tracking-widest uppercase"
              style={{ fontFamily: "'Giorgio Sans', sans-serif" }}
            >
              HOME
            </span>
          </button>
        </Link>
      </div>
    </MobileFrame>
    </PageTransition>
  );
}
