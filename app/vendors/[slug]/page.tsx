import Link from "next/link";
import { notFound } from "next/navigation";
import { allVendors, allServices } from "contentlayer/generated";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, ExternalLink } from "lucide-react";
import VendorDetailClient from "./client";
import VendorContentClient from "./content-client";

export function generateStaticParams() {
  return allVendors.map((vendor) => ({
    slug: vendor.slug,
  }));
}

export default async function VendorDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const vendor = allVendors.find((v) => v.slug === slug);
  
  if (!vendor) {
    notFound();
  }

  // 이 업체를 사용하는 서비스 찾기
  const relatedServices = allServices.filter((service) =>
    service.vendors.some((v: any) => v.slug === vendor.slug)
  );

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Aggregator": return "default";
      case "Vendor": return "secondary";
      case "Telco": return "info";
      case "Platform": return "success";
      case "Security": return "warning";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Link
        href="/vendors"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        업체 목록으로
      </Link>

      {/* Header */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex-1 space-y-3">
            <h1 className="text-4xl font-bold tracking-tight leading-tight">{vendor.name}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{vendor.contract_scope}</p>
          </div>
          <Badge variant={getTypeColor(vendor.type) as any} className="text-sm px-3 py-1">
            {vendor.type}
          </Badge>
        </div>
      </div>

      {/* Contract Summary */}
      <Card className="border-2 bg-slate-50/50">
        <CardHeader>
          <CardTitle className="text-xl">📋 계약 요약</CardTitle>
          <CardDescription className="text-base leading-relaxed">
            이 업체와의 주요 계약 조건입니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground font-medium">과금 방식</p>
              <p className="text-lg font-semibold leading-tight">{vendor.pricing_summary}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground font-medium">계약 갱신일</p>
              <p className="text-lg font-semibold">{formatDate(vendor.renew_date)}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground font-medium">SLA</p>
              <p className="text-lg font-semibold leading-tight">{vendor.sla}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Vendor Details */}
      <Card className="border-2">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl">📄 업체 상세 정보</CardTitle>
          <CardDescription className="text-base leading-relaxed">
            계약 조건, SLA, 최근 이슈 등 상세 내용입니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <VendorContentClient mdxCode={vendor.body.code} />
        </CardContent>
      </Card>

      {/* Contacts - Client Component */}
      <VendorDetailClient contacts={vendor.contacts} />

      {/* Related Services */}
      <Card className="border-2">
        <CardHeader className="space-y-2">
          <CardTitle className="text-2xl">🔗 관련 서비스 ({relatedServices.length})</CardTitle>
          <CardDescription className="text-base leading-relaxed">
            이 업체를 활용하는 당사의 인증 서비스입니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {relatedServices.length > 0 ? (
            <div className="grid gap-3 md:grid-cols-2">
              {relatedServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div>
                    <p className="font-medium">{service.title}</p>
                    <p className="text-sm text-muted-foreground">{service.category}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">
              연관된 서비스가 없습니다.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Last Updated */}
      <Card>
        <CardContent className="p-4 text-sm text-muted-foreground">
          최종 업데이트: {formatDate(vendor.last_updated)}
        </CardContent>
      </Card>
    </div>
  );
}
