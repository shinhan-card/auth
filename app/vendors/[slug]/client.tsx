"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Eye, EyeOff } from "lucide-react";

interface VendorDetailClientProps {
  contacts: any[];
}

export default function VendorDetailClient({ contacts }: VendorDetailClientProps) {
  const [showContacts, setShowContacts] = useState(false);

  const maskContact = (contact: string) => {
    if (!contact) return "***@***.***";
    const [local, domain] = contact.split("@");
    if (!domain) return "***@***.***";
    return `${local.substring(0, 2)}***@${domain}`;
  };

  return (
    <Card className="border-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <CardTitle className="text-2xl">👤 담당자 정보</CardTitle>
            <CardDescription className="text-base leading-relaxed">
              업체 담당자 연락처입니다. 개인정보 보호를 위해 기본적으로 마스킹 처리되어 있습니다.
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            {showContacts ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            <span className="text-sm font-medium">Show contact</span>
            <Switch checked={showContacts} onCheckedChange={setShowContacts} />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {contacts.map((contact: any, index: number) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">{contact.name}</p>
                <p className="text-sm text-muted-foreground">{contact.role} | {contact.org}</p>
              </div>
              {contact.contact && (
                <p className="text-sm font-mono">
                  {showContacts ? contact.contact : maskContact(contact.contact)}
                </p>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
