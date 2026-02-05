import Link from "next/link";
import { notFound } from "next/navigation";
import { allServices, allIssues } from "contentlayer/generated";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { formatCurrency, formatNumber, formatDate } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import ServiceDetailClient from "./client";

export function generateStaticParams() {
  return allServices.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = allServices.find((s) => s.slug === slug);
  
  if (!service) {
    notFound();
  }

  const relatedIssues = allIssues.filter((issue) => issue.related_service_slug === service.slug);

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
      {/* Back Button */}
      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        서비스 목록으로
      </Link>

      {/* Header */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex-1 space-y-3">
            <h1 className="text-4xl font-bold tracking-tight leading-tight">{service.title}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{service.subtitle}</p>
          </div>
          <div className="flex gap-2 flex-wrap justify-end">
            <Badge variant={getStatusColor(service.status) as any} className="text-sm px-3 py-1">
              {service.status}
            </Badge>
            <Badge variant={service.cost_type === "Revenue" ? "success" : "secondary"} className="text-sm px-3 py-1">
              {service.cost_type === "Revenue" ? "수익" : "비용"}
            </Badge>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Badge variant="outline">{service.category}</Badge>
          {service.channels.map((channel) => (
            <Badge key={channel} variant="outline">{channel}</Badge>
          ))}
          {service.tags.map((tag) => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <Card className="border-2 bg-slate-50/50">
        <CardHeader>
          <CardTitle className="text-xl">📈 주요 지표</CardTitle>
          <CardDescription className="text-base leading-relaxed">
            이 인증 수단의 비용 및 이용 현황입니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-4">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground font-medium">과금 단위</p>
              <p className="text-2xl font-bold">{service.billing_unit}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground font-medium">이용 단가</p>
              <p className="text-2xl font-bold">{formatCurrency(service.unit_cost)}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground font-medium">월 이용량</p>
              <p className="text-2xl font-bold">{formatNumber(service.monthly_volume)}건</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground font-medium">월 {service.cost_type === "Cost" ? "비용" : "매출"}</p>
              <p className={`text-2xl font-bold ${service.cost_type === "Revenue" ? "text-green-600" : "text-red-600"}`}>
                {formatCurrency(service.monthly_cost_or_revenue)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {service.kpi_notes && (
        <Card className="bg-amber-50 border-amber-200">
          <CardContent className="p-4">
            <p className="text-sm text-amber-900">
              <strong>참고:</strong> {service.kpi_notes}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Client Component for Tabs */}
      <ServiceDetailClient
        service={service}
        relatedIssues={relatedIssues}
        mdxCode={service.body.code}
      />
    </div>
  );
}
