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
        <div className="min-h-screen bg-slate-50">
          {/* Header */}
          <header className="border-b bg-white shadow-sm">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-2">
                  <h1 className="text-2xl font-bold text-slate-900">
                    Authentication Ops Portal
                  </h1>
                </Link>
                <nav className="flex items-center space-x-6">
                  <Link
                    href="/"
                    className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/services"
                    className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    Services
                  </Link>
                  <Link
                    href="/issues"
                    className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    Issues
                  </Link>
                  <Link
                    href="/vendors"
                    className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    Vendors
                  </Link>
                </nav>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="container mx-auto px-4 py-8">{children}</main>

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
