import Link from "next/link";
import { allServices, allIssues } from "contentlayer/generated";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatNumber, getDaysUntil } from "@/lib/utils";
import { ArrowUpRight, TrendingUp, AlertCircle, Calendar, DollarSign } from "lucide-react";

export default function DashboardPage() {
  // KPI 계산
  const totalServices = allServices.length;
  const openIssues = allIssues.filter(issue => issue.status === "Open").length;
  
  const totalMonthlyCost = allServices.reduce((sum, service) => {
    if (service.cost_type === "Cost") {
      return sum + service.monthly_cost_or_revenue;
    }
    return sum;
  }, 0);
  
  const upcomingRenewals = allServices.filter(service => {
    const days = getDaysUntil(service.renew_date);
    return days <= 30 && days >= 0;
  });

  // 최근 업데이트된 서비스
  const recentlyUpdated = [...allServices]
    .sort((a, b) => new Date(b.last_updated).getTime() - new Date(a.last_updated).getTime())
    .slice(0, 8);

  // Top 이슈 (Open + 최근 업데이트 순)
  const topIssues = [...allIssues]
    .filter(issue => issue.status === "Open")
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
    .slice(0, 5);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Stable": return "success";
      case "Watch": return "warning";
      case "AtRisk": return "destructive";
      case "Improving": return "info";
      default: return "default";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "S1": return "destructive";
      case "S2": return "warning";
      case "S3": return "secondary";
      default: return "default";
    }
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-1 w-12 bg-primary rounded-full"></div>
          <h1 className="text-4xl font-bold tracking-tight">인증 업무 통합 매뉴얼</h1>
        </div>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl">
          신한카드의 모든 인증 수단과 관련 업무를 체계적으로 정리한 통합 가이드입니다. 
          각 인증 수단의 운영 방법, 비용 구조, 주요 이슈, 담당자 정보를 확인할 수 있습니다.
        </p>
      </div>

      {/* Summary Section */}
      <Card className="border-2">
        <CardHeader className="space-y-3 pb-6">
          <CardTitle className="text-2xl flex items-center gap-2">
            📊 현황 요약
          </CardTitle>
          <CardDescription className="text-base leading-relaxed">
            당사가 운영 중인 인증 수단과 주요 운영 지표입니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3 p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-2 text-slate-600">
                <TrendingUp className="h-5 w-5" />
                <span className="font-medium">관리 인증 수단</span>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold">{totalServices}개</div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  본인확인 5개, 전자서명 4개, 가입 1개, 플랫폼 1개
                </p>
              </div>
            </div>

            <div className="space-y-3 p-4 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-2 text-slate-600">
                <AlertCircle className="h-5 w-5" />
                <span className="font-medium">현재 진행 중인 이슈</span>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold">{openIssues}건</div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  비용, 보안, UX 개선 등 관련 이슈 추적 중
                </p>
              </div>
            </div>

            <div className="space-y-3 p-4 bg-red-50 rounded-lg">
              <div className="flex items-center gap-2 text-red-700">
                <DollarSign className="h-5 w-5" />
                <span className="font-medium">월간 인증 비용</span>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-red-600">
                  {formatCurrency(totalMonthlyCost)}
                </div>
                <p className="text-sm text-red-700 leading-relaxed">
                  전체 인증 수단 운영에 소요되는 월간 비용
                </p>
              </div>
            </div>

            <div className="space-y-3 p-4 bg-amber-50 rounded-lg">
              <div className="flex items-center gap-2 text-amber-700">
                <Calendar className="h-5 w-5" />
                <span className="font-medium">계약 갱신 예정</span>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-amber-600">
                  {upcomingRenewals.length}건
                </div>
                <p className="text-sm text-amber-700 leading-relaxed">
                  30일 이내 업체 계약 갱신 필요
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Services Grid */}
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold tracking-tight">🔐 인증 수단 가이드</h2>
            <Link
              href="/services"
              className="text-base text-primary hover:underline flex items-center gap-1"
            >
              전체 보기 <ArrowUpRight className="h-5 w-5" />
            </Link>
          </div>
          <p className="text-base text-muted-foreground leading-relaxed">
            각 인증 수단의 개요, 비용 구조, 운영 방법, 담당자 정보를 확인하세요.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allServices.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <Card className="hover:shadow-lg transition-all hover:border-primary/50 cursor-pointer h-full">
                <CardHeader className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-xl leading-tight">{service.title}</CardTitle>
                    <Badge variant={getStatusColor(service.status) as any} className="shrink-0">
                      {service.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-sm leading-relaxed line-clamp-2 min-h-[2.5rem]">
                    {service.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm py-2 border-b">
                      <span className="text-muted-foreground">월 이용량</span>
                      <span className="font-semibold text-base">{formatNumber(service.monthly_volume)}건</span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-2 border-b">
                      <span className="text-muted-foreground">월 {service.cost_type === "Cost" ? "비용" : "매출"}</span>
                      <span className={`font-semibold text-base ${service.cost_type === "Revenue" ? "text-green-600" : "text-red-600"}`}>
                        {formatCurrency(service.monthly_cost_or_revenue)}
                      </span>
                    </div>
                    <div className="flex gap-2 flex-wrap pt-1">
                      {service.channels.map((channel) => (
                        <Badge key={channel} variant="outline" className="text-xs">
                          {channel}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Top Issues */}
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold tracking-tight">⚠️ 주요 이슈</h2>
            <Link
              href="/issues"
              className="text-base text-primary hover:underline flex items-center gap-1"
            >
              전체 보기 <ArrowUpRight className="h-5 w-5" />
            </Link>
          </div>
          <p className="text-base text-muted-foreground leading-relaxed">
            현재 진행 중인 주요 이슈와 대응 현황을 확인하세요.
          </p>
        </div>
        <Card className="border-2">
          <CardContent className="p-6">
            <div className="space-y-4">
              {topIssues.map((issue) => (
                <Link
                  key={issue.slug}
                  href={`/issues/${issue.slug}`}
                  className="block hover:bg-slate-50 p-4 rounded-lg transition-all border hover:border-primary/30"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <Badge variant={getSeverityColor(issue.severity) as any} className="text-xs">
                          {issue.severity}
                        </Badge>
                        <h3 className="font-semibold text-base leading-tight">{issue.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        담당: {issue.owner} | 업데이트: {issue.updated_at}
                      </p>
                    </div>
                    <Badge variant="outline" className="shrink-0">{issue.status}</Badge>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recently Updated */}
      <div className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">📝 최근 업데이트</h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            최근에 내용이 업데이트된 인증 수단입니다.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {recentlyUpdated.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <Card className="hover:shadow-lg transition-all hover:border-primary/50 cursor-pointer">
                <CardHeader className="space-y-2">
                  <CardTitle className="text-base leading-tight">{service.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {service.last_updated} 업데이트
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
