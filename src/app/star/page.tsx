"use client";

import Image from "next/image";
import Link from "next/link";
import PageTransition from "@/components/PageTransition";
import MobileFrame from "@/components/MobileFrame";

export default function Star() {
  return (
    <PageTransition>
    <MobileFrame>
      <div className="relative w-[440px] h-[956px] overflow-hidden rounded-3xl shadow-2xl bg-white">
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

        {/* Top Image (Logo + Event) */}
        <div className="absolute top-[20px] left-1/2 -translate-x-1/2 w-[300px] h-[200px]">
          <Image
            src="/images/image-top.png"
            alt=""
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Subtitle Text */}
        <div 
          className="absolute top-[218px] left-0 right-0 text-center text-black text-[16px] leading-[22px] font-medium"
          style={{ fontFamily: "'DB Heavent', sans-serif" }}
        >
          <p>สนใจร่วมกิจกรรม FAN ZONE</p>
          <p>ในวันใด ดังต่อไปนี้</p>
        </div>

        {/* Decorative Bubbles */}
        <div className="absolute left-[20px] top-[480px] w-[80px] h-[83px] opacity-80">
          <Image src="/images/bubble-bg2.png" alt="" fill className="object-contain" />
        </div>
        <div className="absolute right-[-5px] top-[140px] w-[55px] h-[57px] opacity-80">
          <Image src="/images/bubble-bg2.png" alt="" fill className="object-contain" />
        </div>

        {/* Star Profile Cards */}
        {/* Row 1: Winny (left) + Almond (right) */}
        <div className="absolute top-[270px] left-[30px] w-[178px] h-[230px]">
          <Link href="/form?star=WINNY-SATANG" className="cursor-pointer hover:scale-[1.03] transition-transform block w-full h-full rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/star-winny.png"
              alt="Winny-Satang"
              fill
              className="object-cover"
            />
          </Link>
        </div>

        <div className="absolute top-[270px] left-[222px] w-[190px] h-[230px]">
          <Link href="/form?star=ALMOND-PROGRESS" className="cursor-pointer hover:scale-[1.03] transition-transform block w-full h-full rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/star-almond.png"
              alt="Almond-Progress"
              fill
              className="object-cover"
            />
          </Link>
        </div>

        {/* Row 2: Daou (center) */}
        <div className="absolute top-[510px] left-1/2 -translate-x-1/2 w-[178px] h-[230px]">
          <Link href="/form?star=DAOU" className="cursor-pointer hover:scale-[1.03] transition-transform block w-full h-full rounded-xl overflow-hidden shadow-lg">
            <Image
              src="/images/star-daou.png"
              alt="Daou"
              fill
              className="object-cover"
            />
          </Link>
        </div>

        {/* Bottom Product Images */}
        <div className="absolute bottom-[8px] left-[-50px] w-[190px] h-[200px]">
          <Image
            src="/images/product-left.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>
        <div className="absolute bottom-[8px] right-[-40px] w-[190px] h-[200px]">
          <Image
            src="/images/product-right.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>

        {/* Red Bottom Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[37px] bg-[#df5761]" />
      </div>
    </MobileFrame>
    </PageTransition>
  );
}
