import "./globals.css";

export const metadata = {
  title: "Sapporo 3박4일 · 예쁜 일정 | paks_h",
  description: "투어/맛집/동선이 한눈에 보이는 깔끔한 삿포로 3박4일 일정",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}
