"use client";

import { useMDXComponent } from "next-contentlayer2/hooks";

interface IssueDetailClientProps {
  mdxCode: string;
}

export default function IssueDetailClient({ mdxCode }: IssueDetailClientProps) {
  const MDXContent = useMDXComponent(mdxCode);
  
  return (
    <div className="prose prose-slate max-w-none">
      <MDXContent />
    </div>
  );
}
