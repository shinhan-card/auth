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
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight">{vendor.name}</h1>
            <p className="text-lg text-muted-foreground mt-2">{vendor.contract_scope}</p>
          </div>
          <Badge variant={getTypeColor(vendor.type) as any} className="text-sm px-3 py-1">
            {vendor.type}
          </Badge>
        </div>
      </div>

      {/* Contract Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>과금 방식</CardDescription>
            <CardTitle className="text-lg">{vendor.pricing_summary}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>계약 갱신일</CardDescription>
            <CardTitle className="text-lg">{formatDate(vendor.renew_date)}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>SLA</CardDescription>
            <CardTitle className="text-lg">{vendor.sla}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Vendor Details */}
      <Card>
        <CardHeader>
          <CardTitle>업체 상세 정보</CardTitle>
        </CardHeader>
        <CardContent>
          <VendorContentClient mdxCode={vendor.body.code} />
        </CardContent>
      </Card>

      {/* Contacts - Client Component */}
      <VendorDetailClient contacts={vendor.contacts} />

      {/* Related Services */}
      <Card>
        <CardHeader>
          <CardTitle>관련 서비스 ({relatedServices.length})</CardTitle>
          <CardDescription>이 업체를 사용하는 당사 서비스</CardDescription>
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
