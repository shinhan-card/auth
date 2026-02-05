"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { allIssues, allServices } from "contentlayer/generated";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";

export default function IssuesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("all");
  const [selectedService, setSelectedService] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"kanban" | "table">("kanban");

  const filteredIssues = useMemo(() => {
    return allIssues.filter(issue => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!issue.title.toLowerCase().includes(query) &&
            !issue.owner.toLowerCase().includes(query) &&
            !issue.tags.some(tag => tag.toLowerCase().includes(query))) {
          return false;
        }
      }

      if (selectedStatus !== "all" && issue.status !== selectedStatus) {
        return false;
      }

      if (selectedSeverity !== "all" && issue.severity !== selectedSeverity) {
        return false;
      }

      if (selectedService !== "all" && issue.related_service_slug !== selectedService) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedStatus, selectedSeverity, selectedService]);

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

  const groupedByStatus = {
    Open: filteredIssues.filter(i => i.status === "Open"),
    Monitoring: filteredIssues.filter(i => i.status === "Monitoring"),
    Resolved: filteredIssues.filter(i => i.status === "Resolved"),
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Issue Tracker</h1>
        <p className="text-muted-foreground mt-2">
          인증 서비스 관련 이슈 추적 및 관리
        </p>
      </div>

      {/* Search & Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            검색 및 필터
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="이슈명, 담당자, 태그로 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="grid gap-4 md:grid-cols-4">
            <div>
              <label className="text-sm font-medium mb-2 block">상태</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value="all">전체</option>
                <option value="Open">Open</option>
                <option value="Monitoring">Monitoring</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">심각도</label>
              <select
                value={selectedSeverity}
                onChange={(e) => setSelectedSeverity(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value="all">전체</option>
                <option value="S1">S1 (Critical)</option>
                <option value="S2">S2 (High)</option>
                <option value="S3">S3 (Medium)</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">관련 서비스</label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value="all">전체</option>
                {allServices.map(service => (
                  <option key={service.slug} value={service.slug}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">보기 모드</label>
              <select
                value={viewMode}
                onChange={(e) => setViewMode(e.target.value as "kanban" | "table")}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value="kanban">칸반 보드</option>
                <option value="table">테이블</option>
              </select>
            </div>
          </div>

          {/* Reset Filters */}
          {(searchQuery || selectedStatus !== "all" || selectedSeverity !== "all" || selectedService !== "all") && (
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedStatus("all");
                setSelectedSeverity("all");
                setSelectedService("all");
              }}
            >
              필터 초기화
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {filteredIssues.length}개의 이슈
        </p>
      </div>

      {/* Kanban View */}
      {viewMode === "kanban" && (
        <div className="grid gap-6 md:grid-cols-3">
          {Object.entries(groupedByStatus).map(([status, issues]) => (
            <Card key={status}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{status}</CardTitle>
                  <Badge variant={getStatusColor(status) as any}>{issues.length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {issues.map((issue) => {
                  const relatedService = allServices.find(s => s.slug === issue.related_service_slug);
                  return (
                    <Link key={issue.slug} href={`/issues/${issue.slug}`}>
                      <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                        <CardContent className="p-4 space-y-2">
                          <div className="flex items-start gap-2">
                            <Badge variant={getSeverityColor(issue.severity) as any} className="text-xs">
                              {issue.severity}
                            </Badge>
                          </div>
                          <h3 className="font-medium text-sm leading-tight">{issue.title}</h3>
                          {relatedService && (
                            <p className="text-xs text-muted-foreground">
                              {relatedService.title}
                            </p>
                          )}
                          <div className="text-xs text-muted-foreground space-y-1">
                            <p>담당: {issue.owner}</p>
                            <p>ETA: {issue.eta}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
                {issues.length === 0 && (
                  <p className="text-center text-sm text-muted-foreground py-4">
                    이슈 없음
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Table View */}
      {viewMode === "table" && (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">심각도</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">제목</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">상태</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">관련 서비스</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">담당자</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">ETA</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredIssues.map((issue) => {
                    const relatedService = allServices.find(s => s.slug === issue.related_service_slug);
                    return (
                      <tr key={issue.slug} className="hover:bg-slate-50">
                        <td className="px-4 py-3">
                          <Badge variant={getSeverityColor(issue.severity) as any}>
                            {issue.severity}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Link href={`/issues/${issue.slug}`} className="font-medium hover:text-primary">
                            {issue.title}
                          </Link>
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant={getStatusColor(issue.status) as any}>
                            {issue.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {relatedService && (
                            <Link href={`/services/${relatedService.slug}`} className="hover:text-primary">
                              {relatedService.title}
                            </Link>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm">{issue.owner}</td>
                        <td className="px-4 py-3 text-sm">{issue.eta}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {filteredIssues.length === 0 && (
              <p className="text-center text-muted-foreground py-12">
                검색 조건에 맞는 이슈가 없습니다.
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
