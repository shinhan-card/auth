import { defineDocumentType, makeSource } from 'contentlayer2/source-files';

export const Service = defineDocumentType(() => ({
  name: 'Service',
  filePathPattern: `services/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    slug: { type: 'string', required: true },
    subtitle: { type: 'string', required: true },
    category: {
      type: 'enum',
      options: ['본인확인', '전자서명', '가입', '플랫폼', '기타'],
      required: true,
    },
    cost_type: {
      type: 'enum',
      options: ['Cost', 'Revenue'],
      required: true,
    },
    status: {
      type: 'enum',
      options: ['Stable', 'Watch', 'AtRisk', 'Improving'],
      required: true,
    },
    channels: { type: 'list', of: { type: 'string' }, required: true },
    tags: { type: 'list', of: { type: 'string' }, required: true },
    billing_unit: { type: 'string', required: true },
    unit_cost: { type: 'number', required: true },
    monthly_volume: { type: 'number', required: true },
    monthly_cost_or_revenue: { type: 'number', required: true },
    kpi_notes: { type: 'string', required: false },
    owners: {
      type: 'list',
      of: {
        type: 'json',
      },
      required: true,
    },
    vendors: {
      type: 'list',
      of: {
        type: 'json',
      },
      required: true,
    },
    renew_date: { type: 'string', required: true },
    last_updated: { type: 'string', required: true },
  },
}));

export const Issue = defineDocumentType(() => ({
  name: 'Issue',
  filePathPattern: `issues/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    slug: { type: 'string', required: true },
    status: {
      type: 'enum',
      options: ['Open', 'Monitoring', 'Resolved'],
      required: true,
    },
    severity: {
      type: 'enum',
      options: ['S1', 'S2', 'S3'],
      required: true,
    },
    related_service_slug: { type: 'string', required: true },
    owner: { type: 'string', required: true },
    eta: { type: 'string', required: true },
    tags: { type: 'list', of: { type: 'string' }, required: true },
    created_at: { type: 'string', required: true },
    updated_at: { type: 'string', required: true },
  },
}));

export const Vendor = defineDocumentType(() => ({
  name: 'Vendor',
  filePathPattern: `vendors/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    name: { type: 'string', required: true },
    slug: { type: 'string', required: true },
    type: {
      type: 'enum',
      options: ['Aggregator', 'Vendor', 'Telco', 'Platform', 'Security', 'Other'],
      required: true,
    },
    contract_scope: { type: 'string', required: true },
    pricing_summary: { type: 'string', required: true },
    renew_date: { type: 'string', required: true },
    sla: { type: 'string', required: true },
    contacts: {
      type: 'list',
      of: {
        type: 'json',
      },
      required: true,
    },
    last_updated: { type: 'string', required: true },
  },
}));

export default makeSource({
  contentDirPath: 'content',
  documentTypes: [Service, Issue, Vendor],
});
