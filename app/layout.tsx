import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '동문회 홈페이지',
  description: '동문회 소식, 행사, 사진첩, 회원관리'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
