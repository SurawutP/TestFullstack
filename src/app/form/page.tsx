
"use client";

import Image from "next/image";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PageTransition from "@/components/PageTransition";
import MobileFrame from "@/components/MobileFrame";

const API_URL = "http://localhost:3001/api";

function FormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const star = searchParams.get("star") || "Daou";
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    agreed: false,
  });
  
  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  // Validation functions
  const validateEnglish = (value: string) => {
    const englishRegex = /^[a-zA-Z\s]*$/;
    return englishRegex.test(value);
  };

  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  };

  const validatePhone = (value: string) => {
    const phoneRegex = /^[0-9]{0,10}$/;
    return phoneRegex.test(value);
  };

  // Real-time validation handlers
  const handleFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData({ ...formData, firstName: value });
    
    if (value && !validateEnglish(value)) {
      setErrors({ ...errors, firstName: "กรุณากรอกเป็นภาษาอังกฤษเท่านั้น" });
    } else {
      setErrors({ ...errors, firstName: "" });
    }
  };

  const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData({ ...formData, lastName: value });
    
    if (value && !validateEnglish(value)) {
      setErrors({ ...errors, lastName: "กรุณากรอกเป็นภาษาอังกฤษเท่านั้น" });
    } else {
      setErrors({ ...errors, lastName: "" });
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData({ ...formData, email: value });
    
    if (value && !validateEmail(value)) {
      setErrors({ ...errors, email: "กรุณากรอกอีเมลให้ถูกต้อง" });
    } else {
      setErrors({ ...errors, email: "" });
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[-\s]/g, '');
    
    // Only allow numbers
    if (!/^[0-9]*$/.test(value)) {
      setErrors({ ...errors, phone: "กรุณากรอกตัวเลขเท่านั้น" });
      return;
    }
    
    // Limit to 10 digits
    if (value.length > 10) {
      return;
    }
    
    setFormData({ ...formData, phone: value });
    
    if (value && value.length < 10) {
      setErrors({ ...errors, phone: "กรุณากรอกเบอร์โทรให้ครบ 10 หลัก" });
    } else {
      setErrors({ ...errors, phone: "" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Final validation check
    let hasErrors = false;
    const newErrors = { ...errors };
    
    if (!formData.firstName) {
      newErrors.firstName = "กรุณากรอกชื่อ";
      hasErrors = true;
    }
    
    if (!formData.lastName) {
      newErrors.lastName = "กรุณากรอกนามสกุล";
      hasErrors = true;
    }
    
    if (!formData.email) {
      newErrors.email = "กรุณากรอกอีเมล";
      hasErrors = true;
    }
    
    if (!formData.phone) {
      newErrors.phone = "กรุณากรอกเบอร์โทรศัพท์";
      hasErrors = true;
    } else if (formData.phone.length !== 10) {
      newErrors.phone = "กรุณากรอกเบอร์โทรให้ครบ 10 หลัก";
      hasErrors = true;
    }
    
    if (!formData.agreed) {
      alert("กรุณายอมรับเงื่อนไขก่อนส่งข้อมูล");
      return;
    }
    
    if (hasErrors) {
      setErrors(newErrors);
      return;
    }
    
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          starChoice: star,
          agreed: formData.agreed,
        }),
      });
      if (response.ok) {
        router.push("/thank-you");
      } else {
        alert("เกิดข้อผิดพลาด กรุณาลองใหม่");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition>
    <MobileFrame>
      <div className="relative w-[440px] h-[956px] overflow-hidden rounded-3xl shadow-2xl bg-white">
        {/* Background */}
        <div className="absolute inset-0">
          <Image
            src="/images/bg-page4.png"
            alt=""
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Decorative Bubbles */}
        <div className="absolute left-[367px] top-[59px] w-[68px] h-[70px]">
          <Image src="/images/bubble-bg2.png" alt="" fill className="object-cover" />
        </div>
        <div className="absolute left-[-44px] top-[540px] w-[97px] h-[100px]">
          <Image src="/images/bubble-bg2.png" alt="" fill className="object-cover" />
        </div>
        <div className="absolute left-[367px] top-[691px] w-[155px] h-[160px]">
          <Image src="/images/bubble-bg2.png" alt="" fill className="object-cover" />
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

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="absolute top-[110px] left-[43px] w-[343px]">
          {/* First Name Field */}
          <div className="mb-[15px]">
            <div className="relative w-[245px] h-[62px]">
              <Image
                src="/images/label-firstname.png"
                alt="ชื่อ"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative w-[333px] h-[45px] -mt-2">
              <div className={`absolute inset-0 rounded-[22px] p-[2px] shadow-md transition-colors ${errors.firstName ? 'bg-red-500' : 'bg-[#e05862]'}`}>
                <div className="w-full h-full bg-white rounded-[20px] flex items-center">
                  <input
                    type="text"
                    placeholder=""
                    value={formData.firstName}
                    onChange={handleFirstNameChange}
                    className="w-full h-full bg-transparent px-4 text-black focus:outline-none"
                  />
                </div>
              </div>
            </div>
            {errors.firstName && (
              <p className="text-red-500 text-[12px] mt-1 ml-2">{errors.firstName}</p>
            )}
          </div>

          {/* Last Name Field */}
          <div className="mb-[15px]">
            <div className="relative w-[245px] h-[62px]">
              <Image
                src="/images/label-lastname.png"
                alt="นามสกุล"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative w-[333px] h-[45px] -mt-2">
              <div className={`absolute inset-0 rounded-[22px] p-[2px] shadow-md transition-colors ${errors.lastName ? 'bg-red-500' : 'bg-[#e05862]'}`}>
                <div className="w-full h-full bg-white rounded-[20px] flex items-center">
                  <input
                    type="text"
                    placeholder=""
                    value={formData.lastName}
                    onChange={handleLastNameChange}
                    className="w-full h-full bg-transparent px-4 text-black focus:outline-none"
                  />
                </div>
              </div>
            </div>
            {errors.lastName && (
              <p className="text-red-500 text-[12px] mt-1 ml-2">{errors.lastName}</p>
            )}
          </div>

          {/* Email Field */}
          <div className="mb-[15px]">
            <div className="relative w-[245px] h-[62px]">
              <Image
                src="/images/label-email.png"
                alt="อีเมล"
                fill
                className="object-contain object-left"
              />
            </div>
            <div className="relative w-[333px] h-[45px] -mt-2">
              <div className={`absolute inset-0 rounded-[22px] p-[2px] shadow-md transition-colors ${errors.email ? 'bg-red-500' : 'bg-[#e05862]'}`}>
                <div className="w-full h-full bg-white rounded-[20px] flex items-center">
                  <input
                    type="email"
                    placeholder=""
                    value={formData.email}
                    onChange={handleEmailChange}
                    className="w-full h-full bg-transparent px-4 text-black focus:outline-none"
                  />
                </div>
              </div>
            </div>
            {errors.email && (
              <p className="text-red-500 text-[12px] mt-1 ml-2">{errors.email}</p>
            )}
          </div>

          {/* Phone Field */}
          <div className="mb-[15px]">
            <div className="relative w-[245px] h-[62px]">
              <Image
                src="/images/label-phone.png"
                alt="เบอร์โทรศัพท์"
                fill
                className="object-contain object-left"
              />
            </div>
            <div className="relative w-[333px] h-[45px] -mt-2">
              <div className={`absolute inset-0 rounded-[22px] p-[2px] shadow-md transition-colors ${errors.phone ? 'bg-red-500' : 'bg-[#e05862]'}`}>
                <div className="w-full h-full bg-white rounded-[20px] flex items-center">
                  <input
                    type="tel"
                    placeholder=""
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    maxLength={10}
                    className="w-full h-full bg-transparent px-4 text-black focus:outline-none"
                  />
                </div>
              </div>
            </div>
            {errors.phone && (
              <p className="text-red-500 text-[12px] mt-1 ml-2">{errors.phone}</p>
            )}
          </div>
        </form>

        {/* Warning Text */}
        <div className="absolute top-[590px] left-[74px] w-[293px] text-[12px] leading-[20px] font-bold text-black">
          *ไม่สามารถโอนสิทธิ์ให้ผู้อื่นได้ไม่ว่าในกรณีใด โดยผู้เข้าร่วมงานจะต้องมีชื่อ-นามสกุล (ภาษาอังกฤษ) ตรงกับข้อมูลที่
         ลงทะเบียนไว้และต้องตรงกับเอกสารที่ออกโดยราชการที่นำมายืนยันตัวตนหน้างานเท่านั้น
        </div>

        {/* Checkbox */}
        <div className="absolute top-[700px] left-[70px] flex items-center gap-[9px]">
          <button
            type="button"
            onClick={() => setFormData({ ...formData, agreed: !formData.agreed })}
            className="w-[44px] h-[44px] cursor-pointer border-none bg-transparent p-0"
          >
            {formData.agreed ? (
              <div className="w-full h-full bg-[#e05862] rounded-lg flex items-center justify-center shadow-md">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            ) : (
              <div className="w-full h-full bg-[#ffb3b8] rounded-lg shadow-md"></div>
            )}
          </button>
          <p className="text-[#e05862] text-[16px] leading-[25px] font-medium">
            ข้าพเจ้าได้อ่านและยินยอมตามเงื่อนไขทั้งหมด
          </p>
        </div>

        {/* SUBMIT Button */}
        <button
          onClick={handleSubmit}
          className="absolute top-[771px] left-1/2 -translate-x-1/2 w-[233px] h-[64px] bg-black border-2 border-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#333] transition-colors cursor-pointer"
        >
          <span className="text-white text-lg font-bold tracking-widest uppercase">
            {loading ? "กำลังส่ง..." : "SUBMIT"}
          </span>
        </button>
      </div>
    </MobileFrame>
    </PageTransition>
  );
}

export default function Form() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-100 flex items-center justify-center">Loading...</div>}>
      <FormContent />
    </Suspense>
  );
}