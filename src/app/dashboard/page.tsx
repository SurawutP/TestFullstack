"use client";

import Image from "next/image";
import { useState, useEffect, useMemo } from "react";

const API_URL = "http://localhost:3001/api";

interface Registration {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  star_choice: string;
  status: string;
  email_sent: number;
  created_at: string;
}

interface Stats {
  totalRegistrants: number;
  fanZoneSlots: number;
  fanZoneUsed: number;
}

export default function Dashboard() {
  const [fanZoneFilter, setFanZoneFilter] = useState("ทั้งหมด");
  const [timeFilter, setTimeFilter] = useState("ทั้งหมด");
  const [emailFilter, setEmailFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [data, setData] = useState<Registration[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalRegistrants: 0,
    fanZoneSlots: 230,
    fanZoneUsed: 0,
  });
  const [loading, setLoading] = useState(true);
  const [fanZoneOpen, setFanZoneOpen] = useState(false);
  const [timeOpen, setTimeOpen] = useState(false);
  const [emailModal, setEmailModal] = useState<Registration | null>(null);

  useEffect(() => {
    fetchData();
    fetchStats();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch(`${API_URL}/registrations`);
      if (response.ok) {
        const result = await response.json();
        setData(result);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_URL}/stats`);
      if (response.ok) {
        const result = await response.json();
        setStats(result);
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const handleSendEmail = async (id: number) => {
    try {
      const response = await fetch(`${API_URL}/registrations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailSent: true }),
      });
      if (response.ok) {
        setEmailModal(null);
        fetchData();
        fetchStats();
      }
    } catch (error) {
      console.error("Error sending email:", error);
    }
  };

  const openEmailPreview = (row: Registration) => {
    setEmailModal(row);
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const day = d.getDate();
    const months = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
    const month = months[d.getMonth()];
    const year = d.getFullYear() + 543;
    const hours = d.getHours().toString().padStart(2, "0");
    const minutes = d.getMinutes().toString().padStart(2, "0");
    return `${day} ${month} ${year} | ${hours}:${minutes}`;
  };

  // Client-side filtering - real-time, no Enter needed
  const filteredData = useMemo(() => {
    return data.filter((row) => {
      // Fan Zone filter
      if (fanZoneFilter !== "ทั้งหมด" && row.star_choice !== fanZoneFilter) return false;

      // Email filter
      if (emailFilter && !row.email.toLowerCase().includes(emailFilter.toLowerCase())) return false;

      // Search filter (search across all text fields)
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const match =
          row.first_name.toLowerCase().includes(q) ||
          row.last_name.toLowerCase().includes(q) ||
          row.email.toLowerCase().includes(q) ||
          row.phone.includes(q) ||
          row.star_choice.toLowerCase().includes(q);
        if (!match) return false;
      }

      // Time filter
      if (timeFilter !== "ทั้งหมด") {
        const now = new Date();
        const created = new Date(row.created_at);
        if (timeFilter === "วันนี้") {
          if (created.toDateString() !== now.toDateString()) return false;
        } else if (timeFilter === "7 วัน") {
          const diff = (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);
          if (diff > 7) return false;
        } else if (timeFilter === "30 วัน") {
          const diff = (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);
          if (diff > 30) return false;
        } else if (timeFilter === "90 วัน") {
          const diff = (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);
          if (diff > 90) return false;
        }
      }

      return true;
    });
  }, [data, fanZoneFilter, emailFilter, searchQuery, timeFilter]);

  // Email sent count
  const emailSentCount = useMemo(() => data.filter((r) => r.email_sent).length, [data]);

  // Export CSV
  const handleExport = () => {
    const headers = ["#", "First name", "Last name", "Email", "Phone", "Register", "Fan Zone", "Send email", "Timestamp"];
    const rows = filteredData.map((row, i) => [
      i + 1,
      row.first_name,
      row.last_name,
      row.email,
      row.phone,
      formatDate(row.created_at),
      row.star_choice,
      row.email_sent ? "ส่งแล้ว" : "ยังไม่ส่ง",
      formatDate(row.created_at),
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "registrations.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const fanZoneOptions = ["ทั้งหมด", "WINNY-SATANG", "ALMOND-PROGRESS", "DAOU"];
  const timeOptions = ["ทั้งหมด", "วันนี้", "7 วัน", "30 วัน", "90 วัน"];

  return (
    <div className="min-h-screen bg-[#f9f3f3]" style={{ fontFamily: "'Inter', 'Noto Sans Thai', sans-serif" }}>
      {/* Header */}
      <header className="bg-[#df5761] h-[60px] w-full fixed top-0 left-0 z-50 flex items-center">
        <div className="flex items-center justify-between w-full px-6">
          <h1 className="text-white text-[24px] font-bold ml-[220px]">ผู้ลงทะเบียน</h1>
          <div className="flex items-center gap-2">
            <div className="w-[32px] h-[32px] rounded-full bg-white/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <span className="text-white text-[14px] font-medium">Admin Admin</span>
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 w-[200px] h-screen bg-white shadow-md z-40 flex flex-col items-center pt-6">
        <div className="w-[140px] h-[22px] relative mb-4">
          <Image src="/images/logo-small.png" alt="Logo" fill className="object-contain" />
        </div>
        <div className="w-[170px] h-[120px] relative mb-6">
          <Image src="/images/image-top.png" alt="" fill className="object-contain" />
        </div>
        <nav className="w-full px-3 mt-2">
          <button className="w-full h-[40px] bg-[#df5761] rounded-lg flex items-center gap-2 px-4 text-white text-[14px] font-semibold">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            ผู้ลงทะเบียน
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-[200px] pt-[60px] p-6 min-h-screen">
        {/* Stats Cards - 3 cards */}
        <div className="flex gap-4 mt-4 mb-6">
          {/* Total Registrants */}
          <div className="flex-1 max-w-[320px] bg-white rounded-lg shadow-sm p-5 border border-gray-100">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[#293074] text-[44px] font-bold leading-none">{stats.totalRegistrants}</p>
                <p className="text-[#293074] text-[15px] mt-2">ผู้ลงทะเบียนทั้งหมด</p>
              </div>
              <p className="text-[#293074] text-[16px] font-medium mb-1">คน</p>
            </div>
          </div>

          {/* Fan Zone Slots */}
          <div className="flex-1 max-w-[320px] bg-white rounded-lg shadow-sm p-5 border border-gray-100">
            <div className="flex items-end justify-between">
              <div>
                <p className="leading-none">
                  <span className="text-[#293074] text-[44px] font-bold">{stats.fanZoneUsed}</span>
                  <span className="text-[#293074] text-[22px] font-bold"> /{stats.fanZoneSlots}</span>
                </p>
                <p className="text-[#293074] text-[15px] mt-2">สิทธิ์ Fan zone ทั้งหมด</p>
              </div>
              <p className="text-[#293074] text-[16px] font-medium mb-1">คน</p>
            </div>
          </div>

          {/* Email Sent */}
          <div className="flex-1 max-w-[320px] bg-white rounded-lg shadow-sm p-5 border border-gray-100">
            <div className="flex items-end justify-between">
              <div>
                <p className="leading-none">
                  <span className="text-[#293074] text-[44px] font-bold">{emailSentCount}</span>
                  <span className="text-[#293074] text-[22px] font-bold"> /{stats.totalRegistrants}</span>
                </p>
                <p className="text-[#293074] text-[15px] mt-2">การส่งอีเมล</p>
              </div>
              <p className="text-[#293074] text-[16px] font-medium mb-1">คน</p>
            </div>
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex items-end gap-3 mb-4 flex-wrap">
          {/* Fan Zone Dropdown */}
          <div className="relative">
            <label className="block text-[13px] font-semibold text-[#535353] mb-1">Fan Zone</label>
            <button
              onClick={() => { setFanZoneOpen(!fanZoneOpen); setTimeOpen(false); }}
              className="h-[35px] w-[160px] bg-white border border-[#aeaeae] rounded-md px-3 flex items-center justify-between text-[13px] text-[#535353]"
            >
              <span className="truncate">{fanZoneFilter}</span>
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {fanZoneOpen && (
              <div className="absolute top-full left-0 mt-1 w-[160px] bg-white border border-[#aeaeae] rounded-md shadow-lg z-50">
                {fanZoneOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => { setFanZoneFilter(opt); setFanZoneOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-[13px] hover:bg-[#fef2f2] ${fanZoneFilter === opt ? "bg-[#fef2f2] text-[#df5761] font-semibold" : "text-[#535353]"}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Time Period Dropdown */}
          <div className="relative">
            <label className="block text-[13px] font-semibold text-[#535353] mb-1">ช่วงเวลา</label>
            <button
              onClick={() => { setTimeOpen(!timeOpen); setFanZoneOpen(false); }}
              className="h-[35px] w-[140px] bg-white border border-[#aeaeae] rounded-md px-3 flex items-center justify-between text-[13px] text-[#535353]"
            >
              <span>{timeFilter}</span>
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {timeOpen && (
              <div className="absolute top-full left-0 mt-1 w-[140px] bg-white border border-[#aeaeae] rounded-md shadow-lg z-50">
                {timeOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => { setTimeFilter(opt); setTimeOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-[13px] hover:bg-[#fef2f2] ${timeFilter === opt ? "bg-[#fef2f2] text-[#df5761] font-semibold" : "text-[#535353]"}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Email Filter */}
          <div>
            <label className="block text-[13px] font-semibold text-[#535353] mb-1">email</label>
            <input
              type="text"
              placeholder="email"
              value={emailFilter}
              onChange={(e) => setEmailFilter(e.target.value)}
              className="h-[35px] w-[220px] bg-white border border-[#aeaeae] rounded-md px-3 text-[13px] text-[#535353] focus:outline-none focus:border-[#df5761]"
            />
          </div>

          {/* Search */}
          <div>
            <label className="block text-[13px] font-semibold text-[#535353] mb-1">ค้นหา</label>
            <div className="h-[35px] w-[220px] bg-white border border-[#aeaeae] rounded-md px-3 flex items-center gap-2">
              <input
                type="text"
                placeholder="ค้นหา"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 text-[13px] text-[#535353] focus:outline-none bg-transparent"
              />
              <svg className="w-4 h-4 text-[#aeaeae] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Export Button */}
          <button
            onClick={handleExport}
            className="h-[35px] px-4 bg-white border border-[#aeaeae] rounded-md text-[13px] text-[#535353] hover:bg-gray-50 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export
          </button>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="bg-[#df5761] text-white">
                <th className="py-2.5 px-3 text-left font-semibold w-[40px]">#</th>
                <th className="py-2.5 px-3 text-left font-semibold">First name</th>
                <th className="py-2.5 px-3 text-left font-semibold">Last name</th>
                <th className="py-2.5 px-3 text-left font-semibold">Email</th>
                <th className="py-2.5 px-3 text-left font-semibold">phone</th>
                <th className="py-2.5 px-3 text-left font-semibold">register</th>
                <th className="py-2.5 px-3 text-left font-semibold">Fan Zone</th>
                <th className="py-2.5 px-3 text-center font-semibold">สิทธิ์ Fan Zone</th>
                <th className="py-2.5 px-3 text-center font-semibold">Send email</th>
                <th className="py-2.5 px-3 text-left font-semibold">timestamp</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={10} className="text-center py-8 text-gray-400">กำลังโหลดข้อมูล...</td>
                </tr>
              ) : filteredData.length === 0 ? (
                <tr>
                  <td colSpan={10} className="text-center py-8 text-gray-400">ไม่มีข้อมูล</td>
                </tr>
              ) : (
                filteredData.map((row, index) => (
                  <tr
                    key={row.id}
                    className={`border-b border-gray-100 hover:bg-[#fff5f5] transition-colors ${index % 2 === 1 ? "bg-[#fdf2f2]" : "bg-white"}`}
                  >
                    <td className="py-2.5 px-3 text-gray-500">{index + 1}</td>
                    <td className="py-2.5 px-3 text-black">{row.first_name}</td>
                    <td className="py-2.5 px-3 text-black">{row.last_name}</td>
                    <td className="py-2.5 px-3 text-black">{row.email}</td>
                    <td className="py-2.5 px-3 text-black">{row.phone}</td>
                    <td className="py-2.5 px-3 text-black whitespace-nowrap">{formatDate(row.created_at)}</td>
                    <td className="py-2.5 px-3 text-black">{row.star_choice}</td>
                    <td className="py-2.5 px-3 text-center">
                      <div className={`w-[18px] h-[18px] rounded-sm mx-auto ${row.star_choice ? "bg-green-500" : "bg-gray-300"}`} />
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <button
                        onClick={() => openEmailPreview(row)}
                        disabled={row.email_sent === 1}
                        className={`text-white text-[11px] font-medium py-1 px-3 rounded min-w-[60px] ${
                          row.email_sent
                            ? "bg-[#df5761]"
                            : "bg-[#008c4f] hover:bg-[#006b3d]"
                        }`}
                      >
                        {row.email_sent ? "ส่งแล้ว" : "ส่งอีเมล"}
                      </button>
                    </td>
                    <td className="py-2.5 px-3 text-black whitespace-nowrap">{formatDate(row.created_at)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer info */}
        <div className="mt-3 text-[12px] text-gray-400">
          แสดง {filteredData.length} จาก {data.length} รายการ
        </div>
      </main>

      {/* Email Preview Modal */}
      {emailModal && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4" onClick={() => setEmailModal(null)}>
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-[520px] w-full max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setEmailModal(null)}
              className="absolute top-3 right-3 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 z-10"
            >
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Email Content */}
            <div className="flex flex-col items-center px-8 py-6 gap-4">
              {/* Event Logo */}
              <div className="w-[320px] h-[200px] relative mx-auto">
                <Image src="/images/mail-logo-event.png" alt="Event Logo" fill className="object-contain" />
              </div>

              {/* Registration Confirmation */}
              <p className="text-black text-[22px] font-bold text-center" style={{ fontFamily: "'DB Heavent', sans-serif" }}>
                ท่านได้ลงทะเบียนเข้าร่วมกิจกรรม
              </p>

              {/* Event Name */}
              <div className="text-black text-[28px] font-bold text-center leading-tight" style={{ fontFamily: "'DB Heavent', sans-serif" }}>
                <p>MAYBELLINE NEWYORK :</p>
                <p>BOBA BOOST SQUARE</p>
              </div>

              {/* Follow Up Instructions */}
              <div className="text-black text-[16px] text-center leading-relaxed" style={{ fontFamily: "'DB Heavent', sans-serif" }}>
                <p>โปรดติดตามประกาศรายชื่อผู้ที่ได้รับสิทธิ์ <strong>FAN ZONE</strong></p>
                <p>และลำดับการยืนใน FAN ZONE ในงาน <strong>&quot;BOBA BOOST SQUARE&quot;</strong></p>
                <p>ผ่านทาง</p>
              </div>

              {/* Social Media - use SVG X icon instead of broken image */}
              <div className="flex items-center justify-center gap-2">
                <svg className="w-[28px] h-[28px] text-black" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <p className="text-black text-[18px] font-bold" style={{ fontFamily: "'DB Heavent', sans-serif" }}>
                  : @MAYBELLINE_TH
                </p>
              </div>

              {/* Date Bar */}
              <div className="w-[380px] h-[36px] relative mx-auto">
                <Image src="/images/mail-date-start.png" alt="Event Date" fill className="object-contain" />
              </div>

              {/* Recipient Info */}
              <div className="w-full bg-gray-50 rounded-lg p-4 mt-1 text-[13px] text-gray-600 space-y-1">
                <p><strong>ส่งถึง:</strong> {emailModal.first_name} {emailModal.last_name}</p>
                <p><strong>Email:</strong> {emailModal.email}</p>
                <p><strong>Fan Zone:</strong> {emailModal.star_choice}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 px-6 pb-6 justify-end">
              <button
                onClick={() => setEmailModal(null)}
                className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg text-[14px] font-medium hover:bg-gray-300 transition-colors"
              >
                ยกเลิก
              </button>
              <button
                onClick={() => handleSendEmail(emailModal.id)}
                className="px-5 py-2 bg-[#008c4f] text-white rounded-lg text-[14px] font-medium hover:bg-[#006b3d] transition-colors"
              >
                ยืนยันส่งอีเมล
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
