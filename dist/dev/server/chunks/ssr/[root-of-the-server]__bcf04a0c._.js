module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/CascadeProjects/fullstack-test02/src/components/PageTransition.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PageTransition
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/CascadeProjects/fullstack-test02/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
"use client";
;
function PageTransition({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "animate-fadeIn",
        children: children
    }, void 0, false, {
        fileName: "[project]/CascadeProjects/fullstack-test02/src/components/PageTransition.tsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
}),
"[project]/CascadeProjects/fullstack-test02/src/components/MobileFrame.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MobileFrame
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/CascadeProjects/fullstack-test02/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/CascadeProjects/fullstack-test02/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function MobileFrame({ children }) {
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [scale, setScale] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        function updateScale() {
            const viewportWidth = window.innerWidth;
            const designWidth = 440;
            const padding = 32; // 16px each side
            const availableWidth = viewportWidth - padding;
            if (availableWidth < designWidth) {
                setScale(availableWidth / designWidth);
            } else {
                setScale(1);
            }
        }
        updateScale();
        window.addEventListener("resize", updateScale);
        return ()=>window.removeEventListener("resize", updateScale);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex items-center justify-center p-4 overflow-hidden",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: containerRef,
            style: {
                transform: `scale(${scale})`,
                transformOrigin: "top center",
                marginBottom: scale < 1 ? `${-(956 * (1 - scale))}px` : undefined
            },
            children: children
        }, void 0, false, {
            fileName: "[project]/CascadeProjects/fullstack-test02/src/components/MobileFrame.tsx",
            lineNumber: 30,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/CascadeProjects/fullstack-test02/src/components/MobileFrame.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
}),
"[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Privacy
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/CascadeProjects/fullstack-test02/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/CascadeProjects/fullstack-test02/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/CascadeProjects/fullstack-test02/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/CascadeProjects/fullstack-test02/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$src$2f$components$2f$PageTransition$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/CascadeProjects/fullstack-test02/src/components/PageTransition.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$src$2f$components$2f$MobileFrame$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/CascadeProjects/fullstack-test02/src/components/MobileFrame.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function Privacy() {
    const [isChecked, setIsChecked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showError, setShowError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleAccept = (e)=>{
        if (!isChecked) {
            e.preventDefault();
            setShowError(true);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$src$2f$components$2f$PageTransition$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$src$2f$components$2f$MobileFrame$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-[440px] h-[956px] overflow-hidden rounded-3xl shadow-2xl bg-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            src: "/images/bg-page2.png",
                            alt: "",
                            fill: true,
                            className: "object-cover",
                            priority: true
                        }, void 0, false, {
                            fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                            lineNumber: 26,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                        lineNumber: 25,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-[43px] left-1/2 -translate-x-1/2 w-[211px] h-[31px]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            src: "/images/logo-small.png",
                            alt: "Logo",
                            fill: true,
                            className: "object-contain",
                            priority: true
                        }, void 0, false, {
                            fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                            lineNumber: 37,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-[100px] left-1/2 -translate-x-1/2 w-[370px] h-[540px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                src: "/images/privacy-box.png",
                                alt: "Privacy Policy",
                                fill: true,
                                className: "object-contain"
                            }, void 0, false, {
                                fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                lineNumber: 48,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-[55px] left-[28px] right-[28px] bottom-[20px] overflow-y-auto text-black text-[13px] leading-[18px] px-1",
                                style: {
                                    fontFamily: "'DB Heavent', sans-serif"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-center text-[#df5761] text-[18px] font-bold mb-4"
                                    }, void 0, false, {
                                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                        lineNumber: 59,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "indent-8 mb-2",
                                        children: 'ท่านจะต้องมีอายุไม่ต่ำกว่า 16 ปีเพื่อเข้าร่วมกิจกรรมนี้ MAYBELLINE NEW YORK จะดำเนินการประมวลผลข้อมูลส่วนบุคคลของท่านรวมถึง ชื่อ-นามสกุล และช่องทางการติดต่อของท่าน เพื่อเข้าร่วมกิจกรรม "BOBA BOOST SQUARE"'
                                    }, void 0, false, {
                                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                        lineNumber: 60,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mb-2",
                                        children: "โดย MAYBELLINE NEW YORK จะเก็บรักษาข้อมูลส่วนบุคคลของท่านตราบเท่าที่จำเป็นเพื่อวัตถุประสงค์ดังกล่าวข้างต้น หรือตามที่กฎหมายกำหนด"
                                    }, void 0, false, {
                                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                        lineNumber: 63,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "indent-8 mb-2",
                                        children: "ทั้งนี้ MAYBELLINE NEW YORK อาจเปิดเผยข้อมูลส่วนบุคคลของท่านแก่พันธมิตร หรือผู้ให้บริการที่ได้รับการว่าจ้าง เพื่อสนับสนุนวัตถุประสงค์ดังกล่าวข้างต้น"
                                    }, void 0, false, {
                                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                        lineNumber: 66,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "indent-8 mb-2",
                                        children: "ท่านสามารถศึกษาข้อมูลเพิ่มเติมเกี่ยวกับการใช้ข้อมูลส่วนบุคคลของท่านได้ที่ นโยบายความเป็นส่วนตัว (PRIVACY POLICY) ของเรา หรือติดต่อผ่านทาง THDPO@LOREAL.COM ในกรณีที่ท่านมีข้อสงสัยหรือต้องการใช้สิทธิทางกฎหมายเพิ่มเติม"
                                    }, void 0, false, {
                                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                        lineNumber: 69,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "indent-8 mb-3",
                                        children: "MAYBELLINE NEW YORK แบรนด์ภายใต้การดูแลของ บริษัท ลอรีอัล (ประเทศไทย) จำกัด"
                                    }, void 0, false, {
                                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                        lineNumber: 72,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[12px] mb-1",
                                        children: "*ไม่สามารถโอนสิทธิ์ให้ผู้อื่นได้ไม่ว่าในกรณีใด โดยผู้เข้าร่วมงานจะต้องมีชื่อ-นามสกุล (ภาษาอังกฤษ) ตรงกับข้อมูลที่ลงทะเบียนไว้ และต้องตรงกับเอกสารที่ออกโดยราชการที่นำมายืนยันตัวตนหน้างานเท่านั้น"
                                    }, void 0, false, {
                                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                        lineNumber: 75,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute right-[-20px] top-[550px] w-[153px] h-[158px]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            src: "/images/bubble-bg.png",
                            alt: "",
                            fill: true,
                            className: "object-cover"
                        }, void 0, false, {
                            fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                            lineNumber: 83,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-[680px] left-1/2 -translate-x-1/2 flex items-start gap-3 w-[300px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                onClick: ()=>{
                                    setIsChecked(!isChecked);
                                    setShowError(false);
                                },
                                className: `
              w-[28px] h-[28px] min-w-[28px] rounded-lg flex items-center justify-center cursor-pointer
              transition-all duration-200 border-2
              ${isChecked ? 'bg-[#e05862] border-[#e05862]' : 'bg-[#ffb3b8] border-[#e05862]'}
            `,
                                children: isChecked && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    width: "18",
                                    height: "18",
                                    viewBox: "0 0 16 16",
                                    fill: "none",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M3 8L6.5 11.5L13 4.5",
                                        stroke: "white",
                                        strokeWidth: "2.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                        lineNumber: 105,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                    lineNumber: 104,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                lineNumber: 89,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[#e05862] text-[14px] leading-[20px] cursor-pointer",
                                style: {
                                    fontFamily: "'DB Heavent', sans-serif"
                                },
                                onClick: ()=>{
                                    setIsChecked(!isChecked);
                                    setShowError(false);
                                },
                                children: [
                                    "ข้าพเจ้าตกลงและยินยอมตามข้อกำหนด",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                        lineNumber: 123,
                                        columnNumber: 45
                                    }, this),
                                    "และเงื่อนไขของกิจกรรมนี้"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                lineNumber: 115,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    showError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-[740px] left-1/2 -translate-x-1/2 text-red-500 text-[14px] font-bold animate-pulse",
                        style: {
                            fontFamily: "'DB Heavent', sans-serif"
                        },
                        children: "กรุณายินยอมข้อกำหนดและเงื่อนไขก่อนกด ACCEPT"
                    }, void 0, false, {
                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                        lineNumber: 130,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/star",
                        onClick: handleAccept,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: `
              absolute top-[780px] left-1/2 -translate-x-1/2 w-[233px] h-[64px] 
              bg-black border-2 border-white rounded-[62px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]
              flex items-center justify-center 
              transition-all duration-200 cursor-pointer
              ${isChecked ? 'hover:bg-[#333]' : 'opacity-70'}
            `,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$CascadeProjects$2f$fullstack$2d$test02$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-white text-[18px] font-bold tracking-widest uppercase",
                                style: {
                                    fontFamily: "'Giorgio Sans', sans-serif"
                                },
                                children: "ACCEPT"
                            }, void 0, false, {
                                fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                                lineNumber: 149,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                            lineNumber: 137,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                        lineNumber: 136,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this)
        }, void 0, false, {
            fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
            lineNumber: 22,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/CascadeProjects/fullstack-test02/src/app/privacy/page.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__bcf04a0c._.js.map