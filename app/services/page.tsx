"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { allServices } from "contentlayer/generated";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { Search, Filter } from "lucide-react";

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedCostType, setSelectedCostType] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("last_updated_desc");

  const filteredAndSortedServices = useMemo(() => {
    let filtered = allServices.filter(service => {
      // 검색 필터
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!service.title.toLowerCase().includes(query) &&
            !service.subtitle.toLowerCase().includes(query) &&
            !service.tags.some(tag => tag.toLowerCase().includes(query))) {
          return false;
        }
      }

      // 카테고리 필터
      if (selectedCategory !== "all" && service.category !== selectedCategory) {
        return false;
      }

      // 비용/수익 필터
      if (selectedCostType !== "all" && service.cost_type !== selectedCostType) {
        return false;
      }

      // 상태 필터
      if (selectedStatus !== "all" && service.status !== selectedStatus) {
        return false;
      }

      return true;
    });

    // 정렬
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "last_updated_desc":
          return new Date(b.last_updated).getTime() - new Date(a.last_updated).getTime();
        case "last_updated_asc":
          return new Date(a.last_updated).getTime() - new Date(b.last_updated).getTime();
        case "unit_cost_desc":
          return b.unit_cost - a.unit_cost;
        case "unit_cost_asc":
          return a.unit_cost - b.unit_cost;
        case "monthly_volume_desc":
          return b.monthly_volume - a.monthly_volume;
        case "monthly_volume_asc":
          return a.monthly_volume - b.monthly_volume;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, selectedCategory, selectedCostType, selectedStatus, sortBy]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Stable": return "success";
      case "Watch": return "warning";
      case "AtRisk": return "destructive";
      case "Improving": return "info";
      default: return "default";
    }
  };

  const categories = ["본인확인", "전자서명", "가입", "플랫폼", "기타"];
  const costTypes = ["Cost", "Revenue"];
  const statuses = ["Stable", "Watch", "AtRisk", "Improving"];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Service Catalog</h1>
        <p className="text-muted-foreground mt-2">
          전체 인증 서비스 목록 및 상세 정보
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
              placeholder="서비스명, 설명, 태그로 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-sm font-medium mb-2 block">카테고리</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value="all">전체</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">비용/수익</label>
              <select
                value={selectedCostType}
                onChange={(e) => setSelectedCostType(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value="all">전체</option>
                {costTypes.map(type => (
                  <option key={type} value={type}>{type === "Cost" ? "비용" : "수익"}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">상태</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value="all">전체</option>
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Sort */}
          <div>
            <label className="text-sm font-medium mb-2 block">정렬</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-input bg-background max-w-xs"
            >
              <option value="last_updated_desc">최근 업데이트 (최신순)</option>
              <option value="last_updated_asc">최근 업데이트 (오래된순)</option>
              <option value="unit_cost_desc">이용 단가 (높은순)</option>
              <option value="unit_cost_asc">이용 단가 (낮은순)</option>
              <option value="monthly_volume_desc">월 이용량 (높은순)</option>
              <option value="monthly_volume_asc">월 이용량 (낮은순)</option>
            </select>
          </div>

          {/* Reset Filters */}
          {(searchQuery || selectedCategory !== "all" || selectedCostType !== "all" || selectedStatus !== "all") && (
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setSelectedCostType("all");
                setSelectedStatus("all");
              }}
            >
              필터 초기화
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">
            {filteredAndSortedServices.length}개의 서비스
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredAndSortedServices.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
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
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{service.category}</Badge>
                      <Badge variant={service.cost_type === "Revenue" ? "success" : "secondary"}>
                        {service.cost_type === "Revenue" ? "수익" : "비용"}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">이용 단가</span>
                        <span className="font-medium">{service.billing_unit} {formatNumber(service.unit_cost)}</span>
                      </div>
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
                    </div>
                    <div className="flex gap-1 flex-wrap">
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

        {filteredAndSortedServices.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              검색 조건에 맞는 서비스가 없습니다.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
