"use client";

import { useMDXComponent } from "next-contentlayer2/hooks";

interface VendorContentClientProps {
  mdxCode: string;
}

export default function VendorContentClient({ mdxCode }: VendorContentClientProps) {
  const MDXContent = useMDXComponent(mdxCode);
  
  return (
    <div className="prose prose-slate max-w-none">
      <MDXContent />
    </div>
  );
}
