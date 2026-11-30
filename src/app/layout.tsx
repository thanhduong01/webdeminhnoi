import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { ClientMotionProvider } from "@/components/MotionPrimitives";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dê Minh Nội — Đùi Dê Hun Khói Nguyên Chiếc | Tinh Hoa Ẩm Thực Cố Đô",
  description:
    "Đặc sản đùi dê hun khói nguyên chiếc từ dê tai bé, hun khói gỗ sồi chuyên dùng cho thực phẩm. Quà biếu đối tác Tết Đinh Mùi 2027 sang trọng (S/M/L/XL) và đùi nguyên chiếc bán theo cân 1.800.000đ/kg.",
  keywords: [
    "Dê Minh Nội",
    "đùi dê hun khói",
    "quà Tết Đinh Mùi 2027",
    "quà biếu đối tác",
    "đặc sản Cố Đô",
    "dê tai bé",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} scroll-smooth`}>
      <body className="bg-[#FAF6EE] text-[#1E1412] font-sans antialiased selection:bg-[#8B151B] selection:text-[#FAF6EE]">
        <ClientMotionProvider>{children}</ClientMotionProvider>
      </body>
    </html>
  );
}
