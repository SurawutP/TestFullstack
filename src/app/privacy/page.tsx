"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import PageTransition from "@/components/PageTransition";
import MobileFrame from "@/components/MobileFrame";

export default function Privacy() {
  const [isChecked, setIsChecked] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleAccept = (e: React.MouseEvent) => {
    if (!isChecked) {
      e.preventDefault();
      setShowError(true);
    }
  };

  return (
    <PageTransition>
    <MobileFrame>
      <div className="relative w-[440px] h-[956px] overflow-hidden rounded-3xl shadow-2xl bg-white">
        {/* Background */}
        <div className="absolute inset-0">
          <Image
            src="/images/bg-page2.png"
            alt=""
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Logo */}
        <div className="absolute top-[43px] left-1/2 -translate-x-1/2 w-[211px] h-[31px]">
          <Image
            src="/images/logo-small.png"
            alt="Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Privacy Box */}
        <div className="absolute top-[100px] left-1/2 -translate-x-1/2 w-[370px] h-[540px]">
          <Image
            src="/images/privacy-box.png"
            alt="Privacy Policy"
            fill
            className="object-contain"
          />
          {/* Privacy Text Content */}
          <div 
            className="absolute top-[55px] left-[28px] right-[28px] bottom-[20px] overflow-y-auto text-black text-[13px] leading-[18px] px-1"
            style={{ fontFamily: "'DB Heavent', sans-serif" }}
          >
            <h3 className="text-center text-[#df5761] text-[18px] font-bold mb-4"></h3>
            <p className="indent-8 mb-2">
              ท่านจะต้องมีอายุไม่ต่ำกว่า 16 ปีเพื่อเข้าร่วมกิจกรรมนี้ MAYBELLINE NEW YORK จะดำเนินการประมวลผลข้อมูลส่วนบุคคลของท่านรวมถึง ชื่อ-นามสกุล และช่องทางการติดต่อของท่าน เพื่อเข้าร่วมกิจกรรม &quot;BOBA BOOST SQUARE&quot;
            </p>
            <p className="mb-2">
              โดย MAYBELLINE NEW YORK จะเก็บรักษาข้อมูลส่วนบุคคลของท่านตราบเท่าที่จำเป็นเพื่อวัตถุประสงค์ดังกล่าวข้างต้น หรือตามที่กฎหมายกำหนด
            </p>
            <p className="indent-8 mb-2">
              ทั้งนี้ MAYBELLINE NEW YORK อาจเปิดเผยข้อมูลส่วนบุคคลของท่านแก่พันธมิตร หรือผู้ให้บริการที่ได้รับการว่าจ้าง เพื่อสนับสนุนวัตถุประสงค์ดังกล่าวข้างต้น
            </p>
            <p className="indent-8 mb-2">
              ท่านสามารถศึกษาข้อมูลเพิ่มเติมเกี่ยวกับการใช้ข้อมูลส่วนบุคคลของท่านได้ที่ นโยบายความเป็นส่วนตัว (PRIVACY POLICY) ของเรา หรือติดต่อผ่านทาง THDPO@LOREAL.COM ในกรณีที่ท่านมีข้อสงสัยหรือต้องการใช้สิทธิทางกฎหมายเพิ่มเติม
            </p>
            <p className="indent-8 mb-3">
              MAYBELLINE NEW YORK แบรนด์ภายใต้การดูแลของ บริษัท ลอรีอัล (ประเทศไทย) จำกัด
            </p>
            <p className="text-[12px] mb-1">
              *ไม่สามารถโอนสิทธิ์ให้ผู้อื่นได้ไม่ว่าในกรณีใด โดยผู้เข้าร่วมงานจะต้องมีชื่อ-นามสกุล (ภาษาอังกฤษ) ตรงกับข้อมูลที่ลงทะเบียนไว้ และต้องตรงกับเอกสารที่ออกโดยราชการที่นำมายืนยันตัวตนหน้างานเท่านั้น
            </p>
          </div>
        </div>

        {/* Decorative Bubble */}
        <div className="absolute right-[-20px] top-[550px] w-[153px] h-[158px]">
          <Image src="/images/bubble-bg.png" alt="" fill className="object-cover" />
        </div>

        {/* Checkbox Section */}
        <div className="absolute top-[680px] left-1/2 -translate-x-1/2 flex items-start gap-3 w-[300px]">
          {/* Custom Checkbox */}
          <div 
            onClick={() => {
              setIsChecked(!isChecked);
              setShowError(false);
            }}
            className={`
              w-[28px] h-[28px] min-w-[28px] rounded-lg flex items-center justify-center cursor-pointer
              transition-all duration-200 border-2
              ${isChecked 
                ? 'bg-[#e05862] border-[#e05862]' 
                : 'bg-[#ffb3b8] border-[#e05862]'
              }
            `}
          >
            {isChecked && (
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                <path 
                  d="M3 8L6.5 11.5L13 4.5" 
                  stroke="white" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
          <p 
            className="text-[#e05862] text-[14px] leading-[20px] cursor-pointer" 
            style={{ fontFamily: "'DB Heavent', sans-serif" }}
            onClick={() => {
              setIsChecked(!isChecked);
              setShowError(false);
            }}
          >
            ข้าพเจ้าตกลงและยินยอมตามข้อกำหนด<br />
            และเงื่อนไขของกิจกรรมนี้
          </p>
        </div>

        {/* Error Message */}
        {showError && (
          <div className="absolute top-[740px] left-1/2 -translate-x-1/2 text-red-500 text-[14px] font-bold animate-pulse" style={{ fontFamily: "'DB Heavent', sans-serif" }}>
            กรุณายินยอมข้อกำหนดและเงื่อนไขก่อนกด ACCEPT
          </div>
        )}

        {/* ACCEPT Button */}
        <Link href="/star" onClick={handleAccept}>
          <button 
            className={`
              absolute top-[780px] left-1/2 -translate-x-1/2 w-[233px] h-[64px] 
              bg-black border-2 border-white rounded-[62px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]
              flex items-center justify-center 
              transition-all duration-200 cursor-pointer
              ${isChecked 
                ? 'hover:bg-[#333]' 
                : 'opacity-70'
              }
            `}
          >
            <span 
              className="text-white text-[18px] font-bold tracking-widest uppercase"
              style={{ fontFamily: "'Giorgio Sans', sans-serif" }}
            >
              ACCEPT
            </span>
          </button>
        </Link>
      </div>
    </MobileFrame>
    </PageTransition>
  );
}