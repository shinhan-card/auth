"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { allVendors } from "contentlayer/generated";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { formatDate } from "@/lib/utils";
import { Search, Building2 } from "lucide-react";

export default function VendorsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredVendors = useMemo(() => {
    if (!searchQuery) return allVendors;
    
    const query = searchQuery.toLowerCase();
    return allVendors.filter(vendor => 
      vendor.name.toLowerCase().includes(query) ||
      vendor.type.toLowerCase().includes(query) ||
      vendor.contract_scope.toLowerCase().includes(query)
    );
  }, [searchQuery]);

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
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Vendor Directory</h1>
        <p className="text-muted-foreground mt-2">
          협력 업체 및 담당자 정보
        </p>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            검색
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="업체명, 유형, 계약 범위로 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">
            {filteredVendors.length}개의 업체
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredVendors.map((vendor) => (
            <Link key={vendor.slug} href={`/vendors/${vendor.slug}`}>
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-muted-foreground" />
                      <CardTitle className="text-lg">{vendor.name}</CardTitle>
                    </div>
                    <Badge variant={getTypeColor(vendor.type) as any}>
                      {vendor.type}
                    </Badge>
                  </div>
                  <CardDescription className="line-clamp-2">
                    {vendor.contract_scope}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">계약 갱신일</span>
                      <span className="font-medium">{formatDate(vendor.renew_date)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">담당자 수</span>
                      <span className="font-medium">{vendor.contacts.length}명</span>
                    </div>
                    <div className="pt-2">
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {vendor.pricing_summary}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredVendors.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              검색 조건에 맞는 업체가 없습니다.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
