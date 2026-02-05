"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { formatDate } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";
import { useMDXComponent } from "next-contentlayer2/hooks";

interface ServiceDetailClientProps {
  service: any;
  relatedIssues: any[];
  mdxCode: string;
}

export default function ServiceDetailClient({ service, relatedIssues, mdxCode }: ServiceDetailClientProps) {
  const [showContacts, setShowContacts] = useState(false);
  
  const MDXContent = useMDXComponent(mdxCode);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "S1": return "destructive";
      case "S2": return "warning";
      case "S3": return "secondary";
      default: return "default";
    }
  };

  const maskContact = (contact: string) => {
    if (!contact) return "***@***.***";
    const [local, domain] = contact.split("@");
    if (!domain) return "***@***.***";
    return `${local.substring(0, 2)}***@${domain}`;
  };

  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="grid w-full grid-cols-6">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="pricing">Pricing</TabsTrigger>
        <TabsTrigger value="issues">Issues</TabsTrigger>
        <TabsTrigger value="bau">BAU</TabsTrigger>
        <TabsTrigger value="progress">Progress</TabsTrigger>
        <TabsTrigger value="vendors">Vendors</TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="space-y-4">
        <Card>
          <CardContent className="prose prose-slate max-w-none p-6">
            <MDXContent />
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="pricing" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Pricing & Billing</CardTitle>
            <CardDescription>과금 기준 및 예외 사항</CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none">
            <MDXContent />
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="issues" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>연관 이슈 ({relatedIssues.length})</CardTitle>
            <CardDescription>이 서비스와 관련된 이슈 목록</CardDescription>
          </CardHeader>
          <CardContent>
            {relatedIssues.length > 0 ? (
              <div className="space-y-3">
                {relatedIssues.map((issue) => (
                  <Link
                    key={issue.slug}
                    href={`/issues/${issue.slug}`}
                    className="block hover:bg-slate-50 p-3 rounded-lg transition-colors border"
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
                          담당: {issue.owner} | ETA: {issue.eta}
                        </p>
                      </div>
                      <Badge variant="outline">{issue.status}</Badge>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                연관된 이슈가 없습니다.
              </p>
            )}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="bau" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>BAU Checklist</CardTitle>
            <CardDescription>평시 업무 체크리스트</CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none">
            <MDXContent />
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="progress" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>진척 현황</CardTitle>
            <CardDescription>로드맵 및 최근 결정 사항</CardDescription>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none">
            <MDXContent />
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="vendors" className="space-y-4">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Vendors & Owners</CardTitle>
                <CardDescription>관련 업체 및 담당자 정보</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                {showContacts ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                <span className="text-sm font-medium">Show contact</span>
                <Switch checked={showContacts} onCheckedChange={setShowContacts} />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Internal Owners */}
            <div>
              <h3 className="font-semibold mb-3">내부 담당자</h3>
              <div className="space-y-2">
                {service.owners.map((owner: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{owner.name}</p>
                      <p className="text-sm text-muted-foreground">{owner.role} | {owner.org}</p>
                    </div>
                    {owner.contact && (
                      <p className="text-sm font-mono">
                        {showContacts ? owner.contact : maskContact(owner.contact)}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* External Vendors */}
            <div>
              <h3 className="font-semibold mb-3">외부 업체</h3>
              <div className="space-y-2">
                {service.vendors.map((vendor: any, index: number) => (
                  <Link
                    key={index}
                    href={`/vendors/${vendor.slug}`}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <div>
                      <p className="font-medium">{vendor.name}</p>
                      <p className="text-sm text-muted-foreground">{vendor.role}</p>
                    </div>
                    <Badge variant="outline">상세 보기 →</Badge>
                  </Link>
                ))}
              </div>
            </div>

            <Separator />

            {/* Contract Info */}
            <div>
              <h3 className="font-semibold mb-3">계약 정보</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">계약 갱신일</span>
                  <span className="font-medium">{formatDate(service.renew_date)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">최종 업데이트</span>
                  <span className="font-medium">{formatDate(service.last_updated)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
