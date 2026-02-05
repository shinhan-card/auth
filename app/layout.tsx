import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Authentication Ops Portal",
  description: "인증 업무 포털 - 인증수단 관리 및 모니터링",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <div className="min-h-screen bg-white">
          {/* Header */}
          <header className="border-b bg-white shadow-sm sticky top-0 z-50 backdrop-blur-sm bg-white/95">
            <div className="container mx-auto px-6 py-5">
              <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">
                    신
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-slate-900">
                      인증 업무 포털
                    </h1>
                    <p className="text-xs text-slate-500">Authentication Operations</p>
                  </div>
                </Link>
                <nav className="flex items-center space-x-8">
                  <Link
                    href="/"
                    className="text-base font-medium text-slate-700 hover:text-primary transition-colors"
                  >
                    홈
                  </Link>
                  <Link
                    href="/services"
                    className="text-base font-medium text-slate-700 hover:text-primary transition-colors"
                  >
                    인증수단
                  </Link>
                  <Link
                    href="/issues"
                    className="text-base font-medium text-slate-700 hover:text-primary transition-colors"
                  >
                    이슈
                  </Link>
                  <Link
                    href="/vendors"
                    className="text-base font-medium text-slate-700 hover:text-primary transition-colors"
                  >
                    업체
                  </Link>
                </nav>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="container mx-auto px-6 py-12 max-w-7xl">{children}</main>

          {/* Footer */}
          <footer className="border-t bg-white mt-12">
            <div className="container mx-auto px-4 py-6 text-center text-sm text-slate-500">
              <p>© 2026 Authentication Ops Portal. All rights reserved.</p>
              <p className="mt-1 text-xs text-amber-600">
                ⚠️ 샘플 데이터(임시) - 실제 운영 데이터가 아닙니다
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
