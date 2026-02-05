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
  
  const totalMonthlyRevenue = allServices.reduce((sum, service) => {
    if (service.cost_type === "Revenue") {
      return sum + service.monthly_cost_or_revenue;
    }
    return sum;
  }, 0);
  
  const netCostRevenue = totalMonthlyRevenue - totalMonthlyCost;
  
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
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          인증 업무 포털 전체 현황을 한눈에 확인하세요
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              관리 서비스 수
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalServices}</div>
            <p className="text-xs text-muted-foreground">
              전체 인증 수단
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              미해결 이슈
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{openIssues}</div>
            <p className="text-xs text-muted-foreground">
              Open 상태 이슈
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              월간 순비용/매출
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${netCostRevenue >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(netCostRevenue)}
            </div>
            <p className="text-xs text-muted-foreground">
              매출 {formatCurrency(totalMonthlyRevenue)} - 비용 {formatCurrency(totalMonthlyCost)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              갱신 예정 (D-30)
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingRenewals.length}</div>
            <p className="text-xs text-muted-foreground">
              30일 이내 계약 갱신
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Services Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold tracking-tight">Services</h2>
          <Link
            href="/services"
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            전체 보기 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {allServices.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <Badge variant={getStatusColor(service.status) as any}>
                      {service.status}
                    </Badge>
                  </div>
                  <CardDescription className="line-clamp-2">
                    {service.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">월 이용량</span>
                      <span className="font-medium">{formatNumber(service.monthly_volume)}건</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">월 {service.cost_type === "Cost" ? "비용" : "매출"}</span>
                      <span className={`font-medium ${service.cost_type === "Revenue" ? "text-green-600" : "text-red-600"}`}>
                        {formatCurrency(service.monthly_cost_or_revenue)}
                      </span>
                    </div>
                    <div className="flex gap-1 flex-wrap mt-2">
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
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold tracking-tight">Top Issues</h2>
          <Link
            href="/issues"
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            전체 보기 <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              {topIssues.map((issue) => (
                <Link
                  key={issue.slug}
                  href={`/issues/${issue.slug}`}
                  className="block hover:bg-slate-50 p-3 rounded-lg transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant={getSeverityColor(issue.severity) as any}>
                          {issue.severity}
                        </Badge>
                        <h3 className="font-medium">{issue.title}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        담당: {issue.owner} | 업데이트: {issue.updated_at}
                      </p>
                    </div>
                    <Badge variant="outline">{issue.status}</Badge>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recently Updated */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-4">Recently Updated</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {recentlyUpdated.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-base">{service.title}</CardTitle>
                  <CardDescription className="text-xs">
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
