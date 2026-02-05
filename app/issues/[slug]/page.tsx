import Link from "next/link";
import { notFound } from "next/navigation";
import { allIssues, allServices } from "contentlayer/generated";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, ExternalLink } from "lucide-react";
import IssueDetailClient from "./client";

export function generateStaticParams() {
  return allIssues.map((issue) => ({
    slug: issue.slug,
  }));
}

export default async function IssueDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const issue = allIssues.find((i) => i.slug === slug);
  
  if (!issue) {
    notFound();
  }

  const relatedService = allServices.find((s) => s.slug === issue.related_service_slug);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "S1": return "destructive";
      case "S2": return "warning";
      case "S3": return "secondary";
      default: return "default";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open": return "destructive";
      case "Monitoring": return "warning";
      case "Resolved": return "success";
      default: return "default";
    }
  };

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <Link
        href="/issues"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        이슈 목록으로
      </Link>

      {/* Header */}
      <div>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight">{issue.title}</h1>
          </div>
          <div className="flex gap-2 flex-wrap justify-end">
            <Badge variant={getStatusColor(issue.status) as any} className="text-sm px-3 py-1">
              {issue.status}
            </Badge>
            <Badge variant={getSeverityColor(issue.severity) as any} className="text-sm px-3 py-1">
              {issue.severity}
            </Badge>
          </div>
        </div>

        {/* Tags */}
        <div className="flex gap-2 flex-wrap">
          {issue.tags.map((tag) => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
        </div>
      </div>

      {/* Meta Info */}
      <Card>
        <CardHeader>
          <CardTitle>이슈 정보</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-muted-foreground mb-1">관련 서비스</dt>
              <dd className="font-medium">
                {relatedService ? (
                  <Link
                    href={`/services/${relatedService.slug}`}
                    className="flex items-center gap-1 text-primary hover:underline"
                  >
                    {relatedService.title}
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                ) : (
                  <span>-</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground mb-1">담당자</dt>
              <dd className="font-medium">{issue.owner}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground mb-1">예상 완료일 (ETA)</dt>
              <dd className="font-medium">{issue.eta}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground mb-1">생성일</dt>
              <dd className="font-medium">{formatDate(issue.created_at)}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground mb-1">최종 업데이트</dt>
              <dd className="font-medium">{formatDate(issue.updated_at)}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      {/* Issue Content */}
      <Card>
        <CardHeader>
          <CardTitle>상세 내용</CardTitle>
          <CardDescription>배경, 영향, 대응 현황 및 다음 액션</CardDescription>
        </CardHeader>
        <CardContent>
          <IssueDetailClient mdxCode={issue.body.code} />
        </CardContent>
      </Card>
    </div>
  );
}
